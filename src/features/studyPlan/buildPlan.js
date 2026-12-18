// Builds a day-by-day study plan from an exam's sections and our pages. Pure and deterministic: the same input always gives the same plan,
// so the build can write the default plan into the HTML and the browser can make any other one without the server.
export const DAY_OPTIONS = [30, 60, 90];
export const HOUR_OPTIONS = [2, 4, 6];
export const DEFAULT_CHOICE = { days: 60, hours: 4 };
// Mocks come only in this many last days, one every MOCK_EVERY days; the last day is kept for light revision.
export const MOCK_WINDOW = 30;
export const MOCK_EVERY = 7;
// A mock and going through its wrong answers take about two of the day's one-hour blocks.
const MOCK_BLOCKS = 2;

// Only the offered values; anything else (an old or broken saved choice) falls back to the default.
export function cleanChoice(c) {
  return {
    days: DAY_OPTIONS.includes(c?.days) ? c.days : DEFAULT_CHOICE.days,
    hours: HOUR_OPTIONS.includes(c?.hours) ? c.hours : DEFAULT_CHOICE.hours,
  };
}

// Daily minutes per section, in proportion to its official question count, in steps of 5 minutes, adding up to the day exactly.
export function timeSplit(sections, hours) {
  const total = hours * 60;
  const weight = sections.reduce((n, s) => n + s.questions, 0);
  const out = sections.map((s) => ({ name: s.name, questions: s.questions, minutes: Math.round((total * s.questions) / weight / 5) * 5 }));
  const diff = total - out.reduce((n, s) => n + s.minutes, 0);
  if (out.length && diff) {
    const big = out.reduce((b, s, i) => (s.questions > out[b].questions ? i : b), 0);
    out[big].minutes += diff;
  }
  return out;
}

// Days with a mock: one every 7 days inside the last 30 days, never on the last day.
export function mockDays(days) {
  const start = Math.max(1, days - MOCK_WINDOW + 1);
  const out = [];
  for (let d = start + MOCK_EVERY - 1; d < days; d += MOCK_EVERY) out.push(d);
  return out;
}

// Picks sections in turn, in proportion to their question counts (smooth weighted round robin: no randomness, ties to the first section).
function sectionPicker(sections) {
  const current = sections.map(() => 0);
  const sum = sections.reduce((n, s) => n + s.questions, 0);
  return () => {
    sections.forEach((s, i) => { current[i] += s.questions; });
    const pick = current.reduce((b, c, i) => (c > current[b] ? i : b), 0);
    current[pick] -= sum;
    return pick;
  };
}

// Hands out a section's pages in order; when they run out, its practice sets come round again ("again").
function sectionQueue(section) {
  let next = 0;
  const repeat = section.again?.length ? section.again : section.items.map((x, i) => i).filter((i) => section.items[i].links?.length);
  return () => {
    if (next < section.items.length) return { item: next++, again: false };
    if (!repeat.length) return { item: null, again: false };
    const item = repeat[(next - section.items.length) % repeat.length];
    next += 1;
    return { item, again: true };
  };
}

// p: { sections: [{ name, questions, items, again }], mocks: [{ n, href }], fixed: { daily, mistakes, saved } }.
export function buildPlan(p, choice) {
  const { days, hours } = cleanChoice(choice);
  const pickSection = sectionPicker(p.sections);
  const queues = p.sections.map(sectionQueue);
  const seen = p.sections.map(() => new Set());
  const study = (n) => Array.from({ length: Math.max(0, n) }, () => {
    const s = pickSection();
    const { item, again } = queues[s]();
    if (item != null && !again && p.sections[s].items[item].links?.length) seen[s].add(item);
    return { type: 'study', s, item, again };
  });
  const slots = mockDays(days);
  const lastStart = Math.max(1, days - MOCK_WINDOW + 1);
  const rows = [];
  for (let day = 1; day <= days; day += 1) {
    const slot = slots.indexOf(day);
    if (day === days) {
      rows.push({ day, kind: 'final', items: [{ type: 'mistakes', href: p.fixed.mistakes }, { type: 'daily', href: p.fixed.daily }] });
    } else if (slot >= 0 && p.mocks.length) {
      const m = p.mocks[slot % p.mocks.length];
      rows.push({ day, kind: 'mock', items: [{ type: 'mock', n: m.n, href: m.href, retake: slot >= p.mocks.length }, { type: 'mockReview' }, ...study(hours - MOCK_BLOCKS)] });
    } else if (slot >= 0 || (day < lastStart && day % MOCK_EVERY === 0)) {
      rows.push({ day, kind: 'revise', items: [{ type: 'mistakes', href: p.fixed.mistakes }, { type: 'saved', href: p.fixed.saved }, { type: 'daily', href: p.fixed.daily }] });
    } else {
      rows.push({ day, kind: 'study', items: study(hours) });
    }
  }
  // Coverage counts our real pages only, not the "coming soon" topics.
  const total = p.sections.reduce((n, s) => n + s.items.filter((x) => x.links?.length).length, 0);
  const covered = seen.reduce((n, s) => n + s.size, 0);
  return { days, hours, rows, split: timeSplit(p.sections, hours), mockDays: p.mocks.length ? slots : [], covered, total };
}
