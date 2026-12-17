// For a chosen category: the notice's minimum qualifying marks and last cycle's official cut-off, next to the raw marks.
import { showDate } from '../../shared/lib/dates.js';
import { round2 } from '../../shared/lib/timeText.js';
import { qualifyingMarks } from './marksFor.js';

function Gap({ total, line, t }) {
  const gap = round2(Math.abs(total - line));
  const key = total > line ? 'marksAbove' : total < line ? 'marksBelow' : 'marksEqual';
  return <p>{t(key, { gap })} {t('marksRoughGuide')}</p>;
}

export function MarksCompare({ exam, cat, total, lang, t }) {
  const q = exam.qualifying;
  const c = exam.cutoff;
  const pct = q?.percent?.[cat];
  const value = c?.status === 'confirmed' ? c.values?.[cat] : undefined;
  const catName = t(`marksCat_${cat}`);
  return (
    <div className="marks-compare">
      {pct !== undefined && (
        <>
          <p>{t('marksQual', { cat: catName, pct, marks: qualifyingMarks(exam, pct), max: exam.questions * exam.marksPerQuestion, para: q.para })}</p>
          {total !== null && <Gap total={total} line={qualifyingMarks(exam, pct)} t={t} />}
        </>
      )}
      {value !== undefined && (
        <>
          <p>
            {t('marksCutoff', { cycle: c.cycle, cat: catName, value })} {t(`marksScope${c.scope}`, { date: showDate(c.date, lang), para: c.para })}{' '}
            <a href={c.url} rel="noopener">{t('marksCutoffLink')}</a>
          </p>
          {total !== null && <Gap total={total} line={value} t={t} />}
        </>
      )}
      {c?.status === 'confirmed' && value === undefined && <p>{t('marksCutoffNoCat', { cat: catName })}</p>}
    </div>
  );
}
