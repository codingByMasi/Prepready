// The typing screen used by every mode: clock bar with a finish button, the passage, and the box to type in.
import { PassageView } from './PassageView.jsx';
import { splitWords } from './typingScore.js';
import { useLayoutKeys } from './useLayoutKeys.js';

export function TypingArea({ box, words, typed, onValue, lang, layout, clockText, stopLabel, onStop, heading, t }) {
  const onKeyDown = useLayoutKeys(box, lang === 'hi' ? layout : 'own', onValue);
  return (
    <div className="typing-run">
      {heading && <h2 className="typing-step">{heading}</h2>}
      <div className="mock-bar">
        <span className="mock-clock" role="timer">{clockText}</span>
        <button type="button" className="button" onClick={onStop}>{stopLabel}</button>
      </div>
      <PassageView words={words} typed={splitWords(typed)} lang={lang} />
      <label className="field" htmlFor="ty-box">{t('typingBoxLabel')}</label>
      <textarea
        id="ty-box" ref={box} className="input typing-box" lang={lang} rows={6} value={typed} onChange={(e) => onValue(e.target.value)} onKeyDown={onKeyDown}
        onPaste={(e) => e.preventDefault()} onDrop={(e) => e.preventDefault()}
        autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
      />
    </div>
  );
}
