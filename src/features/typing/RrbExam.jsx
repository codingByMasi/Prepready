// RRB exam mode: a 1 minute warm-up that is not scored, a break, then the 10 minute test on one passage, as the RRB CBTST notices describe.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useCountdown } from '../../shared/lib/useCountdown.js';
import { clock } from '../../shared/lib/timeText.js';
import { examText, scoreTyping, splitWords } from './typingScore.js';
import { TypingArea } from './TypingArea.jsx';

const WARM_UP = 60;
const TEST = 600;

export function RrbExam({ list, pi, lang, layout, onDone, t }) {
  const box = useRef(null);
  const go = useRef(null);
  const [step, setStep] = useState('warm');
  const [typed, setTyped] = useState('');
  const [end, setEnd] = useState(null);
  // Warm-up uses a different passage; the test repeats the chosen one, since the notice lets you retype it from the beginning.
  const warmText = list[(pi + 1) % list.length].text;
  const testText = useMemo(() => examText(list[pi].text), [list, pi]);
  const words = useMemo(() => splitWords(step === 'warm' ? warmText : testText), [step, warmText, testText]);
  useEffect(() => { (box.current || go.current)?.focus(); }, [step]);

  const toBreak = () => { setStep('break'); setTyped(''); setEnd(null); };
  const startTest = () => { setTyped(''); setStep('test'); setEnd(Date.now() + TEST * 1000); };
  // As in the real test, speed is worked out over the full 10 minutes, even if you end early.
  const finish = () => onDone(scoreTyping(testText, box.current?.value ?? typed, TEST));
  const left = useCountdown(end, () => (step === 'warm' ? toBreak() : finish()));
  const onValue = (value) => {
    if (!end) setEnd(Date.now() + WARM_UP * 1000);
    setTyped(value);
  };

  if (step === 'break') {
    return (
      <section className="calc typing-break" aria-live="polite">
        <h2 className="typing-step">{t('typingBreakTitle')}</h2>
        <p>{t('typingBreakText')}</p>
        <div className="button-row">
          <button ref={go} type="button" className="button button-primary" onClick={startTest}>{t('typingBreakStart')}</button>
        </div>
      </section>
    );
  }
  const warm = step === 'warm';
  return (
    <TypingArea
      box={box} words={words} typed={typed} onValue={onValue} lang={lang} layout={layout} t={t}
      heading={t(warm ? 'typingWarmTitle' : 'typingExamTitle')}
      clockText={end ? clock(left) : t('typingWaiting', { time: clock(WARM_UP) })}
      stopLabel={t(warm ? 'typingWarmSkip' : 'typingExamEnd')} onStop={warm ? toBreak : finish}
    />
  );
}
