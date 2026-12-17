// SSC GD physical standards page: the checker, every limit in the notice by group, the race, and how it was checked.
import { PhysicalChecker } from '../features/physical/PhysicalChecker.jsx';
import { raceText, weightText } from '../features/physical/raceText.js';
import { showDate } from '../features/eligibility/dateMath.js';

function GroupCard({ g, t }) {
  return (
    <section className="dates-cycle">
      <h3>{g.name}</h3>
      <dl className="elig-rules">
        <dt>{t('physHeight')}</dt>
        <dd>{t('physHeightValue', { male: g.height.male, female: g.height.female, para: g.heightPara })}</dd>
        <dt>{t('physChestRow')}</dt>
        <dd>{t('physChestValue', { u: g.chest.unexpanded, x: g.chest.expansion, para: g.chestPara })}</dd>
      </dl>
    </section>
  );
}

export function PhysicalPage({ route, data, t }) {
  const { country, lang } = route;
  const { race, paras } = data;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`/${country}/${lang}/`}>{t('home')}</a></nav>
      <h1>{t('physTitle')}</h1>
      <p className="lead">{t('physIntro')}</p>
      <p className="notice-box">{t('physFinal', { date: showDate(data.lastChecked) })}</p>
      <PhysicalChecker data={data} t={t} />

      <h2>{t('physRaceTitle')}</h2>
      <dl className="elig-rules">
        {['other', 'ladakh'].map((r) => (
          <div key={r}>
            <dt>{t(`physRegion_${r}`)}</dt>
            <dd>{t('physGender_male')}: {raceText(race[r].male, t)}. {t('physGender_female')}: {raceText(race[r].female, t)}.</dd>
          </div>
        ))}
      </dl>
      <p className="small">{t('physRaceNote', { para: race.para })}</p>

      <h2>{t('physRulesTitle')}</h2>
      {data.groups.map((g) => <GroupCard key={g.id} g={g} t={t} />)}
      <ul className="elig-facts">
        <li>{t('physNoChest', { para: paras.femaleChest })}</li>
        <li>{weightText(data, t)}</li>
        <li>{t('physCertificate', { para: paras.certificate })}</li>
        <li>{t('physEsmText', { para: paras.esm })}</li>
        <li>{t('physPregnancy', { para: paras.pregnancy })}</li>
        <li>{t('physAppeal', { para: paras.appeal })}</li>
      </ul>
      <p className="small">
        <a href={data.notice.url} rel="noopener">{t('physOpenNotice', { date: showDate(data.notice.date) })}</a>{' · '}
        <a href={data.bmi.corrigendum.url} rel="noopener">{t('physOpenCorr', { date: showDate(data.bmi.corrigendum.date) })}</a>
      </p>
      <p>
        <a href={`/${country}/${lang}/${data.exam}/`}>{t('physGuideLink')}</a>{' · '}
        <a href={`/${country}/${lang}/eligibility/#${data.exam}`}>{t('physEligLink')}</a>{' · '}
        <a href={`/${country}/${lang}/exam-dates/#${data.exam}`}>{t('physDatesLink')}</a>
      </p>

      <h2>{t('physHowTitle')}</h2>
      <p>{t('physHowText')}</p>
    </>
  );
}
