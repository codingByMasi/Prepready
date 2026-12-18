// A small calculator that walks through the RRB normalisation method on made-up shift marks. It shows the method; it predicts nothing.
import { useState } from 'react';
import { normalise, readMarks } from './rrbMethod.js';

export const exampleShifts = ['38 45 52 52 60 66 71 74', '44 50 57 63 63 70 75 81 86'];

function Steps({ r, t }) {
  const shift = (i) => t('normShiftName', { n: i + 1 });
  return (
    <ol className="norm-steps">
      <li>{t('normStepMeans', { list: r.means.map((m, i) => `${shift(i)} ${m}`).join(', '), avg: r.avgCount })}</li>
      <li>{t('normStepBase', { shift: shift(r.base) })}</li>
      <li>{t('normStepPct', { x: r.x })}</li>
      <li>
        {r.rule === 'same' && t('normStepSame', { x: r.x, n: r.n })}
        {r.rule === 'a' && t('normStepA', { x: r.x, x1: r.x1, y1: r.y1, x2: r.x2, y2: r.y2, n: r.n })}
        {r.rule === 'b' && t('normStepB', { x: r.x, x1: r.x1, y1: r.y1, x2: r.x2, y2: r.y2, n: r.n })}
      </li>
    </ol>
  );
}

export function NormaliseCalculator({ t }) {
  const [texts, setTexts] = useState(exampleShifts);
  const [mine, setMine] = useState('0');
  const [marks, setMarks] = useState('52');
  const shifts = texts.map(readMarks);
  const mineNum = marks.trim() === '' ? NaN : Number(marks);
  let r;
  if (shifts.some((s) => !s)) r = { error: 'normErrNumbers' };
  else if (!Number.isFinite(mineNum)) r = { error: 'normErrMarks' };
  else r = normalise(shifts, Number(mine), mineNum);

  return (
    <form className="calc" onSubmit={(e) => e.preventDefault()}>
      <p className="notice-box">{t('normExampleBadge')}</p>
      {texts.map((text, i) => (
        <div key={i}>
          <label className="field" htmlFor={`norm-shift-${i}`}>{t('normShiftLabel', { n: i + 1 })}</label>
          <textarea id={`norm-shift-${i}`} className="input" rows="2" value={text} onChange={(e) => setTexts(texts.map((x, j) => (j === i ? e.target.value : x)))} />
        </div>
      ))}
      <p className="small">{t('normShiftHelp')}</p>
      <div className="field-row">
        <div>
          <label className="field" htmlFor="norm-mine">{t('normMine')}</label>
          <select id="norm-mine" className="input" value={mine} onChange={(e) => setMine(e.target.value)}>
            {texts.map((x, i) => <option key={i} value={String(i)}>{t('normShiftName', { n: i + 1 })}</option>)}
          </select>
        </div>
        <div>
          <label className="field" htmlFor="norm-marks">{t('normMarks')}</label>
          <input id="norm-marks" className="input" type="number" inputMode="decimal" step="any" value={marks} onChange={(e) => setMarks(e.target.value)} />
        </div>
      </div>
      <div className="calc-result" aria-live="polite">
        {r.error
          ? <p className="verdict-wrong" role="alert">{t(r.error)}</p>
          : (
            <>
              <p className="result-score">{t('normResult', { n: r.n })}</p>
              <Steps r={r} t={t} />
              <p className="small">{t('normNotPrediction')}</p>
            </>
          )}
      </div>
    </form>
  );
}
