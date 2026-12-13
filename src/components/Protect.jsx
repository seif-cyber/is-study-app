import { useEffect, useMemo } from 'react';

// Makes copying the material harder for subscribed students:
// no text selection / copy / right-click / print / save on the lessons, and a faint watermark with the
// student's email over every page, so any screenshot or photo that leaks shows whose account it came from.
const BLOCKED_KEYS = new Set(['c', 'x', 'a', 'p', 's', 'u']);

export default function Protect({ email, children }) {
  useEffect(() => {
    document.body.classList.add('protect');
    const editable = (t) => t?.closest?.('input, textarea, select, [contenteditable="true"]');
    const stop = (e) => {
      if (!editable(e.target)) e.preventDefault();
    };
    const keys = (e) => {
      const k = e.key?.toLowerCase();
      if (((e.ctrlKey || e.metaKey) && BLOCKED_KEYS.has(k) && !editable(e.target)) || (e.ctrlKey && e.shiftKey && ['i', 'j', 'c'].includes(k)) || k === 'f12')
        e.preventDefault();
    };
    const events = [['copy', stop], ['cut', stop], ['contextmenu', stop], ['dragstart', stop], ['selectstart', stop], ['keydown', keys]];
    events.forEach(([n, f]) => document.addEventListener(n, f));
    return () => {
      document.body.classList.remove('protect');
      events.forEach(([n, f]) => document.removeEventListener(n, f));
    };
  }, []);

  const mark = useMemo(() => {
    const text = (email || '').replace(/[<&>"]/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><text x="160" y="100" text-anchor="middle" transform="rotate(-25 160 100)" font-family="Arial" font-size="15" fill="#808080">${text}</text></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }, [email]);

  return (
    <>
      {children}
      <div className="watermark" aria-hidden="true" style={{ backgroundImage: mark }} />
    </>
  );
}
