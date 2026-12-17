// Build time: the SSC GD physical standards for one country in the page language.
import { physicalFor } from '../content/physical.js';
import { pick } from '../shared/i18n/i18n.js';

export function physicalData(country, lang) {
  const file = physicalFor(country);
  if (!file) return null;
  return {
    ...file,
    name: pick(file.name, lang),
    groups: file.groups.map((g) => ({ ...g, name: pick(g.name, lang) })),
  };
}
