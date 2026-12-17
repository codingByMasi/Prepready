// "My mistakes" page: the questions this visitor got wrong and their revision days, kept in their own browser. Not listed in search (noindex).
import { MyMistakes } from '../features/mistakes/MyMistakes.jsx';

export function MistakesPage({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`/${country}/${lang}/`}>{t('home')}</a></nav>
      <h1>{t('mistakesTitle')}</h1>
      <p className="lead">{t('mistakesIntro')}</p>
      <MyMistakes bankUrl={data.bankUrl} country={country} lang={lang} t={t} />
      <p><a href={`/${country}/${lang}/saved/`}>{t('savedLink')}</a></p>
    </>
  );
}
