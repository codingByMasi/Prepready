// A general science topic page: notes, a key facts box, 10 practice questions, related sets and sources. No ads near the quiz.
import { PracticeSet } from '../features/practice/PracticeSet.jsx';
import { SetList } from '../shared/ui/SetList.jsx';
import { showDate } from '../shared/lib/dates.js';

export function SciencePage({ route, data, t }) {
  const { topic, quiz, related, nextTopic, syllabus } = data;
  const { country, lang } = route;
  const base = `/${country}/${lang}`;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href={`${base}/`}>{t('home')}</a> › <a href={`${base}/science/`}>{t('sciIndexShort')}</a>
      </nav>
      <h1>{t('sciTopicTitle', { topic: topic.name })}</h1>
      <p className="muted">{t(`sciArea_${topic.area}`)} · {t('sciTopicMeta', { n: topic.count })}</p>

      <h2>{t('sciNotes')}</h2>
      {topic.notes.map((p) => <p key={p}>{p}</p>)}
      {topic.syllabusNote && <p className="small">{topic.syllabusNote}</p>}

      <aside className="key-facts" aria-labelledby="key-facts-title">
        <h2 id="key-facts-title">{t('sciFacts')}</h2>
        <ul>{topic.facts.map((f) => <li key={f}>{f}</li>)}</ul>
      </aside>

      <h2 id="practice">{t('sciPractice', { n: topic.count })}</h2>
      <p className="small">{t('sciPracticeIntro')}</p>
      <PracticeSet set={quiz} country={country} lang={lang} t={t} />

      {related.length > 0 && (
        <>
          <h2>{t('sciMoreSets')}</h2>
          <SetList sets={related} country={country} lang={lang} t={t} />
        </>
      )}
      <p>
        {nextTopic && <><a href={`${base}/science/${nextTopic.slug}/`}>{t('sciNextTopic', { topic: nextTopic.name })}</a><br /></>}
        <a href={`${base}/science/`}>{t('sciAllTopics')}</a>
      </p>

      <h2>{t('sciAboutTitle')}</h2>
      <p className="small">
        {t('setUsefulFor')}
        {topic.exams.map((e, i) => <span key={e.id}>{i ? ', ' : ''}<a href={`${base}/${e.id}/`}>{e.name}</a></span>)}
        {'. '}{t('setLastChecked', { date: showDate(topic.lastChecked, lang) })}
      </p>
      {syllabus && (
        <p className="small">
          {t('sciSyllabus', { no: syllabus.no, para: syllabus.para })}{' '}
          <a href={syllabus.url} rel="noopener">{t('sciSyllabusLink')}</a>
        </p>
      )}
      <p className="small">{t('sciSources')}</p>
      <ul className="small source-list">
        {topic.sources.map((s) => <li key={s.url + s.name}><a href={s.url} rel="noopener">{s.name}</a></li>)}
      </ul>
      <p className="small">{t('sciOwnWords')}</p>
    </>
  );
}
