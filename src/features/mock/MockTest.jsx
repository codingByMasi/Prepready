// A full mock test: start screen (with the exam screen choice), the timed test (section by section where the exam times sections apart), then the result.
import { useEffect, useMemo, useState } from 'react';
import { MockRunner } from './MockRunner.jsx';
import { MockResult } from './MockResult.jsx';
import { scoreMock } from './mockScore.js';
import { readMocks, saveMock } from './mockStore.js';
import { applyChoice, choiceKeys } from './applyChoice.js';
import { MockChoice } from './MockChoice.jsx';
import { isTimed, runTime } from './sectionTiming.js';
import { addMistakes } from '../mistakes/mistakesStore.js';
import { ExamScreen } from '../examscreen/ExamScreen.jsx';
import { readJson, writeJson } from '../../shared/lib/localStore.js';

// The exam screen choice is remembered on this device; the normal screen is the default.
const SCREEN_KEY = 'readyprep.examscreen.v1';

export function MockTest({ mock: full, country, lang, t }) {
  const keys = choiceKeys(full);
  const [choice, setChoice] = useState(lang === 'hi' && keys.includes('hindi') ? 'hindi' : keys[0]);
  const mock = useMemo(() => (keys.length ? applyChoice(full, choice) : full), [full, choice]); // eslint-disable-line react-hooks/exhaustive-deps
  const [phase, setPhase] = useState('intro');
  const [endAt, setEndAt] = useState(null);
  const [sec, setSec] = useState(0);
  const [screen, setScreen] = useState(false);
  const [answers, setAnswers] = useState({});
  const [saved, setSaved] = useState(null);
  const [before, setBefore] = useState(null);
  const id = `${country}/${mock.exam.id}/${mock.n}${keys.length ? `/${choice}` : ''}`;
  const flat = useMemo(() => mock.sections.flatMap((s, si) => s.questions.map((q) => ({ ...q, si }))), [mock]);
  const score = useMemo(() => scoreMock(mock.sections, answers, mock.exam.marksPerQuestion, mock.exam.negValue, mock.exam.negOfQuestion), [mock, answers]);
  const timed = isTimed(mock);
  const last = mock.sections.length - 1;

  useEffect(() => { setBefore(readMocks()[id] || null); }, [id]);
  useEffect(() => { setScreen(readJson(SCREEN_KEY, false) === true); }, []);
  // Warn before leaving the page in the middle of a test.
  useEffect(() => {
    if (phase !== 'running') return undefined;
    const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [phase]);

  const pickScreen = (on) => { setScreen(on); writeJson(SCREEN_KEY, on); };
  const start = () => {
    setAnswers({});
    setSec(0);
    setEndAt(Date.now() + runTime(mock, 0));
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
  // Time up or "End section": the next section starts with its own time, or the test is submitted after the last one.
  const endPart = () => {
    if (!timed || sec >= last) { finish(); return; }
    setSec(sec + 1);
    setEndAt(Date.now() + runTime(mock, sec + 1));
    window.scrollTo(0, 0);
  };

  if (phase === 'running') {
    const Runner = screen ? ExamScreen : MockRunner;
    return <Runner mock={mock} flat={flat} answers={answers} setAnswers={setAnswers} endAt={endAt} onEnd={endPart} section={timed ? sec : null} lastPart={!timed || sec >= last} t={t} />;
  }
  if (phase === 'done') {
    return <MockResult mock={mock} flat={flat} answers={answers} score={score} saved={saved} onRetry={start} t={t} />;
  }
  return (
    <div className="mock-start">
      {keys.length > 0 && <MockChoice section={full.sections.find((s) => s.choices)} value={choice} onChange={setChoice} t={t} />}
      <div className="mock-choice xs-toggle">
        <label className="choice" htmlFor="xs-toggle">
          <input type="checkbox" id="xs-toggle" checked={screen} onChange={(e) => pickScreen(e.target.checked)} aria-describedby="xs-toggle-help" />
          <span>{t('xsToggle')}</span>
        </label>
        <p className="small" id="xs-toggle-help">{t('xsToggleHelp')}</p>
      </div>
      {before && <p className="notice">{t('mockBefore', { best: before.best, max: before.max, n: before.attempts })}</p>}
      <button type="button" className="button button-primary" onClick={start}>{t('mockStart', { min: mock.minutes })}</button>
      <noscript><p>{t('mockNeedsJs')}</p></noscript>
    </div>
  );
}
