import { useEffect, useState } from 'react';
import { firebaseEnabled, whatsappUrl } from '../lib/firebase.js';
import { useAuth, loadCloud } from '../lib/auth.js';
import { Signature, TikTok } from './Layout.jsx';
import Protect from './Protect.jsx';
import { deviceId, deviceKind, KIND_NAME } from '../lib/device.js';

// The sign-in email sends the student back with ?mode=signIn&oobCode=… (checked without loading Firebase).
const isEmailLink = () => {
  const p = new URLSearchParams(location.search);
  return p.get('mode') === 'signIn' && p.has('oobCode');
};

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
  const [email, setEmail] = useState('');
  const [sentTo, setSentTo] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMsg('');
    const m = await loadCloud();
    try {
      await m.sendLoginLink(email);
      setSentTo(email.trim());
    } catch (err) {
      setMsg('❌ ' + m.authError(err));
    }
    setBusy(false);
  }

  if (sentTo)
    return (
      <Shell>
        <div className="card">
          <b>📩 بعتنالك لينك الدخول</b>
          <p className="small">
            افتح الإيميل اللي على <span dir="ltr">{sentTo}</span> ودوس على اللينك، وهتدخل على طول.
            <br />
            افتحه من <b>نفس الجهاز والمتصفح</b> ده. لو مش لاقيه بص في الـ Spam.
          </p>
        </div>
        <button className="btn wide" type="button" onClick={() => setSentTo('')}>
          ابعت تاني / غيّر الإيميل
        </button>
      </Shell>
    );

  return (
    <Shell>
      {notice && <p className="auth-msg">{notice}</p>}
      <form onSubmit={submit} className="auth-form">
        <label className="field">
          الإيميل
          <input className="search" type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
        </label>
        <button className="btn primary wide" disabled={busy}>
          {busy ? '...' : '📩 ابعتلي لينك الدخول'}
        </button>
      </form>
      <p className="small muted">من غير باسورد: هيجيلك إيميل فيه لينك، تدوس عليه وتدخل. أول مرة بيعملك حساب تلقائي.</p>
      {msg && <p className="auth-msg">{msg}</p>}
    </Shell>
  );
}

// Opened from the email: finish the sign-in (asks for the address if the link was opened on another browser).
function FinishLink() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [needEmail, setNeedEmail] = useState(false);

  async function finish(addr) {
    setBusy(true);
    setMsg('');
    const m = await loadCloud();
    try {
      await m.finishLoginLink(addr);
    } catch (err) {
      setMsg('❌ ' + m.authError(err));
    }
    setBusy(false);
  }
  useEffect(() => {
    loadCloud().then((m) => (m.savedLoginEmail() ? finish() : setNeedEmail(true)));
  }, []);

  return (
    <Shell>
      {needEmail ? (
        <form
          className="auth-form"
          onSubmit={(e) => {
            e.preventDefault();
            finish(email);
          }}
        >
          <p className="small">اكتب الإيميل اللي طلبت عليه اللينك عشان نكمّل الدخول:</p>
          <label className="field">
            الإيميل
            <input className="search" type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
          </label>
          <button className="btn primary wide" disabled={busy}>
            {busy ? '...' : 'دخول'}
          </button>
        </form>
      ) : (
        !msg && <p className="loading">⏳ بنسجّل دخولك...</p>
      )}
      {msg && <p className="auth-msg">{msg}</p>}
      {msg && (
        <button className="btn wide" type="button" onClick={() => (history.replaceState(null, '', location.pathname + location.hash), location.reload())}>
          اطلب لينك جديد
        </button>
      )}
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
  if (!a.user) return isEmailLink() ? <FinishLink /> : <AuthScreen notice={a.notice} />;
  if (!a.ready) return <div className="loading">⏳ بنجهز حسابك...</div>;
  if (!a.isAdmin) {
    const kind = deviceKind();
    const slot = a.profile?.devices?.[kind];
    if (!slot) return <BindDevice kind={kind} />;
    if (slot.id !== deviceId()) return <DeviceBlocked kind={kind} email={a.user.email} />;
    return <Protect email={a.user.email}>{children}</Protect>;
  }
  return children;
}
