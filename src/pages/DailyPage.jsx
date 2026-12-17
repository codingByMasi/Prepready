// Daily quiz page: what it is, then today's 10 questions (picked in the browser by the visitor's date).
import { DailyQuiz } from '../features/daily/DailyQuiz.jsx';
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';

export function DailyPage({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{t('dailyTitle')}</h1>
      {t('dailyIntro').split('\n').map((p) => <p key={p}>{p}</p>)}
      <DailyQuiz pool={data.pool} country={country} lang={lang} t={t} />
    </>
  );
}
