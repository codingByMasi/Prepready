// "My mistakes" page: the questions this visitor got wrong, kept in their own browser. Not listed in search (noindex).
import { MyMistakes } from '../features/mistakes/MyMistakes.jsx';

export function MistakesPage({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`/${country}/${lang}/`}>{t('home')}</a></nav>
      <h1>{t('mistakesTitle')}</h1>
      <p className="lead">{t('mistakesIntro')}</p>
      <MyMistakes bankUrl={data.bankUrl} country={country} lang={lang} t={t} />
    </>
  );
}
