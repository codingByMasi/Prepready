// Build time: the eligibility rules for one country in the page language, with each exam's name.
import { examById } from '../content/catalog.js';
import { eligibilityFor } from '../content/eligibility.js';
import { pick } from '../shared/i18n/i18n.js';

export function eligibilityData(country, lang) {
  const file = eligibilityFor(country);
  if (!file) return null;
  const cycles = file.cycles.map((c) => ({
    ...c,
    examName: pick(examById(country, c.exam).name, lang),
    name: pick(c.name, lang),
    qualification: { accept: c.qualification.accept, text: pick(c.qualification.text, lang) },
    refs: Object.fromEntries(Object.entries(c.refs).map(([k, v]) => [k, pick(v, lang)])),
    notes: c.notes.map((n) => pick(n, lang)),
  }));
  return { lastChecked: file.lastChecked, cycles };
}
