// Build time: picks the exam dates for one country and language, in stage order, with exam names and calendar events.
import { datesFor, stageOrder } from '../content/examDates.js';
import { examById, examsIn } from '../content/catalog.js';
import { pick } from '../shared/i18n/i18n.js';
import { petLink } from './petData.js';

const local = (x, lang) => (typeof x === 'string' ? x : pick(x, lang));

// Calendar events of one row, only those not over by the day the dates were checked.
const eventsOf = (r, lang, uidBase, checked) => (r.events || [])
  .map((ev, i) => ({ uid: `${uidBase}-${r.stage}-${i}`, start: ev.start, end: ev.end || null, title: pick(ev.title, lang) }))
  .filter((ev) => (ev.end || ev.start) >= checked);

export function datesData(country, lang) {
  const d = datesFor(country);
  if (!d) return null;
  const listed = new Set(d.exams.map((e) => e.exam));
  return {
    lastChecked: d.lastChecked,
    exams: d.exams.map((e) => ({
      id: e.exam,
      name: pick(examById(country, e.exam).name, lang),
      site: { name: local(e.site.name, lang), url: e.site.url },
      pet: petLink(country, e.exam, lang),
      cycles: e.cycles.map((c) => ({
        id: c.id, name: pick(c.name, lang), current: c.current,
        rows: [...c.rows]
          .sort((a, b) => stageOrder.indexOf(a.stage) - stageOrder.indexOf(b.stage))
          .map((r) => ({ stage: r.stage, status: r.status, value: r.value ? pick(r.value, lang) : null, source: r.source, events: eventsOf(r, lang, `${e.exam}-${c.id}`, d.lastChecked) })),
      })),
    })),
    // Every other exam on the site: no official dates on this page yet, so only its official site.
    others: examsIn(country).filter((e) => !listed.has(e.id)).map((e) => ({ id: e.id, name: pick(e.name, lang), site: { name: pick(e.official.name, lang), url: e.official.url } })),
  };
}
