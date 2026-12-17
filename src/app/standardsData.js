// Build time: physical standards of exams other than SSC GD, in the page language.
import { standardsFor } from '../content/standards.js';
import { examById } from '../content/catalog.js';
import { pick } from '../shared/i18n/i18n.js';

export function standardsData(country, lang) {
  const file = standardsFor(country);
  if (!file) return null;
  return {
    lastChecked: file.lastChecked,
    entries: file.entries.map((e) => ({
      ...e, name: pick(e.name, lang), source: { url: e.source.url, ref: pick(e.source.ref, lang) },
      exams: e.exams.map((id) => ({ id, name: pick(examById(country, id).name, lang) })),
      groups: e.groups.map((g) => ({ ...g, name: pick(g.name, lang) })),
      tests: Object.fromEntries(Object.entries(e.tests).map(([k, v]) => [k, pick(v, lang)])),
      notes: e.notes.map((n) => pick(n, lang)),
    })),
  };
}
