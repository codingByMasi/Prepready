// "Saved questions" page: the questions this visitor saved, kept in their own browser. Not listed in search engines (noindex).
import { SavedQuestions } from '../features/saved/SavedQuestions.jsx';

export function SavedPage({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href={`/${country}/${lang}/`}>{t('home')}</a> › <a href={`/${country}/${lang}/mistakes/`}>{t('mistakesTitle')}</a>
      </nav>
      <h1>{t('savedTitle')}</h1>
      <p className="lead">{t('savedIntro')}</p>
      <SavedQuestions bankUrl={data.bankUrl} country={country} lang={lang} t={t} />
    </>
  );
}
