// Country home: hero, search box, exam cards, the visitor's own progress, and sets by subject.
import { SetList, bySubject } from '../shared/ui/SetList.jsx';
import { MyProgress } from '../features/practice/MyProgress.jsx';
import { ToolCards } from '../shared/ui/ToolCards.jsx';
import { ExamGroups } from './ExamGroups.jsx';
import { SearchBox } from '../shared/ui/SearchBox.jsx';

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

      <SearchBox action={`/${country}/${lang}/search/`} t={t} />

      <h2>{t('countryChooseExam')}</h2>
      <ExamGroups groups={data.groups} exams={data.exams} country={country} lang={lang} t={t} />

      <h2>{t('countryTools')}</h2>
      <ToolCards country={country} lang={lang} t={t} ca={data.ca} />

      <h2>{t('countryMocks')}</h2>
      <ul className="set-list">
        {data.exams.filter((e) => e.mock).map((e) => (
          <li key={e.id}>
            <a className="set-link" href={`/${country}/${lang}/${e.id}/#mocks`}>
              <span className="set-link-title">{t('countryMockCount', { exam: e.name, n: data.mocks.length })}</span>
              <span className="set-link-meta">{t('mockCardMeta')}</span>
            </a>
          </li>
        ))}
      </ul>

      <MyProgress sets={data.sets} pet={data.pet} country={country} lang={lang} t={t} />

      <h2>{t('countryBySubject')}</h2>
      {bySubject(data.sets).map((g) => (
        <section key={g.subject}>
          <h3>{t(`subject_${g.subject}`)}</h3>
          <SetList sets={g.sets} country={country} lang={lang} t={t} />
          {g.subject === 'science' && data.science && <p><a href={`/${country}/${lang}/science/`}>{t('sciNotesLink')}</a></p>}
          {g.subject === 'maths' && data.notes && <p><a href={`/${country}/${lang}/notes/`}>{t('notesLink')}</a></p>}
          {g.subject === 'awareness' && data.gaNotes && <p><a href={`/${country}/${lang}/notes/#awareness-notes`}>{t('gaNotesLink')}</a></p>}
          {g.subject === 'awareness' && data.ca && <p><a href={`/${country}/${lang}/current-affairs/`}>{t('caHomeLink')}</a></p>}
          {(g.subject === 'english' || g.subject === 'hindi') && data.langNotes && <p><a href={`/${country}/${lang}/notes/#${g.subject}-notes`}>{t(`langNotesLink_${g.subject}`)}</a></p>}
          {g.subject === 'pedagogy' && data.pedNotes && <p><a href={`/${country}/${lang}/notes/#pedagogy-notes`}>{t('pedNotesLink')}</a></p>}
        </section>
      ))}
      <p><a href={`/${country}/${lang}/practice/`}>{t('allSets')}</a></p>
    </>
  );
}
