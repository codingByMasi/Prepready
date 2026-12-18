// The answer key marks calculator: pick an exam, type right and wrong answers per section, see raw marks, pass marks and official cut-offs.
import { useEffect, useState } from 'react';
import { ExamPicker } from './ExamPicker.jsx';
import { MarksCompare } from './MarksCompare.jsx';
import { MarksNotes } from './MarksNotes.jsx';
import { MarksResult } from './MarksResult.jsx';
import { SectionInputs } from './SectionInputs.jsx';
import { scorePaper } from './sectionMarks.js';

// The categories this exam can be compared in: those with a pass mark or a cut-off column.
const catsOf = (exam, all) => all.filter((c) => exam.pass?.percent[c] !== undefined || (exam.cutoffs || []).some((x) => x.columns.includes(c)));

export function MarksCalculator({ exams, groups, categories, lang, t }) {
  const [examId, setExamId] = useState(exams[0].id);
  const [inputs, setInputs] = useState({});
  const [cat, setCat] = useState('');
  // An exam page links here as #exam-id, so that exam starts picked.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (exams.some((e) => e.id === id)) setExamId(id);
  }, [exams]);
  const exam = exams.find((e) => e.id === examId) || exams[0];
  const pick = (id) => { setExamId(id); setInputs({}); };
  const cats = catsOf(exam, categories);
  const r = scorePaper(exam, inputs);
  const typed = Object.values(inputs).some((v) => (v.right ?? '') !== '' || (v.wrong ?? '') !== '');

  return (
    <form className="calc" onSubmit={(e) => e.preventDefault()}>
      <ExamPicker id="calc-exam" exams={exams} groups={groups} value={exam.id} onPick={pick} label={t('marksExam')} />
      <div id="calc-panel">
        <p className="small">{t('marksExamRule2', { q: exam.sections.reduce((n, s) => n + s.questions, 0), neg: exam.neg })}</p>
        <SectionInputs key={exam.id} exam={exam} inputs={inputs} onChange={setInputs} t={t} />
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
          {typed ? <MarksResult exam={exam} r={r} t={t} /> : <p>{t('marksEnterCounts')}</p>}
          <MarksCompare exam={exam} cat={cats.includes(cat) ? cat : ''} total={r.error || !typed ? null : r.total} max={exam.sections.filter((s) => s.counted).reduce((n, s) => n + s.max, 0)} lang={lang} t={t} />
        </div>
        <MarksNotes exam={exam} lang={lang} t={t} />
      </div>
    </form>
  );
}
