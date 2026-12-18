// "My mistakes" page: the questions this visitor got wrong and their revision days, kept in their own browser. Not listed in search (noindex).
import { MyMistakes } from '../features/mistakes/MyMistakes.jsx';
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';

export function MistakesPage({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{t('mistakesTitle')}</h1>
      <p className="lead">{t('mistakesIntro')}</p>
      <MyMistakes bankUrl={data.bankUrl} country={country} lang={lang} t={t} />
      <p><a href={`/${country}/${lang}/saved/`}>{t('savedLink')}</a></p>
    </>
  );
}
