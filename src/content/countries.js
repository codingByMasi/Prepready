// Countries that are live, with their languages (first one is the default).
export const countries = [
  { id: 'in', name: { en: 'India', hi: 'भारत' }, langs: ['hi', 'en'], flag: '🇮🇳' },
];

export const siteLangs = ['en', 'hi'];

export const countryById = (id) => countries.find((c) => c.id === id);
