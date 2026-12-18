// The 1000 m run time checker: men's or women's standard, minutes and seconds, then pass or not with the seconds to spare or to cut. Saves the fastest time.
import { useEffect, useState } from 'react';
import { checkRun, readTime } from './runTime.js';
import { petGenders, readBest, saveRun } from './petStore.js';
import { timeText } from './petText.js';

const stdKey = { male: 'stdMen', female: 'stdWomen' };
const unit = (n, t) => t(n === 1 ? 'petSecOne' : 'petSecMany');

function Verdict({ r, limit, t }) {
  if (r.error) return <p role="alert" className="verdict-wrong">{t(`petErr_${r.error}`)}</p>;
  const vars = { time: timeText(r.seconds, t), limit: timeText(limit, t), n: r.diff, unit: unit(r.diff, t) };
  let line = 'petFailLine';
  if (r.pass) line = r.diff === 0 ? 'petPassEqual' : 'petPassLine';
  return (
    <>
      <p className={r.pass ? 'verdict-right pet-verdict' : 'verdict-wrong pet-verdict'}><strong>{t(r.pass ? 'petPass' : 'petFail')}</strong></p>
      <p>{t(line, vars)}</p>
      {r.isNew && <p className="small">{t('petBestNew')}</p>}
    </>
  );
}

export function RunChecker({ exam, limits, t }) {
  const [gender, setGender] = useState('male');
  const [min, setMin] = useState('');
  const [sec, setSec] = useState('');
  const [result, setResult] = useState(null);
  // Read after the page wakes up, so the HTML from the build and the first browser draw match.
  const [best, setBest] = useState({});
  useEffect(() => { setBest(readBest(exam)); }, [exam]);

  const change = (set) => (e) => { set(e.target.value); setResult(null); };
  const submit = (e) => {
    e.preventDefault();
    const read = readTime(min, sec);
    if (read.error) { setResult(read); return; }
    const saved = saveRun(exam, gender, read.seconds);
    setBest(readBest(exam));
    setResult({ seconds: read.seconds, ...checkRun(limits[gender], read.seconds), isNew: saved.isNew });
  };
  const mine = best[gender];

  return (
    <form className="calc pet-form" onSubmit={submit} noValidate>
      <fieldset className="pet-choice">
        <legend>{t('petFormStd')}</legend>
        {petGenders.map((g) => (
          <label key={g} className="choice">
            <input type="radio" name="pet-gender" value={g} checked={gender === g} onChange={change(setGender)} />
            {t('petStdOption', { std: t(stdKey[g]), time: timeText(limits[g], t) })}
          </label>
        ))}
      </fieldset>
      <fieldset className="pet-time">
        <legend className="field">{t('petTimeLegend')}</legend>
        <div className="field-row">
          <div>
            <label className="small" htmlFor="pet-min">{t('petMinutes')}</label>
            <input id="pet-min" className="input" type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" maxLength={4} value={min} onChange={change(setMin)} />
          </div>
          <div>
            <label className="small" htmlFor="pet-sec">{t('petSeconds')}</label>
            <input id="pet-sec" className="input" type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" maxLength={4} value={sec} onChange={change(setSec)} />
          </div>
        </div>
        <p className="small">{t('petRoundNote')}</p>
      </fieldset>
      <button type="submit" className="button button-primary pet-submit">{t('petCheckBtn')}</button>
      <div className="calc-result elig-result" aria-live="polite">
        {result && <Verdict r={result} limit={limits[gender]} t={t} />}
        {mine && (
          <p className="pet-best">
            {t('petBest', { std: t(stdKey[gender]), time: timeText(mine.best, t) })}{' '}
            <span className={mine.best <= limits[gender] ? 'verdict-right' : 'verdict-wrong'}>{t(mine.best <= limits[gender] ? 'petInside' : 'petOver')}</span>
          </p>
        )}
      </div>
      <p className="small">{t('petBestNote')}</p>
    </form>
  );
}
