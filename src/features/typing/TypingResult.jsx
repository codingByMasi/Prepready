// Typing test result: net speed, gross speed, accuracy and mistakes, and whether a 10 minute test meets the RRB NTPC bar.
import { meetsRrbBar, rrbBar } from './typingScore.js';

export function TypingResult({ result, lang, minutes, exam, t }) {
  const bar = rrbBar[lang];
  const pass = meetsRrbBar(lang, result);
  return (
    <section className="result-card" tabIndex={-1} id="result" aria-live="polite">
      <h2>{t(exam ? 'typingExamResultTitle' : 'typingResultTitle')}</h2>
      <p className="result-score"><strong>{result.netWpm}</strong> {t('typingWpm')}</p>
      <p>{t('typingResultLine', { gross: result.grossWpm, acc: result.accuracy, words: result.words, m: result.mistakes })}</p>
      <p>{t('typingFinalLine', { f: result.finalMistakes })}</p>
      {minutes === 10
        ? <p className={pass ? 'verdict verdict-right' : 'verdict verdict-wrong'}>{t(pass ? 'typingRrbPass' : 'typingRrbNotYet', bar)}</p>
        : <p className="small">{t('typingRrbHint', bar)}</p>}
      {exam && <p className="small">{t('typingExamCounted')}</p>}
      <p className="small">{t('typingHowCounted')}</p>
    </section>
  );
}
