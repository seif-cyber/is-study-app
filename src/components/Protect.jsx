import { useEffect } from 'react';

// Makes copying the material harder for signed-in students:
// no text selection / copy / right-click / print / save on the lessons.
const BLOCKED_KEYS = new Set(['c', 'x', 'a', 'p', 's', 'u']);

export default function Protect({ children }) {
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

  return children;
}
