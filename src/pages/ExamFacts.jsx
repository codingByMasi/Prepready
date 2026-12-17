// Exam guide part: eligibility and selection facts read in official notices, each with its paragraph, and what is not confirmed yet.
export function ExamFacts({ exam, t }) {
  if (!exam.facts.length && !exam.notConfirmed.length) return null;
  return (
    <>
      {exam.facts.length > 0 && (
        <>
          <h2>{t('examFactsTitle')}</h2>
          <ul className="facts">
            {exam.facts.map((f) => (
              <li key={f.label}>
                <strong>{f.label}:</strong> {f.value}{' '}
                <span className="small">({t('examFactRef')}<a href={f.url} rel="noopener">{f.ref}</a>)</span>
              </li>
            ))}
          </ul>
        </>
      )}
      {exam.notConfirmed.length > 0 && (
        <>
          <h2>{t('examPendingTitle')}</h2>
          <p>{t('examPendingNote')}</p>
          <ul>{exam.notConfirmed.map((n) => <li key={n}>{n}</li>)}</ul>
        </>
      )}
    </>
  );
}
