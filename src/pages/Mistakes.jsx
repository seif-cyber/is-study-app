import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Page, Loading } from '../components/Layout.jsx';
import Quiz from '../components/Quiz.jsx';
import { useAsync } from './Unit.jsx';
import { getCourse, loadQuiz } from '../lib/content.js';
import { useStore, getState } from '../lib/store.js';

// Questions whose unit was renamed or removed are skipped instead of failing the whole page.
async function loadMistakes(ids) {
  const units = [...new Set(ids.map((id) => id.split('/').slice(0, 2).join('/')))];
  const all = (await Promise.all(units.map((k) => loadQuiz(...k.split('/')).catch(() => [])))).flat();
  const set = new Set(ids);
  return all.filter((q) => set.has(q.id));
}

export default function Mistakes() {
  const mistakes = useStore((s) => s.mistakes);
  const ids = Object.keys(mistakes);
  // ?run=all or ?run=<course> while solving, so the back button and the "غلطاتي" tab return to the list.
  const [params, setParams] = useSearchParams();
  const run = params.get('run');
  const course = run && run !== 'all' ? run : null;
  // Load once per visit: answering a question right removes it from the store, and reloading
  // here would restart the running quiz from question 1.
  const [loadKey] = useState(() => Date.now());
  const all = useAsync(() => loadMistakes(Object.keys(getState().mistakes)), [loadKey]);
  const qs = all?.filter((q) => mistakes[q.id]);
  const start = (c) => setParams({ run: c || 'all' });

  if (run && qs) {
    // Quiz keeps the list it was first given, so questions cleared while solving stay until the end.
    const list = qs.filter((q) => !course || q.course === course);
    return (
      <Page title="امتحن نفسك في غلطاتك" subtitle="السؤال اللي تحله صح بيتشال من الكراسة">
        <Quiz key={run} questions={list} fromMistakes />
      </Page>
    );
  }

  const byCourse = {};
  for (const q of qs || []) byCourse[q.course] = (byCourse[q.course] || 0) + 1;

  if (run && qs) {
    const list = qs.filter((q) => !course || q.course === course);
    return (
      <Page title="امتحن نفسك في غلطاتك" subtitle="السؤال اللي تحله صح بيتشال من الكراسة">
        <Quiz key={run} questions={list} fromMistakes />
      </Page>
    );
  }

  return (
    <Page title="📕 كراسة الغلطات" subtitle="كل سؤال غلطت فيه بيتجمع هنا" back={false}>
      {!ids.length || (qs && !qs.length) ? (
        <div className="card center">
          <p>🎉 مفيش غلطات متسجلة!</p>
          <p className="muted">أي سؤال تغلط فيه في أي اختبار هيظهر هنا عشان ترجع تحله تاني.</p>
        </div>
      ) : !qs ? (
        <Loading />
      ) : (
        <>
          <button className="btn primary wide" onClick={() => start(null)}>
            🔁 حل كل غلطاتك ({qs.length})
          </button>
          {Object.entries(byCourse).map(([cid, n]) => (
            <button key={cid} className="card row between wide-btn" onClick={() => start(cid)}>
              <span dir="ltr">
                {getCourse(cid)?.icon} {getCourse(cid)?.title}
              </span>
              <span className="chip">{n} سؤال</span>
            </button>
          ))}
          <h3>أكتر أسئلة بتغلط فيها</h3>
          {qs
            .slice()
            .sort((a, b) => mistakes[b.id].count - mistakes[a.id].count)
            .slice(0, 10)
            .map((q) => (
              <Link key={q.id} to={`/c/${q.course}/${q.unit}?tab=quiz`} className="card small-q">
                <span className="chip bad">غلطت {mistakes[q.id].count}×</span>
                <span dir="ltr">{q.q.slice(0, 140)}</span>
                <small className="muted" dir="ltr">
                  {getCourse(q.course)?.title} · {q.unitTitle}
                </small>
              </Link>
            ))}
        </>
      )}
    </Page>
  );
}
