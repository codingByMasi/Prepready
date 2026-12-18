// The running mock test (normal screen): timer bar, section tabs, one question at a time, question palette and submit check.
// In a mock timed section by section, only the open section's questions can be opened.
import { useEffect, useState } from 'react';
import { clock } from '../../shared/lib/timeText.js';
import { useCountdown } from '../../shared/lib/useCountdown.js';
import { MockPalette } from './MockPalette.jsx';
import { clampTo, openRange } from './sectionTiming.js';

const LETTERS = ['A', 'B', 'C', 'D'];

export function MockRunner({ mock, flat, answers, setAnswers, endAt, onEnd, section, lastPart, t }) {
  const range = openRange(flat, section);
  const [cur, setCur] = useState(range[0]);
  const [marked, setMarked] = useState({});
  const [confirm, setConfirm] = useState(false);
  const left = useCountdown(endAt, onEnd);
  // A new section opened (timed mocks): start on its first question.
  useEffect(() => { setCur(range[0]); setConfirm(false); }, [section]); // eslint-disable-line react-hooks/exhaustive-deps
  const q = flat[clampTo(range, cur)];
  const answered = Object.keys(answers).length;
  const inPart = flat.slice(range[0], range[1] + 1);
  const go = (i) => { setCur(clampTo(range, i)); setConfirm(false); };
  const choose = (i) => setAnswers((a) => ({ ...a, [q.id]: i }));
  const clear = () => setAnswers((a) => { const b = { ...a }; delete b[q.id]; return b; });
  const sectionStart = (si) => flat.findIndex((x) => x.si === si);
  const idx = flat.indexOf(q);
  const doneWord = lastPart ? t('mockSubmit') : t('mockEndSection');

  return (
    <div className="mock-run">
      <div className="mock-bar" role="region" aria-label={t('mockTimerLabel')}>
        <span className={`mock-clock${left <= 300 ? ' is-low' : ''}`} role="timer" aria-live={left <= 60 ? 'assertive' : 'off'}>{t('mockTimeLeft', { time: clock(left) })}</span>
        <span>{t('mockAnswered', { a: answered, n: flat.length })}</span>
        <button type="button" className="button button-small" onClick={() => setConfirm(true)}>{doneWord}</button>
      </div>

      {confirm && (
        <section className="notice confirm" aria-live="polite">
          <p><strong>{lastPart ? t('mockConfirmTitle') : t('mockEndSectionTitle')}</strong></p>
          <p>{lastPart
            ? t('mockConfirmText', { a: answered, left: flat.length - answered, m: Object.values(marked).filter(Boolean).length })
            : t('mockEndSectionText', { a: inPart.filter((x) => answers[x.id] !== undefined).length, n: inPart.length })}</p>
          <div className="button-row">
            <button type="button" className="button button-primary" onClick={onEnd}>{lastPart ? t('mockConfirmYes') : t('mockEndSectionYes')}</button>
            <button type="button" className="button" onClick={() => setConfirm(false)}>{t('mockConfirmNo')}</button>
          </div>
        </section>
      )}

      <div className="tabs" role="group" aria-label={t('mockSections')}>
        {mock.sections.map((s, si) => (
          <button key={s.name} type="button" className={`tab${q.si === si ? ' is-on' : ''}`} aria-pressed={q.si === si} disabled={section != null && si !== section} onClick={() => go(sectionStart(si))}>{s.name}</button>
        ))}
      </div>
      {section != null && <p className="small">{t('mockSectionOpen', { n: section + 1, total: mock.sections.length })}</p>}

      <div className="question" id="mock-question">
        <p className="q-label">{t('mockQOf', { n: idx + 1, total: flat.length })} · {mock.sections[q.si].name}</p>
        <p className="q-text">{q.q}</p>
        <div className="options" role="group" aria-label={t('mockQOf', { n: idx + 1, total: flat.length })}>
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
          <button type="button" className="button" onClick={() => go(idx - 1)} disabled={idx === range[0]}>{t('mockPrev')}</button>
          {idx < range[1]
            ? <button type="button" className="button button-primary" onClick={() => go(idx + 1)}>{t('mockNext')}</button>
            : <button type="button" className="button button-primary" onClick={() => setConfirm(true)}>{doneWord}</button>}
        </div>
      </div>

      <MockPalette flat={flat} si={q.si} cur={idx} answers={answers} marked={marked} onGo={go} t={t} />
    </div>
  );
}
