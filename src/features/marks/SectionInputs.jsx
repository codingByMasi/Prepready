// One small group of boxes per section: right answers and wrong answers, with the section's questions and marks as a hint.
import { round2 } from '../../shared/lib/timeText.js';

function Box({ id, label, value, max, onChange }) {
  return (
    <div>
      <label className="field" htmlFor={id}>{label}</label>
      <input id={id} className="input" type="number" inputMode="numeric" min="0" max={max} step="1" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function SectionInputs({ exam, inputs, onChange, t }) {
  const set = (key, field) => (v) => onChange({ ...inputs, [key]: { ...inputs[key], [field]: v } });
  return exam.sections.map((s) => (
    <fieldset key={s.key} className="marks-section">
      <legend>{s.name}</legend>
      <p className="small">
        {t('marksSecHint', { q: s.questions, max: round2(s.max), cut: round2(s.cut) })}
        {!s.counted && <> {t('marksSecNotCounted')}</>}
      </p>
      <div className="field-row marks-counts">
        <Box id={`calc-r-${s.key}`} label={t('marksRight')} value={inputs[s.key]?.right ?? ''} max={s.questions} onChange={set(s.key, 'right')} />
        <Box id={`calc-w-${s.key}`} label={t('marksWrong')} value={inputs[s.key]?.wrong ?? ''} max={s.questions} onChange={set(s.key, 'wrong')} />
      </div>
    </fieldset>
  ));
}
