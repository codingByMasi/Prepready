// Daily current affairs quiz page: 10 questions picked in the browser by the visitor's date from the newest PIB items.
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';
import { CaDailyQuiz } from '../features/currentAffairs/CaDailyQuiz.jsx';
import { CaCredit } from '../features/currentAffairs/CaCredit.jsx';

export function CaDailyPage({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{t('caDailyTitle')}</h1>
      <p className="lead">{t('caDailyIntro', { date: data.latestText })}</p>
      <CaDailyQuiz data={data} country={country} lang={lang} t={t} />
      <p><a href={`/${country}/${lang}/current-affairs/`}>{t('caAllMonths')}</a></p>
      <CaCredit t={t} />
    </>
  );
}
