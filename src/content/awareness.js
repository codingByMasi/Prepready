// Loads the general awareness notes pages (notes, key facts and 15 questions each) for each country (build time only).
const files = import.meta.glob('./awareness/*/*.json', { eager: true, import: 'default' });

// The official notices that list general awareness, per country. NTPC also has a GA section, but its notice is not confirmed here.
export const awarenessSyllabus = {
  in: [
    { exam: 'rrb-group-d', no: 'CEN No. 09/2025', para: '14.1', url: 'https://www.rrbcdg.gov.in/uploads/2025/09-LVL1/092025-CEN.pdf' },
    { exam: 'ssc-gd', no: 'Constable (GD) 2026', para: '12.1.11.2', url: 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_CTGD_2026.pdf' },
  ],
};

export const awarenessTopics = Object.entries(files)
  .map(([path, topic]) => ({ ...topic, country: path.split('/')[2] }))
  .sort((a, b) => a.order - b.order);

export const awarenessIn = (country) => awarenessTopics.filter((t) => t.country === country);
export const awarenessTopic = (country, slug) => awarenessTopics.find((t) => t.country === country && t.slug === slug) || null;

// The practice id of a topic's quiz; progress is saved under it, so the "notes-" prefix keeps it apart from every set slug.
export const awarenessQuizSlug = (slug) => `notes-${slug}`;

// The awareness notes page that covers a practice set, so the set page can link back to it.
export const awarenessForSet = (country, setSlug) => awarenessIn(country).find((t) => t.related.includes(setSlug)) || null;
