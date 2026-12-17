// Loads each country's topic weightage maps (build time only).
const files = import.meta.glob('./weightage/*.js', { eager: true, import: 'default' });

export const weightageFor = (country) => files[`./weightage/${country}.js`] || null;

// The exams with a topic weightage page in this country.
export const weightageExams = (country) => (weightageFor(country)?.exams || []).map((e) => e.exam);

export const weightageEntry = (country, exam) => weightageFor(country)?.exams.find((e) => e.exam === exam) || null;
