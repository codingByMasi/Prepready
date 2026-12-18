// A practice set page: title, topic note, a link to the topic's notes page, "Save for offline", the practice engine, and an ad slot after the result.
import { PracticeSet } from '../features/practice/PracticeSet.jsx';
import { AdSlot } from '../shared/ui/AdSlot.jsx';
import { showDate } from '../shared/lib/dates.js';
import { UsefulFor } from '../shared/ui/UsefulFor.jsx';
import { RelatedLinks } from '../shared/ui/RelatedLinks.jsx';
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';
import { SaveOffline } from '../features/offline/SaveOffline.jsx';

// The words of the link back to the notes page, by kind of notes.
const setNotesKey = (area) => ({ awareness: 'setGaNotesLink', english: 'setLangNotesLink', hindi: 'setLangNotesLink', pedagogy: 'setPedNotesLink' })[area] || 'setNotesLink';

export function SetPage({ route, data, t }) {
  const { set, notes } = data;
  const { country, lang } = route;
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{set.title}</h1>
      <p className="muted">{t('setMeta', { n: set.count, level: t(`level_${set.level}`) })}</p>
      <details className="topic-note" open>
        <summary>{t('setAbout')}</summary>
        {set.intro.map((p) => <p key={p}>{p}</p>)}
      </details>
      {notes && <p><a href={`/${country}/${lang}/notes/${notes.slug}/`}>{t(setNotesKey(notes.area), { topic: notes.name })}</a></p>}
      <p className="small">
        <UsefulFor useful={data.usefulFor} fallback={set.exams} base={`/${country}/${lang}`} t={t} />
        {'. '}{t('setLastChecked', { date: showDate(set.lastChecked, lang) })}
      </p>
      <SaveOffline path={`/${country}/${lang}/practice/${set.slug}/`} title={set.title} lang={lang} t={t} />
      <PracticeSet set={set} country={country} lang={lang} t={t} />
      <RelatedLinks rows={data.related} t={t} />
      <AdSlot name="set-bottom" />
    </>
  );
}
