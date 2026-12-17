// A notes topic page. Maths and reasoning: notes, a formula box, 3 worked examples, its practice sets. GA pages go to AwarenessPage. No ads.
import { SetList } from '../shared/ui/SetList.jsx';
import { AwarenessPage } from './AwarenessPage.jsx';
import { showDate } from '../shared/lib/dates.js';

export function NotesPage({ route, data, t }) {
  if (data.quiz) return <AwarenessPage route={route} data={data} t={t} />;
  const { topic, related, nextTopic, syllabus } = data;
  const { country, lang } = route;
  const base = `/${country}/${lang}`;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href={`${base}/`}>{t('home')}</a> › <a href={`${base}/notes/`}>{t('notesIndexShort')}</a>
      </nav>
      <h1>{t('notesTopicTitle', { topic: topic.name })}</h1>
      <p className="muted">{t(`notesArea_${topic.area}`)} · {t('notesTopicMeta', { n: topic.examples.length })}</p>
      {related.length > 0 && <p><a className="button" href="#practice">{t('notesJump', { n: related.length })}</a></p>}

      <h2>{t('notesNotes')}</h2>
      {topic.notes.map((p) => <p key={p} className="notes-text">{p}</p>)}

      <aside className="formula-box" aria-labelledby="formula-title">
        <h2 id="formula-title">{t('notesFormulas')}</h2>
        <dl className="formula-list">
          {topic.formulas.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.formula}</dd>
            </div>
          ))}
        </dl>
      </aside>

      <h2>{t('notesExamples')}</h2>
      {topic.examples.map((e, i) => (
        <article key={e.id} id={e.id} className="worked-example" aria-labelledby={`${e.id}-title`}>
          <h3 id={`${e.id}-title`}>{t('notesExample', { n: i + 1 })}</h3>
          <p>{e.question}</p>
          <ol className="example-steps">{e.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          <p className="example-answer">{t('notesAnswer', { answer: e.answer })}</p>
        </article>
      ))}

      {related.length > 0 && (
        <section className="notes-practice" aria-labelledby="practice">
          <h2 id="practice">{t('notesPractice', { topic: topic.name })}</h2>
          <p className="small">{t('notesPracticeIntro')}</p>
          <SetList sets={related} country={country} lang={lang} t={t} />
        </section>
      )}
      <p>
        {nextTopic && <><a href={`${base}/notes/${nextTopic.slug}/`}>{t('notesNextTopic', { topic: nextTopic.name })}</a><br /></>}
        <a href={`${base}/notes/`}>{t('notesAllTopics')}</a>
      </p>

      <h2>{t('notesAboutTitle')}</h2>
      <p className="small">
        {t('setUsefulFor')}
        {topic.exams.map((e, i) => <span key={e.id}>{i ? ', ' : ''}<a href={`${base}/${e.id}/`}>{e.name}</a></span>)}
        {'. '}{t('setLastChecked', { date: showDate(topic.lastChecked, lang) })}
      </p>
      {syllabus && (
        <p className="small">
          {t('notesSyllabusTopic', { no: syllabus.no, para: syllabus.para, item: topic.syllabusItem })}{' '}
          <a href={syllabus.url} rel="noopener">{t('notesSyllabusLink')}</a>
        </p>
      )}
      <p className="small">{t('notesChecked')}</p>
      <p className="small">{t('notesOwnWords')}</p>
    </>
  );
}
