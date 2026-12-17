// All practice sets for a country, grouped by subject.
import { SetList, bySubject } from '../shared/ui/SetList.jsx';

export function PracticeIndex({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`/${country}/${lang}/`}>{t('home')}</a></nav>
      <h1>{t('practiceTitle')}</h1>
      <p className="lead">{t('practiceIntro')}</p>
      {bySubject(data.sets).map((g) => (
        <section key={g.subject}>
          <h2>{t(`subject_${g.subject}`)}</h2>
          <SetList sets={g.sets} country={country} lang={lang} t={t} />
          {g.subject === 'science' && data.science && <p><a href={`/${country}/${lang}/science/`}>{t('sciNotesLink')}</a></p>}
          {g.subject === 'maths' && data.notes && <p><a href={`/${country}/${lang}/notes/`}>{t('notesLink')}</a></p>}
          {g.subject === 'awareness' && data.gaNotes && <p><a href={`/${country}/${lang}/notes/#awareness-notes`}>{t('gaNotesLink')}</a></p>}
          {(g.subject === 'english' || g.subject === 'hindi') && data.langNotes && <p><a href={`/${country}/${lang}/notes/#${g.subject}-notes`}>{t(`langNotesLink_${g.subject}`)}</a></p>}
          {g.subject === 'pedagogy' && data.pedNotes && <p><a href={`/${country}/${lang}/notes/#pedagogy-notes`}>{t('pedNotesLink')}</a></p>}
        </section>
      ))}
    </>
  );
}
