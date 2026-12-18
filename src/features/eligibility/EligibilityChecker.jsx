// The eligibility checker form: exam, date of birth, category, ex-serviceman, PwBD and qualification.
import { useEffect, useState } from 'react';
import { categories, qualifications } from '../../content/eligibility.js';
import { checkEligibility } from './checkEligibility.js';
import { makeDate } from './dateMath.js';
import { EligibilityResult } from './EligibilityResult.jsx';

const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
const num = (v) => (v === '' ? 0 : Math.max(0, Math.floor(Number(v)) || 0));

export function EligibilityChecker({ cycles, t }) {
  const [cycleId, setCycleId] = useState(cycles[0].id);
  const [dob, setDob] = useState({ d: '', m: '', y: '' });
  const [form, setForm] = useState({ category: 'UR', esm: false, years: '', months: '', pwbd: false, qual: '10th' });
  // An exam page links here as #exam-id, so that exam starts selected.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const hit = cycles.find((c) => c.exam === id || c.id === id);
    if (hit) setCycleId(hit.id);
  }, [cycles]);

  const rule = cycles.find((c) => c.id === cycleId) || cycles[0];
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const setD = (key) => (e) => setDob({ ...dob, [key]: e.target.value });
  const date = makeDate(dob.d, dob.m, dob.y);
  const filled = dob.d !== '' && dob.m !== '' && String(dob.y).length === 4;
  const pwbdBlocked = rule.status === 'confirmed' && rule.pwbd?.allowed === false;
  const result = date && checkEligibility(rule, {
    dob: date, category: form.category, esm: form.esm, pwbd: form.pwbd, qual: form.qual,
    serviceMonths: num(form.years) * 12 + num(form.months),
  });

  return (
    <form className="calc" onSubmit={(e) => e.preventDefault()}>
      <label className="field" htmlFor="elig-exam">{t('eligExam')}</label>
      <select id="elig-exam" className="input" value={rule.id} onChange={(e) => setCycleId(e.target.value)}>
        {cycles.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>

      <fieldset className="elig-group">
        <legend className="field">{t('eligDob')}</legend>
        <div className="field-row field-row-3">
          <div><label className="small" htmlFor="elig-d">{t('eligDay')}</label>
            <input id="elig-d" className="input" type="number" inputMode="numeric" min="1" max="31" value={dob.d} onChange={setD('d')} /></div>
          <div><label className="small" htmlFor="elig-m">{t('eligMonth')}</label>
            <select id="elig-m" className="input" value={dob.m} onChange={setD('m')}>
              <option value="">-</option>
              {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
            </select></div>
          <div><label className="small" htmlFor="elig-y">{t('eligYear')}</label>
            <input id="elig-y" className="input" type="number" inputMode="numeric" min="1950" max="2015" value={dob.y} onChange={setD('y')} /></div>
        </div>
      </fieldset>

      <label className="field" htmlFor="elig-cat">{t('eligCategory')}</label>
      <select id="elig-cat" className="input" value={form.category} onChange={set('category')}>
        {categories.map((c) => <option key={c} value={c}>{t(`eligCat_${c}`)}</option>)}
      </select>

      <label className="field" htmlFor="elig-qual">{t('eligQual')}</label>
      <select id="elig-qual" className="input" value={form.qual} onChange={set('qual')}>
        {qualifications.map((q) => <option key={q} value={q}>{t(`eligQual_${q}`)}</option>)}
      </select>

      <label className="check-row"><input type="checkbox" checked={form.pwbd} onChange={set('pwbd')} /> {t('eligPwbd')}</label>
      {pwbdBlocked && form.pwbd && <p className="small">{t('eligPwbdNo')}</p>}
      <label className="check-row"><input type="checkbox" checked={form.esm} onChange={set('esm')} /> {t('eligEsm')}</label>
      {form.esm && (
        <fieldset className="elig-group">
          <legend className="field">{t('eligService')}</legend>
          <div className="field-row">
            <div><label className="small" htmlFor="elig-sy">{t('eligServiceYears')}</label>
              <input id="elig-sy" className="input" type="number" inputMode="numeric" min="0" max="40" value={form.years} onChange={set('years')} /></div>
            <div><label className="small" htmlFor="elig-sm">{t('eligServiceMonths')}</label>
              <input id="elig-sm" className="input" type="number" inputMode="numeric" min="0" max="11" value={form.months} onChange={set('months')} /></div>
          </div>
        </fieldset>
      )}

      {result
        ? <EligibilityResult rule={rule} result={result} t={t} />
        : <div className="calc-result" aria-live="polite"><p role={filled ? 'alert' : undefined}>{t(filled ? 'eligBadDob' : 'eligEnterDob')}</p></div>}
    </form>
  );
}
