// Mocks whose sections are timed one by one (IBPS and SBI prelims): which section is open, how long it runs, and which questions can be opened.

// True when every section has its own minutes; then the sections run one at a time.
export const isTimed = (mock) => mock.sections.length > 0 && mock.sections.every((s) => s.minutes > 0);

// How long the open section runs (timed mocks) or the whole test runs, in milliseconds.
export const runTime = (mock, si) => (isTimed(mock) ? mock.sections[si].minutes : mock.minutes) * 60 * 1000;

// [first, last] question index that can be opened: every question, or only the open section's.
export function openRange(flat, section) {
  if (section == null) return [0, flat.length - 1];
  const first = flat.findIndex((q) => q.si === section);
  let last = first;
  while (last + 1 < flat.length && flat[last + 1].si === section) last += 1;
  return [first, last];
}

// Keeps an index inside the open range.
export const clampTo = ([first, last], i) => Math.max(first, Math.min(last, i));
