// Build time: the sitemap date of a page, taken from its content's own "last checked" date where it has one.
import { examById, setBySlug } from '../content/catalog.js';
import { scienceTopic } from '../content/science.js';
import { notesTopic } from '../content/notes.js';
import { awarenessTopic } from '../content/awareness.js';
import { languageTopic } from '../content/language.js';
import { pedagogyTopic } from '../content/pedagogy.js';
import { datesFor } from '../content/examDates.js';
import { eligibilityFor } from '../content/eligibility.js';
import { physicalFor } from '../content/physical.js';
import { weightageFor } from '../content/weightage.js';
import { studyPlanDate } from './studyPlanData.js';
import { stageDate } from './stageData.js';
import { petDate } from './petData.js';

const iso = /^\d{4}-\d{2}-\d{2}$/;
// The latest of several dates (an eligibility file has one per exam cycle).
const latest = (list) => list.filter((d) => iso.test(d || '')).sort().pop() || null;

function contentDate(r) {
  switch (r.kind) {
    case 'exam': case 'mock': return examById(r.country, r.exam)?.lastChecked;
    case 'set': return setBySlug(r.country, r.set)?.lastChecked;
    case 'scienceTopic': return scienceTopic(r.country, r.topic)?.lastChecked;
    case 'notesTopic': return (notesTopic(r.country, r.topic) || awarenessTopic(r.country, r.topic) || languageTopic(r.country, r.topic) || pedagogyTopic(r.country, r.topic))?.lastChecked;
    case 'dates': return datesFor(r.country)?.lastChecked;
    case 'eligibility': return latest([eligibilityFor(r.country)?.lastChecked, ...(eligibilityFor(r.country)?.cycles || []).map((c) => c.lastChecked)]);
    case 'gdPhysical': return latest([physicalFor(r.country)?.lastChecked, ...(physicalFor(r.country)?.groups || []).map((g) => g.lastChecked)]);
    case 'weightage': return weightageFor(r.country)?.lastChecked;
    case 'studyPlan': return studyPlanDate(r.country, r.exam);
    case 'stage': case 'stagePractice': case 'stageMock': return stageDate(r);
    case 'pet': case 'petChecker': return petDate(r);
    default: return null;
  }
}

// YYYY-MM-DD: the content date, or the build date when the page has none. Never later than the build date.
export function lastmodFor(r, today) {
  const d = contentDate(r);
  return iso.test(d || '') && d < today ? d : today;
}
