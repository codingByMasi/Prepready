// Which exam guide titles may name a year: only where the pattern on the page is from that year's official notice.
// `from` is text that must stay in the pack's source name (a test checks it), so a pack moved to another notice drops its year until this list is checked again.
// `syllabus: true` means the syllabus on the page is from the same notice; otherwise the title puts the year on the pattern, not the syllabus.
export const examYears = {
  'bihar-police-special-branch-constable': { year: 2026, from: 'Advt. No. 01/2026', syllabus: true },
  'capf-ac': { year: 2026, from: 'CAPF (ACs) Examination 2026 notice', syllabus: true },
  cds: { year: 2027, from: 'CDS Examination (I) 2027 notice', syllabus: true },
  ctet: { year: 2026, from: 'CTET September 2026 information bulletin', syllabus: true },
  'ibps-clerk': { year: 2026, from: 'CRP CSA-XVI notice (2026)' },
  'ibps-po': { year: 2026, from: 'CRP PO/MT-XVI detailed notice (2026)' },
  'ibps-rrb-office-assistant': { year: 2026, from: 'CRP RRBs-XV revised notice (2026)' },
  'ibps-rrb-officer-scale-1': { year: 2026, from: 'CRP RRBs-XV revised notice (2026)' },
  'nda-na': { year: 2027, from: 'NDA & NA Examination (I) 2027 notice', syllabus: true },
  'rbi-grade-a': { year: 2026, from: 'Panel Year 2026' },
  'rbi-grade-b': { year: 2026, from: 'Panel Year 2026' },
  'rrb-alp': { year: 2026, from: 'CEN 01/2026', syllabus: true },
  'rrb-section-controller': { year: 2026, from: 'CEN 03/2026', syllabus: true },
  'sbi-clerk': { year: 2026, from: 'CRPD/CR/2026-27/17 (2026)' },
  'ssc-cgl': { year: 2026, from: 'Combined Graduate Level Examination, 2026 notice' },
  'ssc-gd': { year: 2026, from: 'Examination, 2026 notice of 01.12.2025' },
  'ssc-je': { year: 2026, from: 'Junior Engineer Examination, 2026 notice' },
  'ssc-stenographer': { year: 2026, from: "Stenographer Grade 'C' and 'D' Examination, 2026 notice" },
  'up-police-constable': { year: 2026, from: 'direct recruitment 2026 notice' },
  'up-police-si': { year: 2026, from: 'direct recruitment 2026 notice' },
  'upsc-cse-prelims': { year: 2026, from: 'Civil Services Examination 2026 notice', syllabus: true },
};

// The year for an exam pack's title, or null: { year, syllabus } only while the pack still cites the notice it was checked against.
export function examYear(e) {
  const y = examYears[e.id];
  if (!y || !String(e.source?.name || '').includes(y.from)) return null;
  return { year: y.year, syllabus: Boolean(y.syllabus) };
}
