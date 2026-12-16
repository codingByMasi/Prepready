// Daily quiz page: what it is, then today's 10 questions (picked in the browser by the visitor's date).
import { DailyQuiz } from '../features/daily/DailyQuiz.jsx';

export function DailyPage({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`/${country}/${lang}/`}>{t('home')}</a></nav>
      <h1>{t('dailyTitle')}</h1>
      {t('dailyIntro').split('\n').map((p) => <p key={p}>{p}</p>)}
      <DailyQuiz pool={data.pool} country={country} lang={lang} t={t} />
    </>
  );
}
