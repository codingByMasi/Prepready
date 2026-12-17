// The answer box of the eligibility checker: yes, no, depends or not confirmed, with the numbers and the notice line.
import { showDate } from './dateMath.js';

const headKey = { yes: 'eligYes', no: 'eligNo', check: 'eligCheck', unconfirmed: 'eligUnconfirmed' };
const headClass = { yes: 'verdict-right', no: 'verdict-wrong', check: 'elig-maybe', unconfirmed: 'elig-maybe' };

export function EligibilityResult({ rule, result, t }) {
  const age = result.age;
  const ageLine = age && t('eligAge', { date: showDate(rule.ageDate), y: age.years, m: age.months, d: age.days });
  return (
    <div className="calc-result elig-result" aria-live="polite">
      <p className={headClass[result.state]}><strong>{t(headKey[result.state])}</strong></p>
      {result.state === 'unconfirmed' ? (
        <>
          {ageLine && <p>{ageLine}</p>}
          <p>{t('eligUnconfirmedText')}</p>
        </>
      ) : (
        <>
          {result.reasons.map((r) => <p key={r}>{t(`eligReason_${r}`, { min: rule.minAge, date: showDate(rule.ageDate) })}</p>)}
          {result.state === 'check' && <p>{t(result.unknownRelax ? 'eligCheckRelaxText' : 'eligCheckText')}</p>}
          {result.esmShort && <p>{t('eligEsmShort', { months: rule.esm.minServiceMonths })}</p>}
          <ul className="elig-facts">
            {ageLine && <li>{ageLine}</li>}
            <li>{t(result.deducted ? 'eligUpperEsm' : 'eligUpper', { age: result.upperAge })}</li>
            <li>{t(result.deducted ? 'eligRangeEsm' : 'eligRange', { from: showDate(result.earliestDob), to: showDate(result.latestDob) })}</li>
          </ul>
          <p className="small">{t('eligFrom')}{rule.refs.age}; {rule.refs.relax}</p>
        </>
      )}
      <p className="small">{t('eligNoticeYear', { year: rule.notice.year })} <a href={rule.notice.url} rel="noopener">{t('eligOpenNotice', { no: rule.notice.no })}</a></p>
    </div>
  );
}
