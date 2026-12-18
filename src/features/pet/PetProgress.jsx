// "Your progress" lines for the PET run: the fastest saved 1000 m time per exam and standard, and whether it is inside the limit.
import { readBest } from './petStore.js';
import { timeText } from './petText.js';

const stdKey = { male: 'stdMen', female: 'stdWomen' };

// pets: [{ exam, name, href, limits }] from the page data. Returns [{ key, href, name, std, best, ok }] for what this browser saved.
export const petRows = (pets = []) => pets.flatMap((p) => {
  const best = readBest(p.exam);
  return Object.keys(stdKey).filter((g) => best[g]).map((g) => ({ key: `${p.exam}-${g}`, href: p.href, name: p.name, g, best: best[g].best, ok: best[g].best <= p.limits[g] }));
});

export function PetProgress({ rows, t }) {
  if (!rows.length) return null;
  return (
    <ul className="set-list">
      {rows.map((r) => (
        <li key={r.key}>
          <a className="set-link" href={r.href}>
            <span className="set-link-title">{t('petProgress', { exam: r.name, std: t(stdKey[r.g]) })}</span>
            <span className="set-link-meta">
              {t('petProgressBest', { time: timeText(r.best, t) })} · <span className={r.ok ? 'verdict-right' : 'weak'}>{t(r.ok ? 'petInside' : 'petOver')}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
