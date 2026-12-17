// The typing test: choose practice or RRB exam mode, language, passage and time, type in the box, then see speed and mistakes.
import { useMemo, useRef, useState } from 'react';
import { useCountdown } from '../../shared/lib/useCountdown.js';
import { clock } from '../../shared/lib/timeText.js';
import { scoreTyping, splitWords } from './typingScore.js';
import { TypingResult } from './TypingResult.jsx';
import { TypingSetup } from './TypingSetup.jsx';
import { TypingArea } from './TypingArea.jsx';
import { RrbExam } from './RrbExam.jsx';

export function TypingTest({ passages, pageLang, t }) {
  const [opts, setOpts] = useState({ mode: 'practice', lang: pageLang === 'hi' ? 'hi' : 'en', pi: 0, minutes: 1, layout: 'own' });
  const [phase, setPhase] = useState('setup');
  const [run, setRun] = useState(0);
  const [typed, setTyped] = useState('');
  const [times, setTimes] = useState({ start: null, end: null });
  const [result, setResult] = useState(null);
  const box = useRef(null);
  const { mode, lang, pi, minutes, layout } = opts;
  const list = passages[lang];
  // Practice: the chosen passage first, then the others, so a 10 minute test never runs out of text.
  const target = useMemo(() => list.slice(pi).concat(list.slice(0, pi)).map((p) => p.text).join(' '), [list, pi]);
  const targetWords = useMemo(() => splitWords(target), [target]);

  const done = (r) => { setResult(r); setPhase('done'); };
  const finish = (seconds) => done(scoreTyping(target, box.current?.value ?? typed, seconds));
  const left = useCountdown(times.end, () => finish(minutes * 60));

  const start = () => {
    setTyped('');
    setTimes({ start: null, end: null });
    setResult(null);
    setRun((n) => n + 1);
    setPhase('running');
    setTimeout(() => box.current?.focus(), 0);
  };
  const onValue = (value) => {
    if (!times.start) { const now = Date.now(); setTimes({ start: now, end: now + minutes * 60 * 1000 }); }
    setTyped(value);
    const words = splitWords(value);
    if (words.length >= targetWords.length && /\s$/.test(value)) finish((Date.now() - (times.start || Date.now())) / 1000);
  };
  const stopNow = () => finish(times.start ? (Date.now() - times.start) / 1000 : 1);

  if (phase === 'setup' || phase === 'done') {
    return (
      <>
        {phase === 'done' && result && <TypingResult result={result} lang={lang} minutes={mode === 'exam' ? 10 : minutes} exam={mode === 'exam'} t={t} />}
        <TypingSetup opts={opts} setOpts={setOpts} list={list} again={phase === 'done'} onStart={start} t={t} />
      </>
    );
  }
  if (mode === 'exam') return <RrbExam key={run} list={list} pi={pi} lang={lang} layout={layout} onDone={done} t={t} />;
  return (
    <TypingArea
      box={box} words={targetWords} typed={typed} onValue={onValue} lang={lang} layout={layout} t={t}
      clockText={times.end ? clock(left) : t('typingWaiting', { time: clock(minutes * 60) })}
      stopLabel={t('typingStop')} onStop={stopNow}
    />
  );
}
