import { useState } from 'react';
import { firebaseEnabled, requireAccess, contactInfo, whatsappUrl, price, normalizePhone } from '../lib/firebase.js';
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
  const [phone, setPhone] = useState('');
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
        const ph = normalizePhone(phone);
        if (!ph) throw { message: 'رقم الموبايل مش صح، اكتبه كده: 01xxxxxxxxx' };
        await m.signUp(name, email, pass, ph);
      } else {
        await m.resetPassword(email);
        setMsg('✅ بعتنالك إيميل فيه لينك تغيير الباسورد');
      }
    } catch (err) {
      setMsg('❌ ' + m.authError(err));
    }
    setBusy(false);
  }

  return (
    <Shell>
      <div className="tabs auth-tabs" role="tablist">
        {[
          ['login', 'تسجيل دخول'],
          ['signup', 'حساب جديد'],
        ].map(([id, label]) => (
          <button key={id} type="button" className={mode === id ? 'on' : ''} onClick={() => (setMode(id), setMsg(''))}>
            {label}
          </button>
        ))}
      </div>
      {notice && <p className="auth-msg">{notice}</p>}
      <form onSubmit={submit} className="auth-form">
        {mode === 'signup' && (
          <label className="field">
            الاسم
            <input className="search" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </label>
        )}
        {mode === 'signup' && (
          <label className="field">
            رقم الموبايل (واتساب)
            <input
              className="search"
              type="tel"
              inputMode="tel"
              dir="ltr"
              placeholder="01xxxxxxxxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
              required
            />
            <small className="muted">لازم يكون نفس الرقم اللي هتبعتلنا منه واتساب عشان نفعّلك</small>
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
          {busy ? '...' : mode === 'login' ? 'دخول' : mode === 'signup' ? 'إنشاء الحساب' : 'ابعت لينك تغيير الباسورد'}
        </button>
      </form>
      {msg && <p className="auth-msg">{msg}</p>}
      <button className="link" type="button" onClick={() => (setMode(mode === 'reset' ? 'login' : 'reset'), setMsg(''))}>
        {mode === 'reset' ? 'رجوع لتسجيل الدخول' : 'نسيت الباسورد؟'}
      </button>
      <Pricing />
    </Shell>
  );
}

function WhatsApp({ text, label = '💬 كلّمنا واتساب للتفعيل' }) {
  const url = whatsappUrl(text);
  if (!url) return null;
  return (
    <a className="btn wide whatsapp" href={url} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}

const FEATURES = [
  '📖 شرح مفصل ومبسط لكل محاضرة وسكشن (عربي + المصطلحات بالإنجليزي) برسومات وجداول',
  '📄 المحاضرة الأصلية (PDF) جوه الأبلكيشن',
  '❓ 50 سؤال MCQ لكل محاضرة، ولو غلطت بيشرحلك ليه',
  '🎯 امتحان تجريبي بتايمر ومراجعة لأي مجموعة محاضرات',
  '📝 ملخصات مركزة وأسئلة مقالي بإجاباتها',
  '🃏 Flashcards بالتكرار المتباعد + 📕 كراسة غلطاتك',
  '📊 نقط ضعفك بالموضوع وعداد للامتحانات',
  '🔤 قاموس مصطلحات + 🔎 بحث + 🗒 ملاحظاتك',
  '📲 على موبايلك وكمبيوترك، وبيشتغل من غير نت، وتقدمك متزامن',
];

function Pricing() {
  return (
    <div className="card pricing">
      <div className="price">
        <span>الاشتراك</span>
        <b>
          {price} <small>جنيه</small>
        </b>
      </div>
      <ul>
        {FEATURES.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <p className="small muted">
        إزاي تشترك: اعمل حساب ← ادفع {price} جنيه ← ابعتلنا الإيميل بتاعك واتساب ← هنفعّلك على طول.
      </p>
      <WhatsApp label={`💬 اشترك دلوقتي (${price} جنيه) واتساب`} text={`السلام عليكم، عايز أشترك في الأبلكيشن (${price} جنيه).`} />
    </div>
  );
}

function Pending({ email, phone }) {
  return (
    <Shell>
      <div className="card">
        <b>⏳ حسابك اتعمل ومستني التفعيل</b>
        <p className="muted small">
          الحساب: <span dir="ltr">{email}</span>
          {phone && (
            <>
              <br />
              رقمك: <span dir="ltr">{phone}</span> — <b>ابعتلنا واتساب من الرقم ده بالظبط</b>، غير كده مش هنقدر نفعّلك.
            </>
          )}
          <br />
          أول ما يتفعّل هيفتحلك المحتوى تلقائيًا من غير ما تعمل حاجة.
        </p>
        <p className="small">
          الاشتراك <b>{price} جنيه</b>. ادفع وابعتلنا إيميلك واتساب وهنفعّلك على طول.
          {contactInfo && <> الرقم: <b dir="ltr">{contactInfo}</b></>}
        </p>
      </div>
      <WhatsApp
        label={`💬 اشترك وفعّل حسابي (${price} جنيه)`}
        text={`السلام عليكم، عايز أشترك في الأبلكيشن (${price} جنيه) وأفعّل حسابي.\nالإيميل: ${email}${phone ? `\nالرقم: ${phone}` : ''}`}
      />
      <button className="btn wide" onClick={() => loadCloud().then((m) => m.signOut())}>
        تسجيل خروج
      </button>
    </Shell>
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
  if (requireAccess && !a.profile?.access && !a.isAdmin) return <Pending email={a.user.email} phone={a.profile?.phone} />;
  if (!a.isAdmin) {
    const kind = deviceKind();
    const slot = a.profile?.devices?.[kind];
    if (!slot) return <BindDevice kind={kind} />;
    if (slot.id !== deviceId()) return <DeviceBlocked kind={kind} email={a.user.email} />;
    return <Protect email={a.user.email}>{children}</Protect>;
  }
  return children;
}
