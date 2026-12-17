// Exam guide part: the syllabus by subject and the posts and pay, each from an official notice with its source.
export function ExamSyllabus({ exam, t }) {
  return (
    <>
      {exam.syllabus.length > 0 && (
        <section id="syllabus">
          <h2>{t('examSyllabusTitle', { exam: exam.name })}</h2>
          {exam.syllabus.map((s) => (
            <div key={s.name}>
              <h3>{s.name}</h3>
              <p>{s.topics.join(', ')}</p>
            </div>
          ))}
          {exam.syllabusSource && <p className="small">{t('examSourceLabel')}<a href={exam.syllabusSource.url} rel="noopener">{exam.syllabusSource.name}</a></p>}
        </section>
      )}
      {exam.pay.length > 0 && (
        <section id="posts-and-pay">
          <h2>{t('examPayTitle', { exam: exam.name })}</h2>
          <ul className="facts">
            {exam.pay.map((f) => (
              <li key={f.label}>
                <strong>{f.label}:</strong> {f.value}{' '}
                <span className="small">({t('examFactRef')}<a href={f.url} rel="noopener">{f.ref}</a>)</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
