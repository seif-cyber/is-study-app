import { useEffect, useState } from 'react';
import { firebaseEnabled } from '../lib/firebase.js';
import { useAuth, loadCloud } from '../lib/auth.js';

function ago(at) {
  if (!at) return 'لسه متزامنش';
  const m = Math.floor((Date.now() - at) / 6e4);
  if (m < 1) return 'دلوقتي';
  if (m < 60) return `من ${m} دقيقة`;
  const h = Math.floor(m / 60);
  return h < 24 ? `من ${h} ساعة` : new Date(at).toLocaleDateString('ar-EG');
}

// Uploads/pulls the student's progress on demand. `compact` = icon only (for the top bar).
export default function SyncButton({ compact = false }) {
  const a = useAuth();
  const [, tick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => tick((n) => n + 1), 30e3); // keep "from x minutes" fresh
    return () => clearInterval(t);
  }, []);
  if (!firebaseEnabled || !a.user) return null;

  const sync = a.sync || {};
  const run = () => loadCloud().then((m) => m.syncNow());
  const label = sync.busy ? 'بيتزامن...' : sync.error ? '⚠️ ' + sync.error : 'آخر مزامنة: ' + ago(sync.at);

  if (compact)
    return (
      <button className={`icon-btn sync-btn ${sync.busy ? 'spin' : ''}`} onClick={run} disabled={sync.busy} title={label} aria-label="مزامنة مع السحابة">
        {sync.error ? '⚠️' : '☁️'}
      </button>
    );

  return (
    <div className="sync-box">
      <button className="btn primary" onClick={run} disabled={sync.busy}>
        <span className={sync.busy ? 'spin' : ''}>🔄</span> مزامنة مع السحابة
      </button>
      <small className={sync.error ? 'bad-text' : 'muted'}>{label}</small>
    </div>
  );
}
