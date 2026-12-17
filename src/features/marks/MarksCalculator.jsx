// The answer key marks calculator: a tab per exam, right / wrong / not attempted counts, raw marks, accuracy and an optional category check.
import { useEffect, useState } from 'react';
import { ExamTabs } from './ExamTabs.jsx';
import { MarksCompare } from './MarksCompare.jsx';
import { MarksNotes } from './MarksNotes.jsx';
import { marksFor } from './marksFor.js';

const catsOf = (exam, all) => all.filter((c) => exam.qualifying?.percent?.[c] !== undefined || exam.cutoff?.values?.[c] !== undefined);

function Count({ id, label, value, max, onChange }) {
  return (
    <div>
      <label className="field" htmlFor={id}>{label}</label>
      <input id={id} className="input" type="number" inputMode="numeric" min="0" max={max} step="1" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function MarksCalculator({ exams, categories, lang, t }) {
  const [examId, setExamId] = useState(exams[0].id);
  const [right, setRight] = useState('');
  const [wrong, setWrong] = useState('');
  const [blank, setBlank] = useState('');
  const [cat, setCat] = useState('');
  // An exam page links here as #exam-id, so that exam's tab starts open.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (exams.some((e) => e.id === id)) setExamId(id);
  }, [exams]);
  const exam = exams.find((e) => e.id === examId) || exams[0];
  const cats = catsOf(exam, categories);
  const r = marksFor(exam, right, wrong, blank);
  const typed = right !== '' || wrong !== '' || blank !== '';

  return (
    <form className="calc" onSubmit={(e) => e.preventDefault()}>
      <ExamTabs exams={exams} examId={exam.id} onPick={setExamId} label={t('marksExam')} />
      <div id="calc-panel" role="tabpanel" aria-labelledby={`tab-${exam.id}`}>
        <p className="small">{t('marksExamRule', { q: exam.questions, m: exam.marksPerQuestion, neg: exam.neg })}</p>
        <div className="field-row marks-counts">
          <Count id="calc-right" label={t('marksRight')} value={right} max={exam.questions} onChange={setRight} />
          <Count id="calc-wrong" label={t('marksWrong')} value={wrong} max={exam.questions} onChange={setWrong} />
          <Count id="calc-blank" label={t('marksBlank')} value={blank} max={exam.questions} onChange={setBlank} />
        </div>
        <p className="small">{t('marksBlankHint', { q: exam.questions })}</p>
        {cats.length > 0 && (
          <>
            <label className="field" htmlFor="calc-cat">{t('marksCategory')}</label>
            <select id="calc-cat" className="input" value={cats.includes(cat) ? cat : ''} onChange={(e) => setCat(e.target.value)}>
              <option value="">{t('marksCategoryNone')}</option>
              {cats.map((c) => <option key={c} value={c}>{t(`marksCat_${c}`)}</option>)}
            </select>
          </>
        )}
        <div className="calc-result" aria-live="polite">
          {r.error
            ? <p className="verdict-wrong" role="alert">{t(r.error, { q: exam.questions, sum: r.sum })}</p>
            : (
              <>
                <p className="result-score">{t('marksRaw')}: <strong>{r.total}</strong> / {r.max}</p>
                <p>{t('marksBreakdown', { plus: r.plus, minus: r.minus, left: r.left })}</p>
                <p>{r.accuracy === null ? t('marksAccuracyNone') : t('marksAccuracy', { acc: r.accuracy, n: r.attempted })}</p>
              </>
            )}
          {cats.includes(cat) && <MarksCompare exam={exam} cat={cat} total={r.error || !typed ? null : r.total} lang={lang} t={t} />}
        </div>
        <MarksNotes exam={exam} lang={lang} t={t} />
      </div>
    </form>
  );
}
