// A full mock test: start screen, the timed test, then the result. Questions appear only after Start.
import { useEffect, useMemo, useState } from 'react';
import { MockRunner } from './MockRunner.jsx';
import { MockResult } from './MockResult.jsx';
import { scoreMock } from './mockScore.js';
import { readMocks, saveMock } from './mockStore.js';
import { applyChoice, choiceKeys } from './applyChoice.js';
import { MockChoice } from './MockChoice.jsx';
import { addMistakes } from '../mistakes/mistakesStore.js';

export function MockTest({ mock: full, country, lang, t }) {
  const keys = choiceKeys(full);
  const [choice, setChoice] = useState(lang === 'hi' && keys.includes('hindi') ? 'hindi' : keys[0]);
  const mock = useMemo(() => (keys.length ? applyChoice(full, choice) : full), [full, choice]); // eslint-disable-line react-hooks/exhaustive-deps
  const [phase, setPhase] = useState('intro');
  const [endAt, setEndAt] = useState(null);
  const [answers, setAnswers] = useState({});
  const [saved, setSaved] = useState(null);
  const [before, setBefore] = useState(null);
  const id = `${country}/${mock.exam.id}/${mock.n}${keys.length ? `/${choice}` : ''}`;
  const flat = useMemo(() => mock.sections.flatMap((s, si) => s.questions.map((q) => ({ ...q, si }))), [mock]);
  const score = useMemo(() => scoreMock(mock.sections, answers, mock.exam.marksPerQuestion, mock.exam.negValue, mock.exam.negOfQuestion), [mock, answers]);

  useEffect(() => { setBefore(readMocks()[id] || null); }, [id]);
  // Warn before leaving the page in the middle of a test.
  useEffect(() => {
    if (phase !== 'running') return undefined;
    const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [phase]);

  const start = () => {
    setAnswers({});
    setEndAt(Date.now() + mock.minutes * 60 * 1000);
    setPhase('running');
    window.scrollTo(0, 0);
  };
  const finish = () => {
    setSaved(saveMock(id, score.total, score.max));
    // Questions left blank are not mistakes; only wrong answers go to "My mistakes".
    addMistakes(flat.filter((q) => answers[q.id] !== undefined && answers[q.id] !== q.answer).map((q) => q.id));
    setPhase('done');
    window.scrollTo(0, 0);
  };

  if (phase === 'running') {
    return <MockRunner mock={mock} flat={flat} answers={answers} setAnswers={setAnswers} endAt={endAt} onFinish={finish} t={t} />;
  }
  if (phase === 'done') {
    return <MockResult mock={mock} flat={flat} answers={answers} score={score} saved={saved} onRetry={start} t={t} />;
  }
  return (
    <div className="mock-start">
      {keys.length > 0 && <MockChoice section={full.sections.find((s) => s.choices)} value={choice} onChange={setChoice} t={t} />}
      {before && <p className="notice">{t('mockBefore', { best: before.best, max: before.max, n: before.attempts })}</p>}
      <button type="button" className="button button-primary" onClick={start}>{t('mockStart', { min: mock.minutes })}</button>
      <noscript><p>{t('mockNeedsJs')}</p></noscript>
    </div>
  );
}
