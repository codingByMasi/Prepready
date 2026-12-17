// A quiz notes page (general awareness, English, Hindi or pedagogy): notes, a quick facts box, 15 practice questions, related sets and sources. No ads.
import { PracticeSet } from '../features/practice/PracticeSet.jsx';
import { SetList } from '../shared/ui/SetList.jsx';
import { showDate } from '../shared/lib/dates.js';

export function AwarenessPage({ route, data, t }) {
  const { topic, quiz, related, nextTopic, syllabus } = data;
  const { country, lang } = route;
  const base = `/${country}/${lang}`;
  const ga = topic.area === 'awareness';
  const k = { awareness: 'ga', pedagogy: 'ped' }[topic.area] || 'lang';
  const allKey = { awareness: 'gaAllTopics', pedagogy: 'pedAllTopics' }[topic.area] || `langAllTopics_${topic.area}`;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href={`${base}/`}>{t('home')}</a> › <a href={`${base}/notes/`}>{t('notesIndexShort')}</a>
      </nav>
      <h1>{t('gaTopicTitle', { topic: topic.name })}</h1>
      <p className="muted">{t(`notesArea_${topic.area}`)} · {t('gaTopicMeta', { n: quiz.questions.length })}</p>
      <p><a className="button" href="#practice">{t('gaJump', { n: quiz.questions.length })}</a></p>

      <h2>{t('notesNotes')}</h2>
      {topic.notes.map((p) => <p key={p} className="notes-text">{p}</p>)}
      {ga && <p className="small">{t('gaStable')}</p>}

      <aside className="key-facts" aria-labelledby="key-facts-title">
        <h2 id="key-facts-title">{t('gaFacts')}</h2>
        <ul>{topic.facts.map((f) => <li key={f}>{f}</li>)}</ul>
      </aside>

      <h2 id="practice">{t('gaPractice', { n: quiz.questions.length })}</h2>
      <p className="small">{t('gaPracticeIntro')}</p>
      <PracticeSet set={quiz} country={country} lang={lang} t={t} />

      {related.length > 0 && (
        <section className="notes-practice" aria-labelledby="more-sets">
          <h2 id="more-sets">{t('gaMoreSets')}</h2>
          <SetList sets={related} country={country} lang={lang} t={t} />
        </section>
      )}
      <p>
        {nextTopic && <><a href={`${base}/notes/${nextTopic.slug}/`}>{t('notesNextTopic', { topic: nextTopic.name })}</a><br /></>}
        <a href={`${base}/notes/#${topic.area}-notes`}>{t(allKey)}</a><br />
        <a href={`${base}/practice/`}>{t('gaAllSets')}</a>
      </p>

      <h2>{t('notesAboutTitle')}</h2>
      <p className="small">
        {t('setUsefulFor')}
        {topic.exams.map((e, i) => <span key={e.id}>{i ? ', ' : ''}<a href={`${base}/${e.id}/`}>{e.name}</a></span>)}
        {'. '}{t('setLastChecked', { date: showDate(topic.lastChecked, lang) })}
      </p>
      <p className="small">{t(syllabus.length ? `${k}SyllabusIntro` : 'gaSyllabusOnly', { item: topic.syllabusItem })}</p>
      {syllabus.length > 0 && <ul className="small source-list">
        {syllabus.map((n) => (
          <li key={n.url}>{t(`${k}SyllabusItem`, { exam: n.exam, no: n.no, para: n.para })}{' '}<a href={n.url} rel="noopener">{t('notesSyllabusLink')}</a></li>
        ))}
      </ul>}
      {ga && <p className="small">{t('gaNtpcNote')}</p>}
      {k === 'ped' && <p className="small">{t('pedKvsNote')}{' '}<a href={`${base}/kvs/`}>{t('pedKvsLink')}</a></p>}
      <p className="small">{t(`${k}Sources`)}</p>
      <ul className="small source-list">
        {topic.sources.map((s) => <li key={s.url + s.name}><a href={s.url} rel="noopener">{s.name}</a></li>)}
      </ul>
      <p className="small">{t(`${k}OwnWords`)}</p>
    </>
  );
}
