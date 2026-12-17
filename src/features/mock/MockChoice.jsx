// The English or Hindi pick for a mock section that the candidate answers in one language.
export function MockChoice({ section, value, onChange, t }) {
  return (
    <fieldset className="mock-choice">
      <legend>{t('mockChoose', { name: section.name })}</legend>
      {section.choices.map((c) => (
        <label key={c.key} className="choice">
          <input type="radio" name="mock-choice" value={c.key} checked={value === c.key} onChange={() => onChange(c.key)} />
          <span>{c.name}</span>
        </label>
      ))}
    </fieldset>
  );
}
