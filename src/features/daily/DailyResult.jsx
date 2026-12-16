// Daily quiz score card: score, days in a row, and a share button that puts the score and link in a message.
import { useState } from 'react';
import { config } from '../../config.js';
import { shareText } from '../../shared/lib/share.js';
import { showDate } from '../../shared/lib/dates.js';
import { percent, resultMessageKey } from '../practice/scoreSet.js';

export function DailyResult({ score, record, day, country, lang, t }) {
  const [shared, setShared] = useState('');
  const p = percent(score.correct, score.total);
  const url = `${config.siteUrl}/${country}/${lang}/daily-quiz/`;
  const onShare = async () => {
    const text = t('dailyShareText', { c: score.correct, n: score.total, date: showDate(day, lang), site: config.siteName });
    setShared(await shareText({ title: t('dailyTitle'), text, url }));
  };
  return (
    <section className="result-card" aria-live="polite" tabIndex={-1} id="result">
      <h2>{t('dailyResultTitle')}</h2>
      <p className="result-score"><strong>{score.correct}</strong> / {score.total}</p>
      <p className="result-percent">{t('resultPercent', { p })}</p>
      <p>{t(resultMessageKey(p))}</p>
      {record && <p className="small">{t('dailyStreak', { n: record.streak })} {t('resultSaved')}</p>}
      <div className="button-row">
        <button type="button" className="button button-primary" onClick={onShare}>{t('dailyShare')}</button>
        <a className="button" href={`/${country}/${lang}/practice/`}>{t('resultAll')}</a>
      </div>
      {shared === 'copied' && <p className="small" role="status">{t('dailyCopied')}</p>}
      {shared === 'failed' && <p className="small" role="status">{t('dailyShareFailed', { url })}</p>}
      <p className="small">{t('dailyComeBack')}</p>
    </section>
  );
}
