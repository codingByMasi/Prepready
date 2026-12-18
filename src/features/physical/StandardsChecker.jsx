// Physical standards checker for police, RPF, CAPF and Agniveer exams: pick the exam, gender and group, type your measurements.
import { useEffect, useState } from 'react';
import { checkStandards, measuresOf } from './checkStandards.js';

const genders = ['male', 'female'];
const resultKey = { yes: 'stdYes', no: 'stdNo', incomplete: 'physEnter' };
const resultClass = { yes: 'verdict-right', no: 'verdict-wrong', incomplete: '' };

function Measure({ k, value, onChange, t }) {
  return (
    <div>
      <label className="field" htmlFor={`std-${k}`}>{t(`std_${k}`)}</label>
      <input id={`std-${k}`} className="input" type="number" inputMode="decimal" step="0.1" min="0" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function StandardsChecker({ entries, t }) {
  const [id, setId] = useState(entries[0].id);
  const [gender, setGender] = useState('male');
  const [groupId, setGroupId] = useState('');
  const [m, setM] = useState({});
  // An exam guide links here as #exam-id.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const hit = entries.find((e) => e.id === hash || e.exams.some((x) => x.id === hash));
    if (hit) setId(hit.id);
  }, [entries]);
  const entry = entries.find((e) => e.id === id) || entries[0];
  const gens = genders.filter((g) => entry.groups.some((x) => x[g]) || entry.tests[g]);
  const gen = gens.includes(gender) ? gender : gens[0];
  const groups = entry.groups.filter((g) => g[gen]);
  const group = groups.find((g) => g.id === groupId) || groups[0];
  const limits = group?.[gen];
  const r = limits && checkStandards(limits, m);

  return (
    <form className="calc" onSubmit={(e) => e.preventDefault()}>
      <label className="field" htmlFor="std-exam">{t('stdExam')}</label>
      <select id="std-exam" className="input" value={entry.id} onChange={(e) => { setId(e.target.value); setGroupId(''); }}>
        {entries.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
      </select>
      <label className="field" htmlFor="std-gender">{t('physGender')}</label>
      <select id="std-gender" className="input" value={gen} onChange={(e) => setGender(e.target.value)}>
        {gens.map((g) => <option key={g} value={g}>{t(`physGender_${g}`)}</option>)}
      </select>
      {groups.length > 1 && (
        <>
          <label className="field" htmlFor="std-group">{t('physGroup')}</label>
          <select id="std-group" className="input" value={group.id} onChange={(e) => setGroupId(e.target.value)}>
            {groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
          <p className="small">{t('physGroupHelp')}</p>
        </>
      )}
      {limits && (
        <fieldset className="elig-group">
          <legend className="field">{t('physMeasures')}</legend>
          <div className="field-row">
            {measuresOf(limits).map((k) => <Measure key={k} k={k} value={m[k] ?? ''} onChange={(v) => setM({ ...m, [k]: v })} t={t} />)}
          </div>
        </fieldset>
      )}
      <div className="calc-result" aria-live="polite">
        {!limits && <p>{t('stdNoMeasures')}</p>}
        {r && <p className={resultClass[r.state]}><strong>{t(resultKey[r.state])}</strong></p>}
        {r && r.bad.map((k) => <p key={k} role="alert">{t(`stdBad_${k}`)}</p>)}
        {r && r.rows.length > 0 && (
          <ul className="elig-facts">
            {r.rows.map((x) => <li key={x.key}>{t(x.ok ? 'physMeets' : 'physShort')} {t(`stdRow_${x.key}`, { value: x.value, limit: x.limit })}</li>)}
          </ul>
        )}
        {entry.tests[gen] && <p>{entry.tests[gen]}</p>}
        <p className="small">{t('stdSource')} <a href={entry.source.url} rel="noopener">{entry.source.ref}</a></p>
      </div>
    </form>
  );
}
