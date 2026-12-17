// The running mock test: timer bar, section tabs, one question at a time, question palette and submit check.
import { useState } from 'react';
import { clock } from '../../shared/lib/timeText.js';
import { useCountdown } from '../../shared/lib/useCountdown.js';
import { MockPalette } from './MockPalette.jsx';

const LETTERS = ['A', 'B', 'C', 'D'];

export function MockRunner({ mock, flat, answers, setAnswers, endAt, onFinish, t }) {
  const [cur, setCur] = useState(0);
  const [marked, setMarked] = useState({});
  const [confirm, setConfirm] = useState(false);
  const left = useCountdown(endAt, onFinish);
  const q = flat[cur];
  const answered = Object.keys(answers).length;
  const go = (i) => { setCur(Math.max(0, Math.min(flat.length - 1, i))); setConfirm(false); };
  const choose = (i) => setAnswers((a) => ({ ...a, [q.id]: i }));
  const clear = () => setAnswers((a) => { const b = { ...a }; delete b[q.id]; return b; });
  const sectionStart = (si) => flat.findIndex((x) => x.si === si);

  return (
    <div className="mock-run">
      <div className="mock-bar" role="region" aria-label={t('mockTimerLabel')}>
        <span className={`mock-clock${left <= 300 ? ' is-low' : ''}`} role="timer" aria-live={left <= 60 ? 'assertive' : 'off'}>{t('mockTimeLeft', { time: clock(left) })}</span>
        <span>{t('mockAnswered', { a: answered, n: flat.length })}</span>
        <button type="button" className="button button-small" onClick={() => setConfirm(true)}>{t('mockSubmit')}</button>
      </div>

      {confirm && (
        <section className="notice confirm" aria-live="polite">
          <p><strong>{t('mockConfirmTitle')}</strong></p>
          <p>{t('mockConfirmText', { a: answered, left: flat.length - answered, m: Object.values(marked).filter(Boolean).length })}</p>
          <div className="button-row">
            <button type="button" className="button button-primary" onClick={onFinish}>{t('mockConfirmYes')}</button>
            <button type="button" className="button" onClick={() => setConfirm(false)}>{t('mockConfirmNo')}</button>
          </div>
        </section>
      )}

      <div className="tabs" role="group" aria-label={t('mockSections')}>
        {mock.sections.map((s, si) => (
          <button key={s.name} type="button" className={`tab${q.si === si ? ' is-on' : ''}`} aria-pressed={q.si === si} onClick={() => go(sectionStart(si))}>{s.name}</button>
        ))}
      </div>

      <div className="question" id="mock-question">
        <p className="q-label">{t('mockQOf', { n: cur + 1, total: flat.length })} · {mock.sections[q.si].name}</p>
        <p className="q-text">{q.q}</p>
        <div className="options" role="group" aria-label={t('mockQOf', { n: cur + 1, total: flat.length })}>
          {q.options.map((opt, i) => (
            <button key={i} type="button" className={`option${answers[q.id] === i ? ' is-picked' : ''}`} aria-pressed={answers[q.id] === i} onClick={() => choose(i)}>
              <span className="option-letter" aria-hidden="true">{LETTERS[i]}</span>
              <span>{opt}</span>
            </button>
          ))}
        </div>
        <div className="button-row">
          <button type="button" className="button button-small" onClick={clear} disabled={answers[q.id] === undefined}>{t('mockClear')}</button>
          <button type="button" className="button button-small" aria-pressed={!!marked[q.id]} onClick={() => setMarked((m) => ({ ...m, [q.id]: !m[q.id] }))}>
            {marked[q.id] ? t('mockUnmark') : t('mockMark')}
          </button>
        </div>
        <div className="button-row nav-row">
          <button type="button" className="button" onClick={() => go(cur - 1)} disabled={cur === 0}>{t('mockPrev')}</button>
          {cur < flat.length - 1
            ? <button type="button" className="button button-primary" onClick={() => go(cur + 1)}>{t('mockNext')}</button>
            : <button type="button" className="button button-primary" onClick={() => setConfirm(true)}>{t('mockSubmit')}</button>}
        </div>
      </div>

      <MockPalette flat={flat} si={q.si} cur={cur} answers={answers} marked={marked} onGo={go} t={t} />
    </div>
  );
}
