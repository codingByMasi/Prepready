// The result of the marks calculator: the raw total, accuracy and a small table of marks in each section.
export function MarksResult({ exam, r, t }) {
  if (r.error) {
    const bad = exam.sections.map((s, i) => `${s.name}: ${t(r.rows[i].error || '', { q: s.questions })}`).filter((x, i) => r.rows[i].error);
    return <p className="verdict-wrong" role="alert">{bad.join(' ')}</p>;
  }
  return (
    <>
      <p className="result-score">{t('marksRaw')}: <strong>{r.total}</strong> / {r.max}</p>
      <p>{t('marksBreakdownAll', { plus: r.plus, minus: r.minus, left: r.left })}</p>
      <p>{r.accuracy === null ? t('marksAccuracyNone') : t('marksAccuracy', { acc: r.accuracy, n: r.right + r.wrong })}</p>
      {exam.sections.length > 1 && (
        <div className="table-wrap">
          <table className="pattern-table">
            <caption className="small">{t('marksSecTable')}</caption>
            <thead><tr><th scope="col">{t('marksSection')}</th><th scope="col">{t('marksRight')}</th><th scope="col">{t('marksWrong')}</th><th scope="col">{t('marksSecMarks')}</th></tr></thead>
            <tbody>
              {exam.sections.map((s, i) => (
                <tr key={s.key}>
                  <th scope="row">{s.name}{!s.counted && ` (${t('marksNotCountedShort')})`}</th>
                  <td>{r.rows[i].right}</td><td>{r.rows[i].wrong}</td><td>{r.rows[i].total} / {r.rows[i].max}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
