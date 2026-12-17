// The RRB normalisation method as written in the RRB notice of 04.11.2024: shift percentiles, the base shift and the two interpolation formulas.
const round5 = (n) => Math.round(n * 1e5) / 1e5;
const mean = (a) => a.reduce((n, x) => n + x, 0) / a.length;

// Point 4: candidates in the shift with raw marks equal to or below yours, divided by all who appeared in the shift, × 100. Point 6: 5 decimals.
export const percentileIn = (scores, marks) => round5((scores.filter((s) => s <= marks).length / scores.length) * 100);

// Point 9, "Selection of Base Shift": among shifts with at least 70% of the average number present, the one with the highest mean.
// Returns { base (index), avgCount, means, eligible[] } or { tie: true, ... } when two eligible shifts share the highest mean
// (the notice then looks at individual marks and the number present, which this small calculator does not try).
export function baseShift(shifts) {
  const avgCount = mean(shifts.map((s) => s.length));
  const means = shifts.map((s) => round5(mean(s)));
  const eligible = shifts.map((s) => s.length >= 0.7 * avgCount);
  const top = Math.max(...means.filter((m, i) => eligible[i]));
  const best = means.map((m, i) => (eligible[i] && m === top ? i : -1)).filter((i) => i >= 0);
  return { base: best.length === 1 ? best[0] : null, tie: best.length > 1, avgCount: round5(avgCount), means, eligible };
}

// The base shift's percentile for each different raw mark, lowest first: [{ x: percentile, y: marks }].
export function basePoints(base) {
  return [...new Set(base)].sort((a, b) => a - b).map((y) => ({ x: percentileIn(base, y), y }));
}

// Point 9: normalised marks for percentile X. Returns { n, rule, x1, y1, x2, y2 } or { error }.
// rule 'same': X is a base percentile. Rule 'a': X at or above the base's lowest percentile, X1 just below and X2 just above X.
// Rule 'b': X below the base's lowest percentile, X1 the lowest base percentile and X2 the next one up.
export function normalisedMarks(x, base) {
  const pts = basePoints(base);
  if (pts.length < 2) return { error: 'normErrBase' };
  const same = pts.find((p) => p.x === x);
  if (same) return { n: same.y, rule: 'same', x1: same.x, y1: same.y };
  if (x >= pts[0].x) {
    const hi = pts.findIndex((p) => p.x > x);
    const [p1, p2] = [pts[hi - 1], pts[hi]];
    return { n: round5(((p2.y - p1.y) / (p2.x - p1.x)) * (x - p1.x) + p1.y), rule: 'a', x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y };
  }
  const [p1, p2] = pts;
  return { n: round5(p1.y - ((p2.y - p1.y) / (p2.x - p1.x)) * (p1.x - x)), rule: 'b', x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y };
}

// Reads a typed list of marks ("45, 52.5 61") into numbers, or null when something is not a number.
export function readMarks(text) {
  const parts = String(text).split(/[\s,;]+/).filter(Boolean);
  const nums = parts.map(Number);
  return parts.length && nums.every((n) => Number.isFinite(n)) ? nums : null;
}

// The whole method for one candidate: shifts is a list of mark lists, mine the index of the candidate's shift.
export function normalise(shifts, mine, marks) {
  if (shifts.some((s) => !s || s.length < 2)) return { error: 'normErrShift' };
  if (!shifts[mine].includes(marks)) return { error: 'normErrMine' };
  const pick = baseShift(shifts);
  if (pick.tie) return { error: 'normErrTie', ...pick };
  const x = percentileIn(shifts[mine], marks);
  return { ...pick, x, ...normalisedMarks(x, shifts[pick.base]) };
}
