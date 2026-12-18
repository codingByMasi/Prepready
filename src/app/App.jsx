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
import { DailyPage } from '../pages/DailyPage.jsx';
import { MarksPage } from '../pages/MarksPage.jsx';
import { TypingPage } from '../pages/TypingPage.jsx';
import { MockPage } from '../pages/MockPage.jsx';
import { DatesPage } from '../pages/DatesPage.jsx';
import { EligibilityPage } from '../pages/EligibilityPage.jsx';
import { PhysicalPage } from '../pages/PhysicalPage.jsx';
import { ScienceIndex } from '../pages/ScienceIndex.jsx';
import { SciencePage } from '../pages/SciencePage.jsx';
import { NotesIndex } from '../pages/NotesIndex.jsx';
import { NotesPage } from '../pages/NotesPage.jsx';
import { MistakesPage } from '../pages/MistakesPage.jsx';
import { SearchPage } from '../pages/SearchPage.jsx';
import { CutoffPage } from '../pages/CutoffPage.jsx';
import { CutoffIndex } from '../pages/CutoffIndex.jsx';
import { WeightagePage } from '../pages/WeightagePage.jsx';
import { StudyPlanPage } from '../pages/StudyPlanPage.jsx';
import { NormalisationPage } from '../pages/NormalisationPage.jsx';
import { StandardsPage } from '../pages/StandardsPage.jsx';
import { SavedPage } from '../pages/SavedPage.jsx';
import { OfflinePage } from '../pages/OfflinePage.jsx';
import { CaHubPage } from '../pages/CaHubPage.jsx';
import { CaMonthPage } from '../pages/CaMonthPage.jsx';
import { CaQuizPage } from '../pages/CaQuizPage.jsx';
import { CaDailyPage } from '../pages/CaDailyPage.jsx';
import { StagePage } from '../pages/StagePage.jsx';
import { StagePracticePage } from '../pages/StagePracticePage.jsx';
import { PetPage } from '../pages/PetPage.jsx';
import { PetCheckerPage } from '../pages/PetCheckerPage.jsx';

const pages = {
  world: WorldHome, country: CountryHome, exam: ExamPage, practiceIndex: PracticeIndex, set: SetPage, info: InfoPage,
  daily: DailyPage, marks: MarksPage, typing: TypingPage, mock: MockPage, dates: DatesPage, eligibility: EligibilityPage,
  gdPhysical: PhysicalPage, scienceIndex: ScienceIndex, scienceTopic: SciencePage,
  notesIndex: NotesIndex, notesTopic: NotesPage, mistakes: MistakesPage, search: SearchPage, saved: SavedPage, offline: OfflinePage,
  cutoff: CutoffPage, cutoffIndex: CutoffIndex, weightage: WeightagePage, studyPlan: StudyPlanPage, normalisation: NormalisationPage, standards: StandardsPage,
  caHub: CaHubPage, caMonth: CaMonthPage, caQuiz: CaQuizPage, caDaily: CaDailyPage,
  stage: StagePage, stagePractice: StagePracticePage, stageMock: MockPage, pet: PetPage, petChecker: PetCheckerPage,
};

export function App({ route, data }) {
  const lang = route.lang || 'en';
  const t = makeT(lang);
  const Page = pages[route.kind] || NotFound;
  const other = inLang(route, lang === 'hi' ? 'en' : 'hi');
  // Info pages are shared by all countries, so their logo goes to the world home.
  const homeHref = route.country ? `/${route.country}/${lang}/` : '/';
  // The header search link, on every country page except the search page itself.
  const searchHref = route.country && route.kind !== 'search' ? pathFor({ kind: 'search', country: route.country, lang }) : null;
  return (
    <Layout lang={lang} t={t} homeHref={homeHref} switchHref={other ? pathFor(other) : null} searchHref={searchHref} mistakesHref={route.country ? pathFor({ kind: 'mistakes', country: route.country, lang }) : null}>
      <Page route={route} data={data} t={t} />
    </Layout>
  );
}
