// Test helper: works out every notes example again from its numbers with its own small maths (no eval), so a wrong answer fails the test.
const sum = (list) => list.reduce((a, b) => a + b, 0);

// A tiny calculator in BODMAS order: brackets, "of", × and ÷ left to right, then + and − left to right. "3/4" is a fraction.
export function evaluate(text) {
  const tokens = text.match(/\d+\/\d+|\d+(?:\.\d+)?|of|[()×÷+−]/g) || [];
  if (tokens.join('') !== text.replace(/\s+/g, '')) throw new Error(`Unknown sign in ${text}`);
  let i = 0;
  const peek = () => tokens[i];
  const take = () => tokens[i++];
  const factor = () => {
    const tk = take();
    if (tk === '(') {
      const v = expr();
      if (take() !== ')') throw new Error(`Missing bracket in ${text}`);
      return v;
    }
    if (/^\d+\/\d+$/.test(tk)) { const [a, b] = tk.split('/').map(Number); return a / b; }
    if (/^\d/.test(tk)) return Number(tk);
    throw new Error(`Unexpected ${tk} in ${text}`);
  };
  const ofTerm = () => { let v = factor(); while (peek() === 'of') { take(); v *= factor(); } return v; };
  const term = () => {
    let v = ofTerm();
    while (peek() === '×' || peek() === '÷') { const op = take(); const r = ofTerm(); v = op === '×' ? v * r : v / r; }
    return v;
  };
  function expr() {
    let v = term();
    while (peek() === '+' || peek() === '−') { const op = take(); const r = term(); v = op === '+' ? v + r : v - r; }
    return v;
  }
  const v = expr();
  if (i !== tokens.length) throw new Error(`Left over signs in ${text}`);
  return v;
}

// Builds the series from its rule, one term longer than given. fits says whether the given terms follow the rule.
export function seriesNext({ terms, rule }) {
  const seq = [];
  for (let k = 0; k <= terms.length; k += 1) {
    if (rule.type === 'powers') seq.push((rule.start + k) ** rule.power + rule.offset);
    else if (k === 0) seq.push(terms[0]);
    else if (rule.type === 'linear') seq.push(seq[k - 1] * rule.mul + rule.add);
    else if (rule.type === 'diffs') seq.push(seq[k - 1] + rule.first + (k - 1) * rule.step);
    else throw new Error(`Unknown rule ${rule.type}`);
  }
  return { fits: terms.every((t, k) => t === seq[k]), next: seq[terms.length] };
}

// The eight directions, 45° apart, going clockwise from North.
export const HEADINGS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const TURN = { S: 0, R: 90, L: -90 };
const norm = (deg) => ((deg % 360) + 360) % 360;
const tidy = (n) => Math.round(n * 1e9) / 1e9;

// Walks the legs from the start; each leg is [turn before it (S straight, R right, L left), km].
export function walk({ face, legs }) {
  let deg = HEADINGS.indexOf(face) * 45;
  let x = 0;
  let y = 0;
  for (const [turn, km] of legs) {
    deg = norm(deg + TURN[turn]);
    x += km * Math.sin((deg * Math.PI) / 180);
    y += km * Math.cos((deg * Math.PI) / 180);
  }
  x = tidy(x);
  y = tidy(y);
  const from = (y > 0 ? 'N' : y < 0 ? 'S' : '') + (x > 0 ? 'E' : x < 0 ? 'W' : '');
  return { distance: Math.hypot(x, y), from, facing: HEADINGS[deg / 45] };
}

// Turns in degrees, clockwise plus and anticlockwise minus; gives the final facing direction.
export const turnTo = ({ face, turns }) => HEADINGS[norm(HEADINGS.indexOf(face) * 45 + sum(turns)) / 45];

// Works out the answer for one example's check.
export function solve(c) {
  switch (c.kind) {
    case 'percentOf': return (c.base * c.rate) / 100;
    case 'percentChange': return ((c.to - c.from) / c.from) * 100;
    case 'successive': return c.changes.reduce((v, r) => (v * (100 + r)) / 100, c.base);
    case 'ratioShare': return (c.total * c.parts[c.index]) / sum(c.parts);
    case 'fourthProportional': return (c.b * c.c) / c.a;
    case 'ratioAdd': {
      // Try each whole-number multiplier until the new ratio holds: (r0·x + k) × n1 = (r1·x + k) × n0.
      const [r0, r1] = c.ratio;
      const [n0, n1] = c.newRatio;
      for (let x = 1; x <= 10000; x += 1) if ((r0 * x + c.add) * n1 === (r1 * x + c.add) * n0) return c.ratio[c.index] * x;
      return null;
    }
    case 'si': return (c.p * c.r * c.t) / 100;
    case 'ci': { let a = c.p; for (let y = 0; y < c.t; y += 1) a += (a * c.r) / 100; return a - c.p; }
    case 'ciMinusSi': return solve({ ...c, kind: 'ci' }) - solve({ ...c, kind: 'si' });
    case 'workTogether': return 1 / sum(c.days.map((d) => 1 / d));
    case 'workAlone': return 1 / (1 / c.together - 1 / c.known);
    case 'workLeft': { const left = 1 - c.together * (1 / c.days[0] + 1 / c.days[1]); return left * c.days[0]; }
    case 'speedMs': return (c.distanceKm * 1000) / (c.hours * 3600);
    case 'trainPass': return (c.lengthM + c.extraM) / ((c.speedKmh * 1000) / 3600);
    case 'averageSpeed': {
      // Same distance (say 1000 km) at each speed: total distance ÷ total time.
      const time = sum(c.speeds.map((s) => 1000 / s));
      return (1000 * c.speeds.length) / time;
    }
    case 'expr': return evaluate(c.expr);
    case 'series': { const r = seriesNext(c); return r.fits ? r.next : null; }
    case 'walk': { const w = walk(c); return { distance: w.distance, from: w.from }; }
    case 'turns': return turnTo(c);
    default: throw new Error(`Unknown check kind ${c.kind}`);
  }
}

// The numbers from the check that the question itself must show.
export function givenNumbers(c) {
  switch (c.kind) {
    case 'percentOf': return [c.base, c.rate];
    case 'percentChange': return [c.from, c.to];
    case 'successive': return [c.base, ...c.changes.map(Math.abs)];
    case 'ratioShare': return [c.total, ...c.parts];
    case 'fourthProportional': return [c.a, c.b, c.c];
    case 'ratioAdd': return [...c.ratio, c.add, ...c.newRatio];
    case 'si': case 'ci': case 'ciMinusSi': return [c.p, c.r, c.t];
    case 'workTogether': return c.days;
    case 'workAlone': return [c.together, c.known];
    case 'workLeft': return [...c.days, c.together];
    case 'speedMs': return [c.distanceKm, c.hours];
    case 'trainPass': return [c.lengthM, c.extraM, c.speedKmh].filter((n) => n > 0);
    case 'averageSpeed': return c.speeds;
    case 'series': return c.terms;
    case 'walk': return c.legs.map((l) => l[1]);
    case 'turns': return c.turns.map(Math.abs);
    default: return [];
  }
}
