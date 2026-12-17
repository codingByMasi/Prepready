// The marks calculator form: pick the exam, type right and wrong answers, see raw marks at once.
import { useEffect, useState } from 'react';
import { marksFor } from './marksFor.js';

export function MarksCalculator({ exams, t }) {
  const [examId, setExamId] = useState(exams[0].id);
  const [right, setRight] = useState('');
  const [wrong, setWrong] = useState('');
  // An exam page links here as #exam-id, so that exam starts selected.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (exams.some((e) => e.id === id)) setExamId(id);
  }, [exams]);
  const exam = exams.find((e) => e.id === examId) || exams[0];
  const r = marksFor(exam, right, wrong);

  return (
    <form className="calc" onSubmit={(e) => e.preventDefault()}>
      <label className="field" htmlFor="calc-exam">{t('marksExam')}</label>
      <select id="calc-exam" className="input" value={exam.id} onChange={(e) => setExamId(e.target.value)}>
        {exams.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
      </select>
      <p className="small">{t('marksExamRule', { q: exam.questions, m: exam.marksPerQuestion, neg: exam.neg })}</p>
      <div className="field-row">
        <div>
          <label className="field" htmlFor="calc-right">{t('marksRight')}</label>
          <input id="calc-right" className="input" type="number" inputMode="numeric" min="0" max={exam.questions} step="1" value={right} onChange={(e) => setRight(e.target.value)} />
        </div>
        <div>
          <label className="field" htmlFor="calc-wrong">{t('marksWrong')}</label>
          <input id="calc-wrong" className="input" type="number" inputMode="numeric" min="0" max={exam.questions} step="1" value={wrong} onChange={(e) => setWrong(e.target.value)} />
        </div>
      </div>
      <div className="calc-result" aria-live="polite">
        {r.error
          ? <p className="verdict-wrong" role="alert">{t(r.error, { q: exam.questions })}</p>
          : (
            <>
              <p className="result-score"><strong>{r.total}</strong> / {r.max}</p>
              <p>{t('marksBreakdown', { plus: r.plus, minus: r.minus, left: r.left })}</p>
            </>
          )}
      </div>
    </form>
  );
}
