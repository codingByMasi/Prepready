// Loads the maths and reasoning topic notes (notes, formulas and 3 worked examples each) for each country (build time only).
export { notesAreas } from './notesAreas.js';

const files = import.meta.glob('./notes/*/*.json', { eager: true, import: 'default' });

// The official notice whose syllabus gives the topic list, per country.
export const notesSyllabus = {
  in: { no: 'CEN No. 09/2025', para: '14.1', url: 'https://www.rrbcdg.gov.in/uploads/2025/09-LVL1/092025-CEN.pdf' },
};

export const notesTopics = Object.entries(files)
  .map(([path, topic]) => ({ ...topic, country: path.split('/')[2] }))
  .sort((a, b) => a.order - b.order);

export const notesIn = (country) => notesTopics.filter((t) => t.country === country);
export const notesTopic = (country, slug) => notesTopics.find((t) => t.country === country && t.slug === slug) || null;

// The notes page that covers a practice set, so the set page can link back to it.
export const notesForSet = (country, setSlug) => notesIn(country).find((t) => t.related.includes(setSlug)) || null;
