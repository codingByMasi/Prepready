// Age and eligibility checker page: the checker, the rules used for each exam, and how they were checked.
import { EligibilityChecker } from '../features/eligibility/EligibilityChecker.jsx';
import { showDate } from '../features/eligibility/dateMath.js';
import { categories } from '../content/eligibility.js';

const yearsList = (map, t) => {
  const list = Object.entries(map).filter(([, n]) => n > 0).map(([c, n]) => `${c} ${n}`);
  return list.length ? list.join(', ') + t('eligYearsWord') : t('eligRelaxNone');
};
// Categories whose relaxation this site has not read from the notice yet.
const missing = (map) => categories.filter((c) => map[c] === undefined);

function RuleCard({ c, t, country, lang }) {
  return (
    <section id={c.id} className="dates-cycle">
      <h3>{c.name}</h3>
      {c.status !== 'confirmed' ? <p>{t('eligNotConfirmedRules', { date: showDate(c.ageDate) })}</p> : (
        <dl className="elig-rules">
          <dt>{t('eligAgeLimit')}</dt>
          <dd>{t('eligAgeLimitValue', { min: c.minAge, max: c.maxAge, date: showDate(c.ageDate), from: showDate(c.dobFrom), to: showDate(c.dobTo) })}</dd>
          <dt>{t('eligRelaxRow')}</dt>
          <dd>{yearsList(c.relax, t)}{missing(c.relax).length > 0 && <> {t('eligRelaxMissing', { list: missing(c.relax).join(', ') })}</>} ({c.refs.relax})</dd>
          <dt>{t('eligEsmRow')}</dt>
          <dd>{c.esm ? <>{yearsList(c.esm.relax, t)} {t('eligEsmAfter')}</> : t('eligNotOnSite')}</dd>
          <dt>{t('eligPwbdRow')}</dt>
          <dd>{!c.pwbd ? t('eligNotOnSite') : c.pwbd.allowed ? yearsList(c.pwbd.relax, t) : t('eligPwbdNo')}</dd>
        </dl>
      )}
      <dl className="elig-rules">
        <dt>{t('eligQualRow')}</dt>
        <dd>{c.qualification.text}</dd>
      </dl>
      {c.notes.length > 0 && <ul className="elig-facts">{c.notes.map((n) => <li key={n}>{n}</li>)}</ul>}
      <p className="small">
        {t('eligNoticeYear', { year: c.notice.year })} <a href={c.notice.url} rel="noopener">{t('eligOpenNotice', { no: c.notice.no })}</a>
        {' · '}<a href={`/${country}/${lang}/${c.exam}/`}>{t('datesGuide', { exam: c.examName })}</a>
      </p>
    </section>
  );
}

export function EligibilityPage({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`/${country}/${lang}/`}>{t('home')}</a></nav>
      <h1>{t('eligTitle')}</h1>
      <p className="lead">{t('eligIntro')}</p>
      <p className="notice-box">{t('eligFinal', { date: showDate(data.lastChecked) })}</p>
      <EligibilityChecker cycles={data.cycles} t={t} />
      <p><a href={`/${country}/${lang}/exam-dates/`}>{t('eligDatesLink')}</a></p>
      <p><a href={`/${country}/${lang}/ssc-gd-physical/`}>{t('examPhysLink')}</a></p>
      <p><a href={`/${country}/${lang}/physical-standards/`}>{t('physAllLink')}</a></p>

      <h2>{t('eligRulesTitle')}</h2>
      {data.cycles.map((c) => <RuleCard key={c.id} c={c} t={t} country={country} lang={lang} />)}

      <h2>{t('eligHowTitle')}</h2>
      <p>{t('eligHowText')}</p>
    </>
  );
}
