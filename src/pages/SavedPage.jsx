// "Saved questions" page: the questions this visitor saved, kept in their own browser. Not listed in search engines (noindex).
import { SavedQuestions } from '../features/saved/SavedQuestions.jsx';
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';

export function SavedPage({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{t('savedTitle')}</h1>
      <p className="lead">{t('savedIntro')}</p>
      <SavedQuestions bankUrl={data.bankUrl} country={country} lang={lang} t={t} />
    </>
  );
}
