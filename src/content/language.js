// Loads the English and Hindi language notes pages (notes, key facts and 15 questions each) for each country (build time only).
const files = import.meta.glob('./language/*/*.json', { eager: true, import: 'default' });

// The official notice of the exam these pages are written for. Its section name, question count and marks are not stated on the pages,
// because the notice could not be opened from here to confirm them (see docs/03-content-rules.md).
export const languageSyllabus = {
  in: [
    { exam: 'ssc-gd', no: 'Constable (GD) 2026', url: 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_CTGD_2026.pdf' },
  ],
};

// English pages come first, then Hindi, each in its own order.
export const languageAreas = ['english', 'hindi'];

export const languageTopics = Object.entries(files)
  .map(([path, topic]) => ({ ...topic, country: path.split('/')[2] }))
  .sort((a, b) => languageAreas.indexOf(a.area) - languageAreas.indexOf(b.area) || a.order - b.order);

export const languageIn = (country) => languageTopics.filter((t) => t.country === country);
export const languageTopic = (country, slug) => languageTopics.find((t) => t.country === country && t.slug === slug) || null;

// The language notes page that covers a practice set, so the set page can link back to it.
export const languageForSet = (country, setSlug) => languageIn(country).find((t) => t.related.includes(setSlug)) || null;
