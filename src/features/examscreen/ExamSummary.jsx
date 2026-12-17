// Exam screen summary before submitting (or ending a section): each section's count of answered, not answered, marked and not visited questions.
import { STATES, countStates } from './examState.js';

export function ExamSummary({ mock, flat, st, section, lastPart, onConfirm, onBack, t }) {
  const shown = mock.sections.map((s, si) => ({ s, si })).filter(({ si }) => section == null || si === section);
  return (
    <section className="xs-summary" aria-labelledby="xs-summary-title" id="xs-summary">
      <h2 id="xs-summary-title">{lastPart ? t('xsSummaryTitle') : t('xsSummarySection')}</h2>
      {shown.map(({ s, si }) => {
        const counts = countStates(flat.filter((q) => q.si === si), st);
        return (
          <div key={s.name} className="xs-sum-block">
            <h3>{s.name}</h3>
            <ul className="xs-legend">
              {STATES.map((k) => <li key={k}><span className={`xs-swatch is-${k}`} aria-hidden="true" />{t(`xsState_${k}`)}: <strong>{counts[k]}</strong></li>)}
            </ul>
          </div>
        );
      })}
      <p className="small">{t('xsMarkedNote')}</p>
      {!lastPart && <p className="small">{t('xsLockedNote')}</p>}
      <div className="button-row">
        <button type="button" className="button button-primary" onClick={onConfirm}>{lastPart ? t('xsSubmitConfirm') : t('xsEndConfirm')}</button>
        <button type="button" className="button" onClick={onBack}>{t('xsBackToTest')}</button>
      </div>
    </section>
  );
}
