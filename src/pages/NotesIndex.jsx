// Notes index: the maths, reasoning and general awareness topic pages grouped by section, with the syllabus source.
import { notesAreas } from '../content/notesAreas.js';

export function NotesIndex({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`/${country}/${lang}/`}>{t('home')}</a></nav>
      <h1>{t('notesIndexTitle')}</h1>
      <p className="lead">{t('notesIndexIntro')}</p>
      {notesAreas.map((area) => {
        const list = data.topics.filter((s) => s.area === area);
        if (!list.length) return null;
        return (
          <section key={area} id={`${area}-notes`}>
            <h2>{t(`notesArea_${area}`)}</h2>
            <ul className="card-list">
              {list.map((s) => (
                <li key={s.slug}>
                  <a className="card card-link" href={`/${country}/${lang}/notes/${s.slug}/`}>
                    <span className="card-title">{s.name}</span>
                    <span className="card-meta">{s.summary}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {data.ca && (
        <section id="current-affairs">
          <h2>{t('caHubTitle')}</h2>
          <p><a href={`/${country}/${lang}/current-affairs/`}>{t('caNotesLink')}</a></p>
        </section>
      )}
      <p><a href={`/${country}/${lang}/practice/`}>{t('allSets')}</a></p>
      {data.syllabus && (
        <p className="small">
          {t('notesSyllabus', { no: data.syllabus.no, para: data.syllabus.para })}{' '}
          <a href={data.syllabus.url} rel="noopener">{t('notesSyllabusLink')}</a>
        </p>
      )}
      <p className="small">{t('notesOwnWords')}</p>
    </>
  );
}
