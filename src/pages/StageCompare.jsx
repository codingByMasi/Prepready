// Stage guide part: the first stage beside this one (questions by section, time, time per question, marking), then what each stage's marks do; both from one official notice.
export function StageCompare({ data, t }) {
  const c = data.compare;
  const s = data.stage;
  const secs = (i) => t('stgSecs', { n: Math.round((c.minutes[i] * 60) / c.total[i]) });
  const row = (label, a, b) => <tr key={label}><th scope="row">{label}</th><td>{a}</td><td>{b}</td></tr>;
  return (
    <section id="cbt-1-vs-cbt-2" aria-labelledby="compare-title">
      <h2 id="compare-title">{t('stgCompareTitle', { short: s.short, first: c.first })}</h2>
      <div className="table-wrap">
        <table className="pattern-table">
          <thead><tr><td /><th scope="col">{c.first}</th><th scope="col">{s.short}</th></tr></thead>
          <tbody>
            {c.rows.map((r) => row(r.name, r.n[0], r.n[1]))}
            {row(t('examTotal'), c.total[0], c.total[1])}
            {row(t('stgCompareTime'), t('examMinutes', { min: c.minutes[0] }), t('examMinutes', { min: c.minutes[1] }))}
            {row(t('stgCompareSecs'), secs(0), secs(1))}
            {row(t('examNegative'), c.neg[0], c.neg[1])}
          </tbody>
        </table>
      </div>
      {/* What the marks do is a sentence, too long for a number column on a phone, so it is a list under the table. */}
      <h3>{t('stgCompareRole')}</h3>
      <ul className="facts">
        <li><strong>{c.first}:</strong> {t('stgRoleFirst')}</li>
        <li><strong>{s.short}:</strong> {t('stgRoleSecond')}</li>
      </ul>
      <p className="small">{t('stgCompareNote', { first: c.first, short: s.short, ref1: c.ref1, ref2: c.ref2 })}</p>
    </section>
  );
}
