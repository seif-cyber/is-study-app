// Sign-in (email + password) + Firestore sync. Loaded only when Firebase is configured.
//
// Firestore layout
//   users/{uid}                 profile: email, name, access, createdAt, lastLoginAt, lastSeenAt,
//                               device, current (last unit opened), stats (summary for the admin)
//   users/{uid}/private/progress  { state: <JSON of the local store>, updatedAt }
//   users/{uid}/events/{id}     activity log: { type, course, unit, score, at, device }
//   admins/{uid}                exists => this user can open /admin
import { initializeApp } from 'firebase/app';
import {
  getAuth, connectAuthEmulator, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  updateProfile, sendPasswordResetEmail, signOut as fbSignOut,
} from 'firebase/auth';
import {
  initializeFirestore, connectFirestoreEmulator, persistentLocalCache, persistentMultipleTabManager, doc, getDoc, setDoc, updateDoc,
  addDoc, collection, onSnapshot, getDocFromServer, getDocFromCache, deleteField, serverTimestamp, query, orderBy, limit, getDocs, writeBatch,
} from 'firebase/firestore';
import { firebaseConfig } from './firebase.js';
import { getState, replaceAll, resetAll, subscribe, onTrack, update } from './store.js';
import { courses, has } from './content.js';
import { deviceId, deviceKind } from './device.js';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
auth.languageCode = 'ar';
const db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
if (import.meta.env.VITE_USE_EMULATOR === 'true') {
  // local testing with `firebase emulators:start`
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}

// rejects with code 'timeout' if `p` hasn't settled after `ms` (Firestore reads/writes can wait forever offline)
const withTimeout = (p, ms) =>
  Promise.race([p, new Promise((_, no) => setTimeout(() => no(Object.assign(new Error('timeout'), { code: 'timeout' })), ms))]);

// ---------- tiny observable auth state ----------
const noSync = { busy: false, at: null, error: null };
let authState = { ready: false, user: null, profile: null, isAdmin: false, sync: noSync };
const subs = new Set();
const setAuth = (patch) => {
  authState = { ...authState, ...patch };
  subs.forEach((f) => f());
};
export const getAuthState = () => authState;
export const subscribeAuth = (f) => (subs.add(f), () => subs.delete(f));

export function deviceInfo() {
  const ua = navigator.userAgent;
  const os = /Android/i.test(ua) ? 'Android' : /iPhone|iPad|iPod/i.test(ua) ? 'iOS' : /Windows/i.test(ua) ? 'Windows' : /Mac OS/i.test(ua) ? 'macOS' : /Linux/i.test(ua) ? 'Linux' : 'Other';
  const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Other';
  return {
    os,
    browser,
    mobile: /Mobi|Android|iPhone/i.test(ua),
    pwa: window.matchMedia?.('(display-mode: standalone)').matches || false,
    screen: `${window.screen?.width}x${window.screen?.height}`,
    lang: navigator.language,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
  };
}

function summary(s) {
  let ready = 0, read = 0;
  const scores = [];
  for (const c of courses)
    for (const u of c.units) {
      if (!has('lesson', c.id, u.id)) continue;
      ready++;
      const k = `${c.id}/${u.id}`;
      if (s.read[k]) read++;
      if (s.quiz[k]?.best != null) scores.push(s.quiz[k].best);
    }
  return {
    unitsRead: read,
    unitsTotal: ready,
    quizzesTaken: Object.values(s.quiz).reduce((a, q) => a + (q.attempts || 0), 0),
    avgBest: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null,
    mistakes: Object.keys(s.mistakes).length,
    answered: Object.values(s.qstats).reduce((a, q) => a + q.r + q.w, 0),
  };
}

// ---------- sync ----------
let stop = [];
let pushTimer = null;
let sessionLogged = false;
let signUpName = ''; // typed in the sign-up form; startSession() may create the profile before signUp() finishes

function cleanup() {
  stop.forEach((f) => f());
  stop = [];
  clearTimeout(pushTimer);
}

const setSync = (patch) => setAuth({ sync: { ...authState.sync, ...patch } });

function applyRemote(user, remote) {
  const data = JSON.parse(remote.state);
  replaceAll({ ...data, meta: { ...data.meta, uid: user.uid, updatedAt: remote.updatedAt } }, { silent: true });
}

// Uploads the local progress + the summary the admin sees. Resolves once the server has it.
async function pushProgress(user) {
  const s = getState();
  const at = s.meta?.updatedAt || Date.now();
  await Promise.all([
    setDoc(doc(db, 'users', user.uid, 'private', 'progress'), { state: JSON.stringify(s), updatedAt: at }),
    updateDoc(doc(db, 'users', user.uid), { lastSeenAt: serverTimestamp(), current: s.last || null, stats: summary(s) }),
  ]);
  setSync({ at: Date.now(), error: null });
}

// An admin deleted this account (deleted/{uid} exists): remove the sign-in itself, which only the
// signed-in user can do without a server, then sign out. If Firebase wants a fresh login for that, the
// account simply stays blocked until the next sign-in, which deletes it.
const NOTICE_DELETED = '🗑 الحساب ده اتحذف. لو ده غلط كلّمنا واتساب.';
async function removeIfDeleted(user) {
  const gone = await withTimeout(getDoc(doc(db, 'deleted', user.uid)), 6000).catch(() => null);
  if (!gone?.exists()) return false;
  cleanup();
  await user.delete().catch(() => {});
  await fbSignOut(auth).catch(() => {});
  resetAll();
  setAuth({ notice: NOTICE_DELETED });
  return true;
}

async function startSession(user) {
  if (await removeIfDeleted(user)) return;
  setAuth({ notice: null });
  const uref = doc(db, 'users', user.uid);
  const pref = doc(db, 'users', user.uid, 'private', 'progress');
  const device = deviceInfo();

  // Writes resolve only once the server has them, so they are never awaited here: on a weak connection the app
  // would otherwise sit on "preparing your account" forever. The live profile below already sees them locally.
  let snap = null;
  try {
    snap = await withTimeout(getDoc(uref), 8000);
  } catch {
    snap = await getDocFromCache(uref).catch(() => null); // offline: last known profile, if any
  }
  if (snap && !snap.exists()) {
    setDoc(uref, {
      email: user.email,
      name: user.displayName || signUpName,
      access: false,
      createdAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
      lastSeenAt: serverTimestamp(),
      device,
    }).catch((e) => console.error(e));
  } else if (snap) {
    // signUp() may have created the document first (with just the name)
    const extra = snap.data().createdAt ? {} : { createdAt: serverTimestamp() };
    updateDoc(uref, { lastLoginAt: serverTimestamp(), lastSeenAt: serverTimestamp(), device, email: user.email, ...extra }).catch(() => {});
  }

  // admin flag
  getDoc(doc(db, 'admins', user.uid)).then((a) => setAuth({ isAdmin: a.exists() })).catch(() => setAuth({ isAdmin: false }));

  // live profile (devices can be freed by the admin while the app is open)
  stop.push(
    onSnapshot(uref, (d) => {
      setAuth({ profile: d.data() || null, ready: true });
      if (!d.exists()) removeIfDeleted(user); // deleted by the admin while the app is open
    }),
  );

  // merge progress: the newer copy wins; another account's local data is never uploaded
  const local = getState();
  const remoteSnap = await getDoc(pref);
  const remote = remoteSnap.exists() ? remoteSnap.data() : null;
  const sameOwner = !local.meta?.uid || local.meta.uid === user.uid;
  if (remote?.state && (!sameOwner || (remote.updatedAt || 0) > (local.meta?.updatedAt || 0))) {
    applyRemote(user, remote);
  } else if (!sameOwner) {
    resetAll();
  }
  update((s) => (s.meta = { ...s.meta, uid: user.uid }), { silent: true });

  const push = () => pushProgress(user).catch(() => {});
  if (!remote || (local.meta?.updatedAt || 0) > (remote.updatedAt || 0)) push();
  else setSync({ at: remote.updatedAt || null });
  stop.push(
    subscribe(() => {
      clearTimeout(pushTimer);
      pushTimer = setTimeout(push, 2500);
    }),
  );
  const flush = () => document.visibilityState === 'hidden' && (clearTimeout(pushTimer), push());
  document.addEventListener('visibilitychange', flush);
  stop.push(() => document.removeEventListener('visibilitychange', flush));

  // activity log
  const log = (type, data) => addDoc(collection(db, 'users', user.uid, 'events'), { type, ...data, at: serverTimestamp(), device }).catch(() => {});
  stop.push(onTrack(log));
  if (!sessionLogged) {
    sessionLogged = true;
    log('login', {});
  }
}

onAuthStateChanged(auth, async (user) => {
  cleanup();
  if (!user) {
    sessionLogged = false;
    setAuth({ ready: true, user: null, profile: null, isAdmin: false, sync: noSync });
    return;
  }
  setAuth({ user, ready: false });
  try {
    await startSession(user);
  } catch (e) {
    console.error(e);
    setAuth({ ready: true });
  }
});

// ---------- actions ----------
const MESSAGES = {
  'auth/invalid-email': 'الإيميل مكتوب غلط',
  'auth/missing-password': 'اكتب الباسورد',
  'auth/weak-password': 'الباسورد ضعيف (6 حروف على الأقل)',
  'auth/email-already-in-use': 'الإيميل ده عليه حساب بالفعل، سجّل دخول',
  'auth/invalid-credential': 'الإيميل أو الباسورد غلط',
  'auth/user-not-found': 'مفيش حساب بالإيميل ده',
  'auth/wrong-password': 'الباسورد غلط',
  'auth/quota-exceeded': 'اتبعت إيميلات كتير النهارده، جرب بكرة',
  'auth/too-many-requests': 'محاولات كتير، استنى شوية وجرب تاني',
  'auth/network-request-failed': 'مفيش إنترنت',
  timeout: 'النت بطيء أو مقطوع ومقدرناش نجيب المحتوى',
  unavailable: 'مش قادرين نوصل للسيرفر، اتأكد من النت',
  'permission-denied': 'مش مسموحلك تفتح المحتوى ده، جرب تسجل خروج وتدخل تاني',
  'not-found': 'المحتوى ده مش موجود على السيرفر',
};
export const authError = (e) => MESSAGES[e?.code] || e?.message || 'حصل خطأ';

export const signIn = (email, password) => signInWithEmailAndPassword(auth, email.trim(), password);

export async function signUp(name, email, password) {
  signUpName = name.trim();
  try {
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await updateProfile(cred.user, { displayName: signUpName }).catch(() => {});
    await setDoc(doc(db, 'users', cred.user.uid), { name: signUpName }, { merge: true }).catch(() => {});
    return cred;
  } catch (e) {
    signUpName = '';
    throw e;
  }
}

// Forgot password: Firebase emails a link that opens a page to choose a new one.
export const resetPassword = (email) => sendPasswordResetEmail(auth, email.trim());

// "Sync now" button: pull the cloud copy if it is newer, otherwise upload this device's copy.
export async function syncNow() {
  const user = auth.currentUser;
  if (!user || authState.sync.busy) return;
  if (!navigator.onLine) return setSync({ error: 'مفيش إنترنت' });
  clearTimeout(pushTimer);
  setSync({ busy: true, error: null });
  try {
    const snap = await getDocFromServer(doc(db, 'users', user.uid, 'private', 'progress'));
    const remote = snap.exists() ? snap.data() : null;
    if (remote?.state && (remote.updatedAt || 0) > (getState().meta?.updatedAt || 0)) {
      applyRemote(user, remote);
      clearTimeout(pushTimer); // the copy we just pulled is already in the cloud
      setSync({ at: Date.now() });
    } else await pushProgress(user);
    setSync({ busy: false });
  } catch (e) {
    console.error(e);
    setSync({ busy: false, error: authError(e) });
  }
}

export async function signOut() {
  clearTimeout(pushTimer);
  const s = getState();
  const u = auth.currentUser;
  // the write only resolves once the server has it: offline, don't keep the student stuck on sign-out
  if (u) await withTimeout(setDoc(doc(db, 'users', u.uid, 'private', 'progress'), { state: JSON.stringify(s), updatedAt: s.meta?.updatedAt || Date.now() }), 5000).catch(() => {});
  await fbSignOut(auth);
  resetAll(); // don't leave one student's progress on a shared device
}

// ---------- device lock ----------
// Claims this device's slot (mobile or pc). The rules only let a student fill an empty slot; an admin frees it.
export async function bindDevice() {
  const u = auth.currentUser;
  const { os, browser } = deviceInfo();
  await updateDoc(doc(db, 'users', u.uid), { [`devices.${deviceKind()}`]: { id: deviceId(), os, browser, at: serverTimestamp() } });
}

// ---------- protected content ----------
// One document per file in `content` (uploaded by scripts/upload-content.mjs). The local cache is used while its
// hash matches the build's, so lessons open offline and unchanged files cost no reads. A slow or dead connection
// (common on phones switching networks) must not leave a lesson loading forever: each server read gets a time
// limit and one retry, then an older cached copy is used if there is one, else the error reaches the page.
const SERVER_WAIT = 12000;
const loaded = new Map(); // path -> Promise<text>, so pages opened again (and search/glossary) don't re-read

async function fetchContent(path, hash) {
  const ref = doc(db, 'content', path.replace(/^\/content\//, '').replaceAll('/', '__'));
  let cached = null;
  try {
    const c = await withTimeout(getDocFromCache(ref), 3000);
    if (c.exists()) cached = c;
  } catch {
    /* not cached yet */
  }
  if (cached && cached.get('hash') === hash) return cached.get('text');
  let err;
  for (let i = 0; i < 2; i++) {
    try {
      const s = await withTimeout(getDoc(ref), SERVER_WAIT);
      if (!s.exists()) throw Object.assign(new Error('content not uploaded: ' + path), { code: 'not-found' });
      return s.get('text');
    } catch (e) {
      err = e;
      if (e.code === 'permission-denied' || e.code === 'not-found') break;
    }
  }
  if (cached) return cached.get('text'); // older copy beats nothing
  throw err;
}

export function readContent(path, hash) {
  if (!loaded.has(path)) loaded.set(path, fetchContent(path, hash).catch((e) => (loaded.delete(path), Promise.reject(e))));
  return loaded.get(path);
}

// ---------- admin ----------
export async function listUsers(max = 500) {
  const qs = await getDocs(query(collection(db, 'users'), orderBy('lastSeenAt', 'desc'), limit(max)));
  return qs.docs.map((d) => ({ uid: d.id, ...d.data() }));
}
export async function listEvents(uid, max = 50) {
  const qs = await getDocs(query(collection(db, 'users', uid, 'events'), orderBy('at', 'desc'), limit(max)));
  return qs.docs.map((d) => ({ id: d.id, ...d.data() }));
}
// Deletes a student: the marker first (so the app can't recreate the profile), then progress, activity and profile.
export async function deleteAccount(uid) {
  await setDoc(doc(db, 'deleted', uid), { at: serverTimestamp() });
  const events = await getDocs(collection(db, 'users', uid, 'events'));
  const refs = [...events.docs.map((d) => d.ref), doc(db, 'users', uid, 'private', 'progress'), doc(db, 'users', uid)];
  for (let i = 0; i < refs.length; i += 400) {
    const batch = writeBatch(db);
    refs.slice(i, i + 400).forEach((r) => batch.delete(r));
    await batch.commit();
  }
}
export const resetDevice =(uid, kind) => updateDoc(doc(db, 'users', uid), { [`devices.${kind}`]: deleteField() });
