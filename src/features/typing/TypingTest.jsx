// The typing test: choose language, passage and time, type in the box, then see speed and mistakes. Timer starts on the first key.
import { useMemo, useRef, useState } from 'react';
import { useCountdown } from '../../shared/lib/useCountdown.js';
import { clock } from '../../shared/lib/timeText.js';
import { scoreTyping, splitWords } from './typingScore.js';
import { TypingResult } from './TypingResult.jsx';
import { PassageView } from './PassageView.jsx';
import { LAYOUTS } from './keyLayout.js';
import { useLayoutKeys } from './useLayoutKeys.js';

const MINUTES = [1, 2, 5, 10];

export function TypingTest({ passages, pageLang, t }) {
  const [lang, setLang] = useState(pageLang === 'hi' ? 'hi' : 'en');
  const [pi, setPi] = useState(0);
  const [minutes, setMinutes] = useState(1);
  const [layout, setLayout] = useState('own');
  const [phase, setPhase] = useState('setup');
  const [typed, setTyped] = useState('');
  const [times, setTimes] = useState({ start: null, end: null });
  const [result, setResult] = useState(null);
  const box = useRef(null);
  const list = passages[lang];
  // The chosen passage first, then the others, so a 10 minute test never runs out of text.
  const target = useMemo(() => list.slice(pi).concat(list.slice(0, pi)).map((p) => p.text).join(' '), [list, pi]);
  const targetWords = useMemo(() => splitWords(target), [target]);

  const finish = (seconds) => {
    setResult(scoreTyping(target, box.current?.value ?? typed, seconds));
    setPhase('done');
  };
  const left = useCountdown(times.end, () => finish(minutes * 60));

  const start = () => {
    setTyped('');
    setTimes({ start: null, end: null });
    setResult(null);
    setPhase('running');
    setTimeout(() => box.current?.focus(), 0);
  };
  const onValue = (value) => {
    if (!times.start) { const now = Date.now(); setTimes({ start: now, end: now + minutes * 60 * 1000 }); }
    setTyped(value);
    const words = splitWords(value);
    if (words.length >= targetWords.length && /\s$/.test(value)) finish((Date.now() - (times.start || Date.now())) / 1000);
  };
  const onKeyDown = useLayoutKeys(box, lang === 'hi' ? layout : 'own', onValue);
  const stopNow = () => finish(times.start ? (Date.now() - times.start) / 1000 : 1);

  if (phase === 'setup' || phase === 'done') {
    return (
      <>
        {phase === 'done' && result && <TypingResult result={result} lang={lang} minutes={minutes} t={t} />}
        <form className="calc" onSubmit={(e) => { e.preventDefault(); start(); }}>
          <label className="field" htmlFor="ty-lang">{t('typingLang')}</label>
          <select id="ty-lang" className="input" value={lang} onChange={(e) => { setLang(e.target.value); setPi(0); }}>
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
          </select>
          <label className="field" htmlFor="ty-passage">{t('typingPassage')}</label>
          <select id="ty-passage" className="input" value={pi} onChange={(e) => setPi(Number(e.target.value))}>
            {list.map((p, i) => <option key={p.id} value={i}>{p.title}</option>)}
          </select>
          <label className="field" htmlFor="ty-min">{t('typingTime')}</label>
          <select id="ty-min" className="input" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
            {MINUTES.map((m) => <option key={m} value={m}>{t('examMinutes', { min: m })}</option>)}
          </select>
          {lang === 'hi' && (
            <>
              <label className="field" htmlFor="ty-layout">{t('typingLayout')}</label>
              <select id="ty-layout" className="input" value={layout} onChange={(e) => setLayout(e.target.value)}>
                {LAYOUTS.map((l) => <option key={l} value={l}>{t(`typingLayout_${l}`)}</option>)}
              </select>
              <p className="small">{t(layout === 'own' ? 'typingHindiNote' : 'typingLayoutNote')}</p>
            </>
          )}
          <div className="button-row">
            <button type="submit" className="button button-primary">{phase === 'done' ? t('typingAgain') : t('typingStart')}</button>
          </div>
        </form>
      </>
    );
  }

  return (
    <div className="typing-run">
      <div className="mock-bar">
        <span className="mock-clock" role="timer">{times.end ? clock(left) : t('typingWaiting', { time: clock(minutes * 60) })}</span>
        <button type="button" className="button button-small" onClick={stopNow}>{t('typingStop')}</button>
      </div>
      <PassageView words={targetWords} typed={splitWords(typed)} lang={lang} />
      <label className="field" htmlFor="ty-box">{t('typingBoxLabel')}</label>
      <textarea
        id="ty-box" ref={box} className="input typing-box" lang={lang} rows={6} value={typed} onChange={(e) => onValue(e.target.value)} onKeyDown={onKeyDown}
        onPaste={(e) => e.preventDefault()} onDrop={(e) => e.preventDefault()}
        autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
      />
    </div>
  );
}
