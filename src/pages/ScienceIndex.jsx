// General science index: the topic pages grouped by physics, chemistry and life science, with the syllabus source.
import { scienceAreas } from '../content/scienceAreas.js';

export function ScienceIndex({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`/${country}/${lang}/`}>{t('home')}</a></nav>
      <h1>{t('sciIndexTitle')}</h1>
      <p className="lead">{t('sciIndexIntro')}</p>
      {scienceAreas.map((area) => {
        const list = data.topics.filter((s) => s.area === area);
        if (!list.length) return null;
        return (
          <section key={area}>
            <h2>{t(`sciArea_${area}`)}</h2>
            <ul className="card-list">
              {list.map((s) => (
                <li key={s.slug}>
                  <a className="card card-link" href={`/${country}/${lang}/science/${s.slug}/`}>
                    <span className="card-title">{s.name}</span>
                    <span className="card-meta">{s.summary}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {data.syllabus && (
        <p className="small">
          {t('sciSyllabus', { no: data.syllabus.no, para: data.syllabus.para })}{' '}
          <a href={data.syllabus.url} rel="noopener">{t('sciSyllabusLink')}</a>
        </p>
      )}
      <p className="small">{t('sciOwnWords')}</p>
    </>
  );
}
