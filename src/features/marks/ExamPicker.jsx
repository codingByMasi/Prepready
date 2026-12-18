// The exam drop-down of the marks calculator, with exams grouped as on the home page.
export function ExamPicker({ id, exams, groups, value, onPick, label }) {
  return (
    <>
      <label className="field" htmlFor={id}>{label}</label>
      <select id={id} className="input" value={value} onChange={(e) => onPick(e.target.value)}>
        {groups.map((g) => (
          <optgroup key={g.id} label={g.name}>
            {exams.filter((e) => e.group === g.id).map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
          </optgroup>
        ))}
      </select>
    </>
  );
}
