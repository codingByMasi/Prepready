// The cut-off history list: exams with official past cut-offs on the site, and exams still waiting for an official result PDF.
import { showDate } from '../shared/lib/dates.js';
import { Crumbs } from '../shared/ui/Crumbs.jsx';

export function CutoffIndex({ route, data, t }) {
  const { country, lang } = route;
  const base = `/${country}/${lang}`;
  return (
    <>
      <Crumbs items={[{ href: `${base}/`, name: t('home') }]} />
      <h1>{t('cutIndexTitle')}</h1>
      <p className="lead">{t('cutIndexIntro')}</p>
      <p className="small">{t('cutChecked', { date: showDate(data.lastChecked, lang) })}</p>
      <ul>
        {data.exams.map((e) => <li key={e.id}><a href={`${base}/${e.id}/cut-off/`}>{t('cutTitle', { exam: e.name })}</a> <span className="small">({e.cycles.join(', ')})</span></li>)}
      </ul>
      {data.pending.length > 0 && (
        <>
          <h2>{t('cutPendingTitle')}</h2>
          <p>{t('cutPendingText', { list: data.pending.map((e) => e.name).join(', ') })}</p>
        </>
      )}
      <h2>{t('cutHowTitle')}</h2>
      <p>{t('cutHowText')}</p>
      <ul>
        <li><a href={`${base}/marks-calculator/`}>{t('normMarksLink')}</a></li>
        <li><a href={`${base}/normalisation/`}>{t('normLinkText')}</a></li>
      </ul>
    </>
  );
}
