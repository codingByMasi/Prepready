// Current affairs hub: what it is, the daily quiz, every month with its notes and quiz, and the 10 newest items.
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';
import { CaCredit } from '../features/currentAffairs/CaCredit.jsx';

export function CaHubPage({ route, data, t }) {
  const { country, lang } = route;
  const base = `/${country}/${lang}/current-affairs`;
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{t('caHubTitle')}</h1>
      <p className="lead">{t('caHubIntro')}</p>
      <div className="button-row">
        <a className="button button-primary" href={`${base}/daily-quiz/`}>{t('caDailyButton')}</a>
        <a className="button" href={`${base}/${data.months[0].month}/`}>{t('caLatestMonthButton', { month: data.months[0].name })}</a>
      </div>

      <h2>{t('caMonthsTitle')}</h2>
      <ul className="card-list">
        {data.months.map((m) => (
          <li key={m.month} className="ca-month">
            <a className="card card-link" href={`${base}/${m.month}/`}>
              <span className="card-title">{t('caMonthTitle', { month: m.name })}</span>
              <span className="card-meta">{t('caMonthMeta', { n: m.items, q: m.questions })}</span>
            </a>
            <a className="chip" href={`${base}/${m.month}/quiz/`}>{t('caQuizTitle', { month: m.name })}</a>
          </li>
        ))}
      </ul>

      <h2>{t('caLatestTitle')}</h2>
      <ul className="card-list">
        {data.latest.map((i) => (
          <li key={i.id}>
            <a className="card card-link" href={`${base}/${i.month}/#${i.id}`}>
              <span className="card-title">{i.title}</span>
              <span className="card-meta">{i.dateText} · {t(`caCat_${i.category}`)}</span>
            </a>
          </li>
        ))}
      </ul>
      <CaCredit t={t} />
    </>
  );
}
