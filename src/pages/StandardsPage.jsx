// Physical standards for police, RPF, CAPF and Agniveer exams: the checker, then each exam's limits and tests with the notice they come from.
import { StandardsChecker } from '../features/physical/StandardsChecker.jsx';
import { showDate } from '../shared/lib/dates.js';
import { Crumbs } from '../shared/ui/Crumbs.jsx';

const limitText = (l, t) => [
  t('stdLimitHeight', { n: l.height }),
  l.chestU !== undefined && t('stdLimitChest', { n: l.chestU }),
  l.chestE !== undefined && t('stdLimitChestE', { n: l.chestE }),
  l.expansion !== undefined && t('stdLimitExp', { n: l.expansion }),
  l.weight !== undefined && t('stdLimitWeight', { n: l.weight }),
].filter(Boolean).join(', ');

function Entry({ e, base, t }) {
  return (
    <section id={e.id} className="dates-cycle">
      <h3>{e.name}</h3>
      {e.groups.length > 0 && (
        <dl className="elig-rules">
          {e.groups.map((g) => (
            <div key={g.id}>
              <dt>{g.name}</dt>
              <dd>
                {g.male && <>{t('stdMen')}: {limitText(g.male, t)}. </>}
                {g.female && <>{t('stdWomen')}: {limitText(g.female, t)}.</>}
              </dd>
            </div>
          ))}
        </dl>
      )}
      <ul className="elig-facts">
        {e.tests.male && <li>{t('stdMen')}: {e.tests.male}</li>}
        {e.tests.female && <li>{t('stdWomen')}: {e.tests.female}</li>}
        {e.notes.map((n) => <li key={n}>{n}</li>)}
      </ul>
      <p className="small">
        {t('stdSource')} <a href={e.source.url} rel="noopener">{e.source.ref}</a>
        {e.exams.map((x) => <span key={x.id}>{' · '}<a href={`${base}/${x.id}/`}>{t('datesGuide', { exam: x.name })}</a></span>)}
      </p>
    </section>
  );
}

export function StandardsPage({ route, data, t }) {
  const { country, lang } = route;
  const base = `/${country}/${lang}`;
  return (
    <>
      <Crumbs items={[{ href: `${base}/`, name: t('home') }]} />
      <h1>{t('stdTitle')}</h1>
      <p className="lead">{t('stdIntro')}</p>
      <p className="notice-box">{t('physFinal', { date: showDate(data.lastChecked, lang) })}</p>
      <StandardsChecker entries={data.entries} t={t} />
      <p><a href={`${base}/ssc-gd-physical/`}>{t('stdGdLink')}</a></p>
      <h2>{t('stdRulesTitle')}</h2>
      {data.entries.map((e) => <Entry key={e.id} e={e} base={base} t={t} />)}
      <h2>{t('physHowTitle')}</h2>
      <p>{t('stdHowText')}</p>
      <ul>
        <li><a href={`${base}/eligibility/`}>{t('stdEligLink')}</a></li>
        <li><a href={`${base}/exam-dates/`}>{t('marksDatesLink')}</a></li>
      </ul>
    </>
  );
}
