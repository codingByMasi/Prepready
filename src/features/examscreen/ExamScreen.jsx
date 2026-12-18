// Exam screen mode of a mock: a layout like a computer-based exam (timer top right, section tabs, question panel, palette with five states,
// Save & Next, Mark for review & Next, Clear response, and a summary before submitting). Our own neutral design and words.
import { useEffect, useState } from 'react';
import { clock } from '../../shared/lib/timeText.js';
import { useCountdown } from '../../shared/lib/useCountdown.js';
import { clampTo, openRange } from '../mock/sectionTiming.js';
import { ExamQuestion } from './ExamQuestion.jsx';
import { ExamPalette } from './ExamPalette.jsx';
import { ExamSummary } from './ExamSummary.jsx';

export function ExamScreen({ mock, flat, answers, setAnswers, endAt, onEnd, section, lastPart, t }) {
  const range = openRange(flat, section);
  const [cur, setCur] = useState(range[0]);
  const [draft, setDraft] = useState(undefined);
  const [marked, setMarked] = useState({});
  const [visited, setVisited] = useState({});
  const [view, setView] = useState('test');
  const left = useCountdown(endAt, onEnd);
  const idx = clampTo(range, cur);
  const q = flat[idx];
  const st = { answers, marked, visited };

  // A new section opened (timed mocks): start on its first question.
  useEffect(() => { setCur(range[0]); setView('test'); }, [section]); // eslint-disable-line react-hooks/exhaustive-deps
  // Opening a question marks it as seen and shows its saved answer (a choice not saved is dropped, as on an exam screen).
  useEffect(() => {
    setVisited((v) => (v[q.id] ? v : { ...v, [q.id]: true }));
    setDraft(answers[q.id]);
  }, [q.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (i) => { setCur(clampTo(range, i)); setView('test'); };
  const next = () => (idx < range[1] ? go(idx + 1) : setView('summary'));
  const keep = () => { if (draft !== undefined) setAnswers((a) => ({ ...a, [q.id]: draft })); };
  const saveNext = () => { keep(); setMarked((m) => ({ ...m, [q.id]: false })); next(); };
  const markNext = () => { keep(); setMarked((m) => ({ ...m, [q.id]: true })); next(); };
  const clear = () => { setDraft(undefined); setAnswers((a) => { const b = { ...a }; delete b[q.id]; return b; }); };
  const sectionStart = (si) => flat.findIndex((x) => x.si === si);

  return (
    <div className="xs" id="exam-screen">
      <div className="xs-top" role="region" aria-label={t('mockTimerLabel')}>
        <span className="xs-title">{mock.exam.name} · {t('mockName', { n: mock.n })}</span>
        <span className={`xs-timer${left <= 300 ? ' is-low' : ''}`} role="timer" aria-live={left <= 60 ? 'assertive' : 'off'}>
          {t('xsTimeLeft')} <strong>{clock(left)}</strong>
        </span>
      </div>
      <div className="xs-tabs" role="group" aria-label={t('mockSections')}>
        {mock.sections.map((s, si) => (
          <button key={s.name} type="button" className={`xs-tab${q.si === si ? ' is-on' : ''}`} aria-pressed={q.si === si} disabled={section != null && si !== section} onClick={() => go(sectionStart(si))}>{s.name}</button>
        ))}
        <button type="button" className="button button-small xs-submit" onClick={() => setView('summary')}>{lastPart ? t('xsSubmit') : t('xsEndSection')}</button>
      </div>
      {view === 'summary'
        ? <ExamSummary mock={mock} flat={flat} st={st} section={section} lastPart={lastPart} onConfirm={onEnd} onBack={() => setView('test')} t={t} />
        : (
          <div className="xs-body">
            <ExamQuestion
              q={q} n={idx + 1} section={mock.sections[q.si].name} draft={draft} onPick={setDraft}
              onSaveNext={saveNext} onMarkNext={markNext} onClear={clear} onPrev={() => go(idx - 1)} canPrev={idx > range[0]} t={t}
            />
            <ExamPalette flat={flat} si={q.si} cur={idx} st={st} onGo={go} t={t} />
          </div>
        )}
    </div>
  );
}
