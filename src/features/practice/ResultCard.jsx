// Score card shown once every question in the set is answered.
import { percent, resultMessageKey } from './scoreSet.js';

export function ResultCard({ score, best, next, country, lang, t, onRetry }) {
  const p = percent(score.correct, score.total);
  return (
    <section className="result-card" aria-live="polite" tabIndex={-1} id="result">
      <h2>{t('resultTitle')}</h2>
      <p className="result-score"><strong>{score.correct}</strong> / {score.total}</p>
      <p className="result-percent">{t('resultPercent', { p })}</p>
      <p>{t(resultMessageKey(p))}</p>
      {best !== null && <p className="small">{t('resultBest', { best, n: score.total })} {t('resultSaved')}</p>}
      <div className="button-row">
        <button type="button" className="button" onClick={onRetry}>{t('resultTryAgain')}</button>
        {next && <a className="button button-primary" href={`/${country}/${lang}/practice/${next.slug}/`}>{t('resultNext')}: {next.title}</a>}
      </div>
      <p><a href={`/${country}/${lang}/practice/`}>{t('resultAll')}</a></p>
    </section>
  );
}
