// A practice set page: title, topic note, a link to the topic's notes page, "Save for offline", the practice engine, and an ad slot after the result.
import { PracticeSet } from '../features/practice/PracticeSet.jsx';
import { AdSlot } from '../shared/ui/AdSlot.jsx';
import { showDate } from '../shared/lib/dates.js';
import { SaveOffline } from '../features/offline/SaveOffline.jsx';

// The words of the link back to the notes page, by kind of notes.
const setNotesKey = (area) => ({ awareness: 'setGaNotesLink', english: 'setLangNotesLink', hindi: 'setLangNotesLink', pedagogy: 'setPedNotesLink' })[area] || 'setNotesLink';

export function SetPage({ route, data, t }) {
  const { set, notes } = data;
  const { country, lang } = route;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href={`/${country}/${lang}/`}>{t('home')}</a> › <a href={`/${country}/${lang}/practice/`}>{t(`subject_${set.subject}`)}</a>
      </nav>
      <h1>{set.title}</h1>
      <p className="muted">{t('setMeta', { n: set.count, level: t(`level_${set.level}`) })}</p>
      <details className="topic-note" open>
        <summary>{t('setAbout')}</summary>
        {set.intro.map((p) => <p key={p}>{p}</p>)}
      </details>
      {notes && <p><a href={`/${country}/${lang}/notes/${notes.slug}/`}>{t(setNotesKey(notes.area), { topic: notes.name })}</a></p>}
      <p className="small">
        {t('setUsefulFor')}
        {set.exams.map((e, i) => <span key={e.id}>{i ? ', ' : ''}<a href={`/${country}/${lang}/${e.id}/`}>{e.name}</a></span>)}
        {'. '}{t('setLastChecked', { date: showDate(set.lastChecked, lang) })}
      </p>
      <SaveOffline path={`/${country}/${lang}/practice/${set.slug}/`} title={set.title} lang={lang} t={t} />
      <PracticeSet set={set} country={country} lang={lang} t={t} />
      <AdSlot name="set-bottom" />
    </>
  );
}
