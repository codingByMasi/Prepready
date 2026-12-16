// Picks the page component for a route and wraps it in the site layout.
import { makeT } from '../shared/i18n/i18n.js';
import { Layout } from '../shared/ui/Layout.jsx';
import { inLang, pathFor } from './routes.js';
import { WorldHome } from '../pages/WorldHome.jsx';
import { CountryHome } from '../pages/CountryHome.jsx';
import { ExamPage } from '../pages/ExamPage.jsx';
import { PracticeIndex } from '../pages/PracticeIndex.jsx';
import { SetPage } from '../pages/SetPage.jsx';
import { InfoPage } from '../pages/InfoPage.jsx';
import { NotFound } from '../pages/NotFound.jsx';

const pages = { world: WorldHome, country: CountryHome, exam: ExamPage, practiceIndex: PracticeIndex, set: SetPage, info: InfoPage };

export function App({ route, data }) {
  const lang = route.lang || 'en';
  const t = makeT(lang);
  const Page = pages[route.kind] || NotFound;
  const other = inLang(route, lang === 'hi' ? 'en' : 'hi');
  // Info pages are shared by all countries, so their logo goes to the world home.
  const homeHref = route.country ? `/${route.country}/${lang}/` : '/';
  return (
    <Layout lang={lang} t={t} homeHref={homeHref} switchHref={other ? pathFor(other) : null}>
      <Page route={route} data={data} t={t} />
    </Layout>
  );
}
