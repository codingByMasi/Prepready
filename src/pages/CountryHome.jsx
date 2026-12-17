// Country home: hero, exam cards, the visitor's own progress, and sets by subject.
import { SetList, bySubject } from '../shared/ui/SetList.jsx';
import { MyProgress } from '../features/practice/MyProgress.jsx';
import { ToolCards } from '../shared/ui/ToolCards.jsx';

export function CountryHome({ route, data, t }) {
  const { country, lang } = route;
  const first = data.sets[0];
  return (
    <>
      <section className="hero">
        <h1>{t('countryHeroTitle')}</h1>
        <p className="lead">{t('countryHeroText')}</p>
        <div className="button-row">
          <a className="button button-primary" href={`/${country}/${lang}/daily-quiz/`}>{t('countryDaily')}</a>
          {first && <a className="button" href={`/${country}/${lang}/practice/${first.slug}/`}>{t('countryStart')}</a>}
        </div>
      </section>

      <h2>{t('countryChooseExam')}</h2>
      <ul className="card-list">
        {data.exams.map((e) => (
          <li key={e.id}>
            <a className="card card-link" href={`/${country}/${lang}/${e.id}/`}>
              <span className="card-title">{e.name}</span>
              <span className="card-meta">{t('examCardMeta', { q: e.questions, min: e.minutes, neg: e.neg })}</span>
            </a>
          </li>
        ))}
      </ul>

      <h2>{t('countryTools')}</h2>
      <ToolCards country={country} lang={lang} t={t} />

      <h2>{t('countryMocks')}</h2>
      <ul className="set-list">
        {data.exams.filter((e) => e.mock).flatMap((e) => data.mocks.map((n) => (
          <li key={`${e.id}-${n}`}>
            <a className="set-link" href={`/${country}/${lang}/${e.id}/mock-test-${n}/`}>
              <span className="set-link-title">{e.name}: {t('mockName', { n })}</span>
              <span className="set-link-meta">{t('mockCardMeta')}</span>
            </a>
          </li>
        )))}
      </ul>

      <MyProgress sets={data.sets} country={country} lang={lang} t={t} />

      <h2>{t('countryBySubject')}</h2>
      {bySubject(data.sets).map((g) => (
        <section key={g.subject}>
          <h3>{t(`subject_${g.subject}`)}</h3>
          <SetList sets={g.sets} country={country} lang={lang} t={t} />
          {g.subject === 'science' && data.science && <p><a href={`/${country}/${lang}/science/`}>{t('sciNotesLink')}</a></p>}
          {g.subject === 'maths' && data.notes && <p><a href={`/${country}/${lang}/notes/`}>{t('notesLink')}</a></p>}
          {g.subject === 'awareness' && data.gaNotes && <p><a href={`/${country}/${lang}/notes/#awareness-notes`}>{t('gaNotesLink')}</a></p>}
          {(g.subject === 'english' || g.subject === 'hindi') && data.langNotes && <p><a href={`/${country}/${lang}/notes/#${g.subject}-notes`}>{t(`langNotesLink_${g.subject}`)}</a></p>}
        </section>
      ))}
      <p><a href={`/${country}/${lang}/practice/`}>{t('allSets')}</a></p>
    </>
  );
}
