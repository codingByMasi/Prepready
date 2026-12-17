// Loads the physical standards (height, chest, weight and physical tests) of exams other than SSC GD, read from their official notices (build time only).
const files = import.meta.glob('./standards/*.json', { eager: true, import: 'default' });

export const standardsFor = (country) => files[`./standards/${country}.json`] || null;
