// The SSC GD physical standards form: gender, group, region, ex-serviceman, height, chest and weight.
import { useState } from 'react';
import { genders, raceRegions } from '../../content/physical.js';
import { checkBmi, checkPhysical } from './checkPhysical.js';
import { PhysicalResult } from './PhysicalResult.jsx';

function CmInput({ id, label, value, onChange }) {
  return (
    <div>
      <label className="small" htmlFor={id}>{label}</label>
      <input id={id} className="input" type="number" inputMode="decimal" step="0.1" min="0" value={value} onChange={onChange} />
    </div>
  );
}

export function PhysicalChecker({ data, t }) {
  const [form, setForm] = useState({ gender: 'male', group: data.groups[0].id, region: 'other', esm: false, height: '', chestU: '', chestE: '', weight: '' });
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const group = data.groups.find((g) => g.id === form.group) || data.groups[0];
  const result = checkPhysical(group, form);
  const bmi = checkBmi(data.bmi, form);

  return (
    <form className="calc" onSubmit={(e) => e.preventDefault()}>
      <label className="field" htmlFor="phys-gender">{t('physGender')}</label>
      <select id="phys-gender" className="input" value={form.gender} onChange={set('gender')}>
        {genders.map((g) => <option key={g} value={g}>{t(`physGender_${g}`)}</option>)}
      </select>

      <label className="field" htmlFor="phys-group">{t('physGroup')}</label>
      <select id="phys-group" className="input" value={group.id} onChange={set('group')}>
        {data.groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
      </select>
      <p className="small">{t('physGroupHelp')}</p>

      <label className="field" htmlFor="phys-region">{t('physRegion')}</label>
      <select id="phys-region" className="input" value={form.region} onChange={set('region')}>
        {raceRegions.map((r) => <option key={r} value={r}>{t(`physRegion_${r}`)}</option>)}
      </select>

      <label className="check-row"><input type="checkbox" checked={form.esm} onChange={set('esm')} /> {t('physEsm')}</label>

      <fieldset className="elig-group">
        <legend className="field">{t('physMeasures')}</legend>
        <div className={form.gender === 'male' ? 'phys-measures phys-measures-male' : 'phys-measures'}>
          <CmInput id="phys-height" label={t('physHeight')} value={form.height} onChange={set('height')} />
          {form.gender === 'male' && <CmInput id="phys-chest-u" label={t('physChestU')} value={form.chestU} onChange={set('chestU')} />}
          {form.gender === 'male' && <CmInput id="phys-chest-e" label={t('physChestE')} value={form.chestE} onChange={set('chestE')} />}
        </div>
        <CmInput id="phys-weight" label={t('physWeightKg')} value={form.weight} onChange={set('weight')} />
      </fieldset>

      <PhysicalResult data={data} group={group} form={form} result={result} bmi={bmi} t={t} />
    </form>
  );
}
