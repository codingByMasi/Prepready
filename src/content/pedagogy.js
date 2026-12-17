// Loads the Child Development and Pedagogy notes pages (notes, key facts and 15 questions each) for each country (build time only).
const files = import.meta.glob('./pedagogy/*/*.json', { eager: true, import: 'default' });

// The official notice that lists this section: 30 questions, 30 marks, in CTET Paper I and Paper II (section 7 and Appendix I).
const ctetBulletin = 'https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2026/05/202605111250310617.pdf';
export const pedagogySyllabus = {
  in: [{ exam: 'ctet', no: 'CTET information bulletin (September 2026)', para: 'Appendix I', url: ctetBulletin }],
};

// Exam guides that link to these notes: CTET has the section; KVS primary and TGT posts need a CTET pass (CBSE notification 01/2025 for KVS, para 2).
export const pedagogyGuides = { in: ['ctet', 'kvs'] };

export const pedagogyTopics = Object.entries(files)
  .map(([path, topic]) => ({ ...topic, country: path.split('/')[2] }))
  .sort((a, b) => a.order - b.order);

export const pedagogyIn = (country) => pedagogyTopics.filter((t) => t.country === country);
export const pedagogyTopic = (country, slug) => pedagogyTopics.find((t) => t.country === country && t.slug === slug) || null;

// The pedagogy notes page that covers a practice set, so the set page can link back to it.
export const pedagogyForSet = (country, setSlug) => pedagogyIn(country).find((t) => t.related.includes(setSlug)) || null;
