// Loads the extra scoring rules some exams need beyond their pack: a different cut per section, qualifying-only sections and pass marks.
const files = import.meta.glob('./scoring/*.json', { eager: true, import: 'default' });

export const scoringFor = (country) => files[`./scoring/${country}.json`]?.exams || {};
