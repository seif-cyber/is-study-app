import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

export function Page({ title, subtitle, back = true, children, actions }) {
  const nav = useNavigate();
  return (
    <>
      <header className="topbar">
        {back ? (
          <button className="icon-btn" onClick={() => nav(-1)} aria-label="رجوع">
            →
          </button>
        ) : (
          <span className="logo">📚</span>
        )}
        <div className="topbar-title">
          <h1 dir="auto">{title}</h1>
          {subtitle && <small dir="auto">{subtitle}</small>}
        </div>
        {actions}
      </header>
      <main className="content">
        {children}
        <Signature />
      </main>
    </>
  );
}

export function TikTok() {
  return (
    <a className="btn wide tiktok" href="https://www.tiktok.com/@khoz3a" target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path fill="currentColor" d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
      </svg>
      تابعنا على تيك توك @khoz3a
    </a>
  );
}

export function Signature() {
  return (
    <a className="signature" href="https://seifhossam.com/" target="_blank" rel="noopener noreferrer">
      Created by <b>سيف حسام</b>
    </a>
  );
}

const TABS = [
  ['/', '🏠', 'الرئيسية'],
  ['/mistakes', '📕', 'غلطاتي'],
  ['/stats', '📊', 'مستواي'],
  ['/glossary', '🔤', 'القاموس'],
  ['/more', '☰', 'المزيد'],
];

// Hides the bottom bar while scrolling down (reading) and brings it back on any scroll up.
function useHideOnScroll() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 80);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return [hidden, setHidden];
}

export function BottomNav() {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useHideOnScroll();
  useEffect(() => {
    window.scrollTo(0, 0);
    setHidden(false);
  }, [pathname]);
  return (
    <nav className={`bottomnav ${hidden ? 'hidden' : ''}`}>
      {TABS.map(([to, icon, label]) => (
        <NavLink key={to} to={to} end={to === '/'}>
          <span>{icon}</span>
          <small>{label}</small>
        </NavLink>
      ))}
    </nav>
  );
}

export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map(([id, label]) => (
        <button key={id} role="tab" className={value === id ? 'on' : ''} onClick={() => onChange(id)}>
          {label}
        </button>
      ))}
    </div>
  );
}

export function Loading() {
  return <div className="loading">⏳ جاري التحميل...</div>;
}
