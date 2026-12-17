// Loads the general science topic pages (notes, key facts and 10 questions each) for each country (build time only).
export { scienceAreas } from './scienceAreas.js';

const files = import.meta.glob('./science/*/*.json', { eager: true, import: 'default' });

// The official notice that sets the science syllabus, per country.
export const scienceSyllabus = {
  in: { no: 'CEN No. 09/2025', para: '14.1', url: 'https://www.rrbcdg.gov.in/uploads/2025/09-LVL1/092025-CEN.pdf' },
};

export const scienceTopics = Object.entries(files)
  .map(([path, topic]) => ({ ...topic, country: path.split('/')[2] }))
  .sort((a, b) => a.order - b.order);

export const scienceIn = (country) => scienceTopics.filter((t) => t.country === country);
export const scienceTopic = (country, slug) => scienceTopics.find((t) => t.country === country && t.slug === slug) || null;

// The practice id of a topic's quiz; progress is saved under it, so it must never clash with a set slug.
export const scienceQuizSlug = (slug) => `science-${slug}`;
