// Monthly current affairs quiz: every question written for that month's PIB items, run by the practice engine, each with its source.
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';
import { PracticeSet } from '../features/practice/PracticeSet.jsx';
import { CaQuestionSource } from '../features/currentAffairs/CaQuestionSource.jsx';
import { CaCredit } from '../features/currentAffairs/CaCredit.jsx';
import { AdSlot } from '../shared/ui/AdSlot.jsx';

export function CaQuizPage({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{data.set.title}</h1>
      <p className="lead">{t('caQuizIntro', { q: data.questions, month: data.name })}</p>
      <p><a href={`/${country}/${lang}/current-affairs/${data.month}/`}>{t('caQuizNotesLink', { month: data.name })}</a></p>
      <PracticeSet set={data.set} country={country} lang={lang} t={t} footerFor={(q) => <CaQuestionSource q={q} country={country} lang={lang} t={t} />} />
      <AdSlot name="ca-quiz-bottom" />
      <CaCredit t={t} />
    </>
  );
}
