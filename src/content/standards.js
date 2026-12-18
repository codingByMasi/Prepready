// Loads the physical standards (height, chest, weight and physical tests) of exams other than SSC GD, read from their official notices (build time only).
const files = import.meta.glob('./standards/*.json', { eager: true, import: 'default' });

export const standardsFor = (country) => files[`./standards/${country}.json`] || null;

// Exams whose entry also gives the physical efficiency test (PET) in full numbers, for the PET guide and run checker pages: [{ exam, entry }].
export const petExams = (country) => (standardsFor(country)?.entries || []).filter((e) => e.pet).flatMap((e) => e.exams.map((exam) => ({ exam, entry: e })));
export const petFor = (country, exam) => petExams(country).find((x) => x.exam === exam)?.entry || null;
