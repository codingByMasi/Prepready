// Words for the race rule ("5 km in 24 minutes") and the weight rule from the notice and its corrigendum.
import { showDate } from '../eligibility/dateMath.js';
export function raceText(r, t) {
  const dist = r.metres >= 1000 ? t('physKm', { n: r.metres / 1000 }) : t('physMetres', { n: r.metres });
  const whole = Math.floor(r.minutes);
  const secs = Math.round((r.minutes - whole) * 60);
  const time = secs ? t('physMinSec', { m: whole, s: secs }) : t('physMin', { m: whole });
  return t('physRace', { dist, time });
}

export const weightText = (data, t) => t('physWeight', {
  min: data.bmi.min, max: data.bmi.max, date: showDate(data.bmi.corrigendum.date), para: data.bmi.para, notice: data.paras.weight,
});
