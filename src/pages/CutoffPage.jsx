// One exam's official past cut-offs: a table for each cycle by category, with the official result PDF it comes from.
import { showDate } from '../shared/lib/dates.js';
import { Crumbs } from '../shared/ui/Crumbs.jsx';

const catName = (c, t) => t(`cutCat_${c}`);

function CutTable({ c, lang, t }) {
  return (
    <section>
      <h2>{c.cycle}</h2>
      <p><strong>{c.stage}</strong></p>
      <div className="table-wrap">
        <table className="pattern-table">
          <caption className="small">{t('cutCaption', { cycle: c.cycle, max: c.max })}</caption>
          <thead><tr><th scope="col">{t('cutRowHead')}</th>{c.columns.map((k) => <th key={k} scope="col">{catName(k, t)}</th>)}</tr></thead>
          <tbody>
            {c.rows.map((r) => (
              <tr key={r.label}><th scope="row">{r.label}</th>{c.columns.map((k) => <td key={k}>{r.values[k] ?? '–'}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small">{c.scope} {t(`marksKind_${c.marks}`)}</p>
      <p className="small">
        {t('cutSource')} <a href={c.source.url} rel="noopener">{c.source.name}</a>
        {c.source.date && <> ({showDate(c.source.date, lang)})</>}
        {c.source.para && <>, {t('marksPara', { para: c.source.para })}</>}
      </p>
      {c.rows.some((r) => c.columns.some((k) => r.values[k] === undefined)) && <p className="small">{t('cutDash')}</p>}
    </section>
  );
}

export function CutoffPage({ route, data, t }) {
  const { country, lang } = route;
  const base = `/${country}/${lang}`;
  const e = data.exam;
  return (
    <>
      <Crumbs items={[{ href: `${base}/`, name: t('home') }, { href: `${base}/cut-off/`, name: t('cutIndexShort') }]} />
      <h1>{t('cutTitle', { exam: e.name })}</h1>
      <p className="lead">{t('cutIntro', { exam: e.name })}</p>
      <p className="small">{t('cutChecked', { date: showDate(data.lastChecked, lang) })}</p>
      {data.tables.map((c) => <CutTable key={c.id} c={c} lang={lang} t={t} />)}
      <h2>{t('cutReadTitle')}</h2>
      <ul>
        <li>{t('cutRead1')}</li>
        <li>{t('cutRead2')}</li>
        <li>{t('cutRead3')}</li>
      </ul>
      <ul>
        {data.inCalc && <li><a href={`${base}/marks-calculator/#${e.id}`}>{t('cutCalcLink', { exam: e.name })}</a></li>}
        <li><a href={`${base}/${e.id}/`}>{t('datesGuide', { exam: e.name })}</a></li>
        <li><a href={`${base}/normalisation/`}>{t('normLinkText')}</a></li>
        <li>{t('datesOfficialSite')}<a href={e.official.url} rel="noopener">{e.official.name}</a></li>
      </ul>
    </>
  );
}
