// "Your progress" box on the country home. Reads this browser's saved scores and mistakes after the page loads.
import { useEffect, useState } from 'react';
import { isWeak, readAll } from './progressStore.js';
import { readMistakes } from '../mistakes/mistakesStore.js';

export function MyProgress({ sets, country, lang, t }) {
  const [rows, setRows] = useState([]);
  const [mistakes, setMistakes] = useState(0);
  useEffect(() => {
    const all = readAll();
    setRows(sets.filter((s) => all[`${country}/${s.slug}`]).map((s) => ({ ...s, p: all[`${country}/${s.slug}`] })).sort((a, b) => b.p.at - a.p.at).slice(0, 6));
    setMistakes(readMistakes().length);
  }, [sets, country]);
  if (!rows.length && !mistakes) return null;
  return (
    <section className="progress-box" aria-live="polite">
      <h2>{t('progressTitle')}</h2>
      {rows.length > 0 && (
      <ul className="set-list">
        {rows.map((s) => (
          <li key={s.slug}>
            <a className="set-link" href={`/${country}/${lang}/practice/${s.slug}/`}>
              <span className="set-link-title">{s.title}</span>
              <span className="set-link-meta">
                {t('progressBest', { best: s.p.best, total: s.p.total })}
                {isWeak(s.p) && <> · <span className="weak">{t('progressWeak')}</span></>}
              </span>
            </a>
          </li>
        ))}
      </ul>
      )}
      {mistakes > 0 && <p><a className="button" href={`/${country}/${lang}/mistakes/`}>{t('mistakesLinkCount', { n: mistakes })}</a></p>}
    </section>
  );
}
