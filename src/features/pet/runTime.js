// Reads a 1000 m run time typed as minutes and seconds, and checks it against the official limit. A time equal to the limit passes.

// Times outside these bounds are almost surely typing mistakes: no one runs 1000 m in under 2 minutes, and a PET run never lasts an hour.
export const FASTEST = 120;
export const SLOWEST = 60 * 60;

const whole = /^\d+$/;

// { seconds } or { error }: 'blank', 'notNumber', 'negative', 'notWhole', 'secRange', 'zero', 'tooFast', 'tooSlow'.
// Seconds left empty count as 0 (a time of "5" minutes); minutes may not be empty.
export function readTime(minutes, seconds) {
  const m = String(minutes ?? '').trim();
  const s = String(seconds ?? '').trim();
  if (m === '' && s === '') return { error: 'blank' };
  if (m === '') return { error: 'blank' };
  for (const v of [m, s]) {
    if (v === '') continue;
    if (/^-/.test(v) && Number.isFinite(Number(v))) return { error: 'negative' };
    if (!Number.isFinite(Number(v))) return { error: 'notNumber' };
    if (!whole.test(v)) return { error: 'notWhole' };
  }
  const min = Number(m);
  const sec = s === '' ? 0 : Number(s);
  if (sec >= 60) return { error: 'secRange' };
  const total = min * 60 + sec;
  if (total === 0) return { error: 'zero' };
  if (total < FASTEST) return { error: 'tooFast' };
  if (total >= SLOWEST) return { error: 'tooSlow' };
  return { seconds: total };
}

// { pass, diff }: diff is how many seconds under (pass) or over (fail) the limit; 0 when exactly on it.
export function checkRun(limit, seconds) {
  return { pass: seconds <= limit, diff: Math.abs(limit - seconds) };
}

// { m, s } of a number of seconds, for showing "4 min 15 s" or "4:15".
export const splitTime = (seconds) => ({ m: Math.floor(seconds / 60), s: seconds % 60 });
export const clock = (seconds) => {
  const { m, s } = splitTime(seconds);
  return `${m}:${String(s).padStart(2, '0')}`;
};
