import { useState } from 'react';
import { firebaseEnabled, whatsappUrl } from '../lib/firebase.js';
import { useAuth, loadCloud } from '../lib/auth.js';
import { Signature, TikTok } from './Layout.jsx';
import Protect from './Protect.jsx';
import { deviceId, deviceKind, KIND_NAME } from '../lib/device.js';

function Shell({ children }) {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">📚</div>
        <h1>مذاكرة IS</h1>
        <p className="muted">شرح المحاضرات والسكاشن + امتحانات ومراجعات</p>
        {children}
        <TikTok />
        <Signature />
      </div>
    </div>
  );
}

function AuthScreen({ notice }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMsg('');
    const m = await loadCloud();
    try {
      if (mode === 'login') await m.signIn(email, pass);
      else if (mode === 'signup') {
        if (!name.trim()) throw { message: 'اكتب اسمك' };
        await m.signUp(name, email, pass);
      } else {
        await m.resetPassword(email);
        setMsg('✅ لو الإيميل ده عليه حساب، هيجيلك عليه لينك تغيّر منه الباسورد. لو مش لاقيه بص في الـ Spam.');
      }
    } catch (err) {
      setMsg('❌ ' + m.authError(err));
    }
    setBusy(false);
  }

  const go = (m) => (setMode(m), setMsg(''));
  return (
    <Shell>
      {mode !== 'reset' && (
        <div className="tabs auth-tabs" role="tablist">
          {[
            ['login', 'تسجيل دخول'],
            ['signup', 'حساب جديد'],
          ].map(([id, label]) => (
            <button key={id} type="button" className={mode === id ? 'on' : ''} onClick={() => go(id)}>
              {label}
            </button>
          ))}
        </div>
      )}
      {mode === 'reset' && <p className="small">اكتب إيميلك وهنبعتلك عليه لينك تعمل منه باسورد جديد.</p>}
      {notice && <p className="auth-msg">{notice}</p>}
      <form onSubmit={submit} className="auth-form">
        {mode === 'signup' && (
          <label className="field">
            الاسم
            <input className="search" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
          </label>
        )}
        <label className="field">
          الإيميل
          <input className="search" type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
        </label>
        {mode !== 'reset' && (
          <label className="field">
            الباسورد
            <input
              className="search"
              type="password"
              dir="ltr"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              minLength={6}
              required
            />
          </label>
        )}
        <button className="btn primary wide" disabled={busy}>
          {busy ? '...' : mode === 'login' ? 'دخول' : mode === 'signup' ? 'إنشاء الحساب' : '📩 ابعتلي لينك تغيير الباسورد'}
        </button>
      </form>
      {msg && <p className="auth-msg">{msg}</p>}
      <button className="link" type="button" onClick={() => go(mode === 'reset' ? 'login' : 'reset')}>
        {mode === 'reset' ? 'رجوع لتسجيل الدخول' : 'نسيت الباسورد؟'}
      </button>
    </Shell>
  );
}

function WhatsApp({ text, label = '💬 كلّمنا واتساب' }) {
  const url = whatsappUrl(text);
  if (!url) return null;
  return (
    <a className="btn wide whatsapp" href={url} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}

function SignOutButton() {
  return (
    <button className="btn wide" onClick={() => loadCloud().then((m) => m.signOut())}>
      تسجيل خروج
    </button>
  );
}

// First time on this kind of device: confirm that it becomes the account's phone / computer.
function BindDevice({ kind }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  async function confirmBind() {
    setBusy(true);
    setMsg('');
    try {
      await (await loadCloud()).bindDevice();
    } catch (e) {
      // someone else claimed the slot at the same moment: the live profile shows the blocked screen
      setMsg('❌ ' + ((await loadCloud()).authError(e)));
    }
    setBusy(false);
  }
  return (
    <Shell>
      <div className="card">
        <b>📌 تسجيل الجهاز ده</b>
        <p className="small">
          كل حساب ليه <b>موبايل واحد</b> و<b>كمبيوتر واحد</b> بس.
          <br />
          الجهاز ده هيتسجل على إنه <b>{KIND_NAME[kind]}</b> بتاع حسابك، وبعد كده <b>مش هتقدر تفتح الحساب من {kind === 'mobile' ? 'موبايل' : 'كمبيوتر'} تاني</b>.
        </p>
        <p className="small muted">
          ⚠️ متفتحش الأبلكيشن من وضع التصفح المتخفي (Incognito)، ومتمسحش بيانات المتصفح، عشان الجهاز هيتعامل على إنه جهاز جديد. لو غيّرت جهازك كلّمنا واتساب.
        </p>
      </div>
      <button className="btn primary wide" disabled={busy} onClick={confirmBind}>
        {busy ? '...' : `✅ أيوه، سجّل الجهاز ده ك${KIND_NAME[kind]}`}
      </button>
      {msg && <p className="auth-msg">{msg}</p>}
      <SignOutButton />
    </Shell>
  );
}

function DeviceBlocked({ kind, email }) {
  return (
    <Shell>
      <div className="card">
        <b>🔒 الحساب ده مربوط بـ{kind === 'mobile' ? 'موبايل' : 'كمبيوتر'} تاني</b>
        <p className="small">
          الحساب بيفتح من موبايل واحد وكمبيوتر واحد بس، و{KIND_NAME[kind]} المسجل على الحساب مش هو الجهاز ده.
          <br />
          لو غيّرت جهازك كلّمنا واتساب وهنفكلك الجهاز القديم.
        </p>
      </div>
      <WhatsApp text={`السلام عليكم، غيّرت ${kind === 'mobile' ? 'الموبايل' : 'الكمبيوتر'} وعايز أفك الجهاز القديم من حسابي.\nالإيميل: ${email}`} />
      <SignOutButton />
    </Shell>
  );
}

export default function AuthGate({ children }) {
  const a = useAuth();
  if (!firebaseEnabled) return children;
  if (!a.ready && !a.user) return <div className="loading">⏳</div>;
  if (!a.user) return <AuthScreen notice={a.notice} />;
  if (!a.ready) return <div className="loading">⏳ بنجهز حسابك...</div>;
  if (!a.isAdmin) {
    const kind = deviceKind();
    const slot = a.profile?.devices?.[kind];
    if (!slot) return <BindDevice kind={kind} />;
    if (slot.id !== deviceId()) return <DeviceBlocked kind={kind} email={a.user.email} />;
    return <Protect>{children}</Protect>;
  }
  return children;
}
