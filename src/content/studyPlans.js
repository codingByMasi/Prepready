// Loads each country's study plan list and guides (build time only).
const files = import.meta.glob('./studyPlans/*.js', { eager: true, import: 'default' });

export const studyPlansFor = (country) => files[`./studyPlans/${country}.js`] || null;

// The exams with a study plan page in this country.
export const studyPlanExams = (country) => (studyPlansFor(country)?.exams || []).map((e) => e.exam);

export const studyPlanEntry = (country, exam) => studyPlansFor(country)?.exams.find((e) => e.exam === exam) || null;
