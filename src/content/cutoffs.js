// Loads each country's official past cut-offs, read from official result notices and PDFs (build time only).
const files = import.meta.glob('./cutoffs/*.json', { eager: true, import: 'default' });

export const cutoffsFor = (country) => files[`./cutoffs/${country}.json`] || null;

// One exam's cut-off tables, or null when no official cut-off is on the site yet.
export function cutoffTables(country, exam) {
  return cutoffsFor(country)?.exams.find((e) => e.exam === exam)?.tables || null;
}
