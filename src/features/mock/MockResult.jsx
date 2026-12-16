// Mock test result: marks with negative marking, a table by section, and a full answer review.
import { useState } from 'react';
import { MockReview } from './MockReview.jsx';

export function MockResult({ mock, flat, answers, score, saved, onRetry, t }) {
  const [review, setReview] = useState(false);
  return (
    <>
      <section className="result-card" tabIndex={-1} id="result" aria-live="polite">
        <h2>{t('mockResultTitle')}</h2>
        <p className="result-score"><strong>{score.total}</strong> / {score.max}</p>
        <p>{t('mockResultLine', { r: score.right, w: score.wrong, l: score.left })}</p>
        {saved && <p className="small">{t('mockResultBest', { best: saved.best, max: saved.max })} {t('resultSaved')}</p>}
        <p className="small">{t('mockRawNote')}</p>
      </section>
      <div className="table-wrap">
        <table className="pattern-table">
          <thead>
            <tr><th scope="col">{t('examSection')}</th><th scope="col">{t('mockColRight')}</th><th scope="col">{t('mockColWrong')}</th><th scope="col">{t('mockColLeft')}</th><th scope="col">{t('examMarks')}</th></tr>
          </thead>
          <tbody>
            {score.rows.map((r) => (
              <tr key={r.name}><td>{r.name}</td><td>{r.right}</td><td>{r.wrong}</td><td>{r.left}</td><td>{r.marks} / {r.max}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="button-row">
        <button type="button" className="button button-primary" aria-expanded={review} onClick={() => setReview((v) => !v)}>{review ? t('mockHideReview') : t('mockShowReview')}</button>
        <button type="button" className="button" onClick={onRetry}>{t('mockRetry')}</button>
      </div>
      {review && <MockReview mock={mock} flat={flat} answers={answers} t={t} />}
    </>
  );
}
