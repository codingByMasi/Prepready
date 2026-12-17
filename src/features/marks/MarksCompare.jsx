// Next to the raw marks: the notice's pass marks for the chosen category and the last official cut-offs, or a plain line when there are none.
import { showDate } from '../../shared/lib/dates.js';
import { round2 } from '../../shared/lib/timeText.js';
import { percentOf } from './sectionMarks.js';

function Gap({ total, line, rough, t }) {
  const gap = round2(Math.abs(total - line));
  const key = total > line ? 'marksAbove' : total < line ? 'marksBelow' : 'marksEqual';
  return <p>{t(key, { gap })}{rough && <> {t('marksRoughGuide')}</>}</p>;
}

function Pass({ exam, cat, total, max, t }) {
  const p = exam.pass;
  const pct = p?.percent[cat] ?? p?.percent.ALL;
  if (pct === undefined) return null;
  const marks = percentOf(max, pct);
  const who = p.percent.ALL !== undefined ? t('marksEveryone') : t(`marksCat_${cat}`);
  return (
    <>
      <p>{t('marksPass', { cat: who, pct, marks, max })} <a href={p.url} rel="noopener">{p.ref}</a></p>
      {total !== null && <Gap total={total} line={marks} rough={exam.normalized} t={t} />}
    </>
  );
}

function Table({ c, cat, total, lang, t }) {
  const rows = c.rows.map((r) => ({ label: r.label, value: r.values[cat] ?? r.values.ALL })).filter((r) => r.value !== undefined);
  return (
    <div className="marks-cutoff">
      <p><strong>{c.cycle}</strong>: {c.stage}</p>
      {rows.length === 0 && <p>{t('marksCutoffNoCat2', { cat: t(`marksCat_${cat}`) })}</p>}
      {rows.map((r) => (
        <div key={r.label}>
          <p>{t('marksCutoffRow', { label: r.label, value: r.value, max: c.max })}</p>
          {total !== null && <Gap total={total} line={r.value} rough={c.marks !== 'raw'} t={t} />}
        </div>
      ))}
      <p className="small">{c.scope} {t(`marksKind_${c.marks}`)}</p>
      <p className="small">
        <a href={c.source.url} rel="noopener">{c.source.name}</a>
        {c.source.date && <> ({showDate(c.source.date, lang)})</>}
        {c.source.para && <>, {t('marksPara', { para: c.source.para })}</>}
      </p>
    </div>
  );
}

export function MarksCompare({ exam, cat, total, max, lang, t }) {
  const tables = (exam.cutoffs || []).filter((c) => cat || c.columns.includes('ALL'));
  return (
    <div className="marks-compare">
      <Pass exam={exam} cat={cat} total={total} max={max} t={t} />
      {tables.map((c) => <Table key={c.id} c={c} cat={cat} total={total} lang={lang} t={t} />)}
      {!exam.cutoffs && (
        <p className="small">{t('marksNoCutoff', { exam: exam.name })} <a href={exam.official.url} rel="noopener">{exam.official.name}</a></p>
      )}
    </div>
  );
}
