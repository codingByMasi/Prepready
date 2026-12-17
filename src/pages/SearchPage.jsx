// Site search page: one box that finds exam guides, mocks, practice sets, notes and tools in English, Hindi or Hinglish. Not listed in search engines (noindex).
import { SiteSearch } from '../features/search/SiteSearch.jsx';
import { words } from '../shared/i18n/i18n.js';

export function SearchPage({ route, data, t }) {
  const { country, lang } = route;
  const base = `/${country}/${lang}`;
  const browse = [
    { href: `${base}/`, label: t('searchBrowseExams') },
    { href: `${base}/practice/`, label: t('practiceTitle') },
    ...(data.notes ? [{ href: `${base}/notes/`, label: t('notesIndexShort') }] : []),
    ...(data.science ? [{ href: `${base}/science/`, label: t('sciIndexShort') }] : []),
  ];
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`${base}/`}>{t('home')}</a></nav>
      <h1>{t('searchTitle')}</h1>
      <p className="lead">{t('searchIntro')}</p>
      <SiteSearch indexUrl={data.indexUrl} ideas={words(lang).searchIdeas} browse={browse} t={t} />
    </>
  );
}
