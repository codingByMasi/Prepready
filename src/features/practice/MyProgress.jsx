// "Your progress" box on the country home. Reads this browser's saved scores, daily quiz run, revisions due, saved questions and fastest PET run after the page loads.
import { useEffect, useState } from 'react';
import { isWeak, readAll } from './progressStore.js';
import { studyStatus } from '../mistakes/studyStatus.js';
import { StudyStatus } from '../mistakes/StudyStatus.jsx';
import { localDay } from '../../shared/lib/timeText.js';
import { PetProgress, petRows } from '../pet/PetProgress.jsx';

export function MyProgress({ sets, pet, country, lang, t }) {
  const [rows, setRows] = useState([]);
  const [runs, setRuns] = useState([]);
  const [status, setStatus] = useState(null);
  useEffect(() => {
    const all = readAll();
    setRows(sets.filter((s) => all[`${country}/${s.slug}`]).map((s) => ({ ...s, p: all[`${country}/${s.slug}`] })).sort((a, b) => b.p.at - a.p.at).slice(0, 6));
    setStatus(studyStatus(localDay()));
    setRuns(petRows(pet));
  }, [sets, pet, country]);
  const active = status && (status.streak > 0 || status.mistakes > 0 || status.saved > 0);
  if (!rows.length && !active && !runs.length) return null;
  return (
    <section className="progress-box" aria-live="polite">
      <h2>{t('progressTitle')}</h2>
      {active && <StudyStatus status={status} country={country} lang={lang} t={t} />}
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
      <PetProgress rows={runs} t={t} />
    </section>
  );
}
