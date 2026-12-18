// Words for the PET standards ("35 kg for 100 m in 2 min", "4 min 15 s") in the page language, used by the pages and their FAQ.
import { splitTime } from './runTime.js';

export function timeText(seconds, t) {
  const { m, s } = splitTime(seconds);
  return s ? t('petMinSec', { m, s }) : t('petMin', { m });
}

export const carryText = (c, t) => t('petCarry', { kg: c.kg, metres: c.metres, time: timeText(c.seconds, t) });
export const runText = (r, t) => t('petRun', { metres: r.metres, time: timeText(r.seconds, t) });
