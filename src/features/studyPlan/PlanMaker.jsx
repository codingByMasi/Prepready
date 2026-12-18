// The study plan maker: pick days left and hours a day, see the day-by-day plan, print it. The choice is kept in this browser only.
// The build writes the default plan into the HTML; the saved choice (if any) is read after the page wakes, so the first render matches.
import { useEffect, useState } from 'react';
import { buildPlan, cleanChoice } from './buildPlan.js';
import { readPlanChoice, savePlanChoice } from './planStore.js';
import { PlanTable } from './PlanTable.jsx';

function Choice({ name, legend, options, value, label, onPick }) {
  return (
    <fieldset className="plan-choice">
      <legend>{legend}</legend>
      {options.map((n) => (
        <label key={n} className="choice">
          <input type="radio" name={name} value={n} checked={value === n} onChange={() => onPick(n)} />
          <span>{label(n)}</span>
        </label>
      ))}
    </fieldset>
  );
}

// data: the page's { exam, options, plan } from src/app/studyPlanData.js.
export function PlanMaker({ data, t }) {
  const { exam, options, plan: input } = data;
  const [choice, setChoice] = useState(() => cleanChoice(options.start));
  useEffect(() => {
    const saved = readPlanChoice(exam.id);
    if (saved) setChoice(saved);
  }, [exam.id]);
  const pick = (part) => (n) => {
    const next = cleanChoice({ ...choice, [part]: n });
    setChoice(next);
    savePlanChoice(exam.id, next);
  };
  const plan = buildPlan(input, choice);
  return (
    <section id="plan" aria-labelledby="plan-title">
      <h2 id="plan-title">{t('spMakerTitle')}</h2>
      <div className="plan-controls">
        <Choice name="plan-days" legend={t('spDaysLegend')} options={options.days} value={choice.days} label={(n) => t('spDaysOption', { n })} onPick={pick('days')} />
        <Choice name="plan-hours" legend={t('spHoursLegend')} options={options.hours} value={choice.hours} label={(n) => t('spHoursOption', { n })} onPick={pick('hours')} />
        <p className="small">{t('spSavedNote')}</p>
        <div className="button-row">
          <button type="button" className="button" onClick={() => window.print()}>{t('spPrint')}</button>
        </div>
      </div>
      <h3 id="plan-heading">{t('spPlanTitle', { days: plan.days, hours: plan.hours })}</h3>
      <div className="table-wrap plan-split">
        <table className="pattern-table">
          <caption className="small">{t('spSplitTitle')}</caption>
          <thead><tr><th scope="col">{t('examSection')}</th><th scope="col">{t('examQuestions')}</th><th scope="col">{t('spMinutes')}</th></tr></thead>
          <tbody>{plan.split.map((s) => <tr key={s.name}><td>{s.name}</td><td>{s.questions}</td><td>{s.minutes}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="small">{t('spCoverage', { a: plan.covered, total: plan.total, exam: exam.name })}</p>
      <PlanTable plan={plan} sections={input.sections} exam={exam.name} t={t} />
    </section>
  );
}
