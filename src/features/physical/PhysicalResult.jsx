// The answer box of the physical standards checker: meets or not, each limit with its notice paragraph, and the race.
import { raceText, weightText } from './raceText.js';

const headKey = { yes: 'physYes', no: 'physNo', incomplete: 'physEnter' };
const headClass = { yes: 'verdict-right', no: 'verdict-wrong', incomplete: undefined };

export function PhysicalResult({ data, group, form, result, bmi, t }) {
  const race = data.race[form.region][form.gender];
  const yesKey = form.gender === 'female' && result.state === 'yes' ? 'physYesFemale' : headKey[result.state];
  const head = form.esm ? 'physEsmHead' : yesKey;
  return (
    <div className="calc-result elig-result" aria-live="polite">
      <p className={form.esm ? 'elig-maybe' : headClass[result.state]}><strong>{t(head)}</strong></p>
      {form.esm && <p>{t('physEsmText', { para: data.paras.esm })}</p>}
      {result.bad.map((b) => <p key={b} role="alert">{t(`physBad_${b}`)}</p>)}
      {result.rows.length > 0 && (
        <ul className="elig-facts">
          {result.rows.map((r) => (
            <li key={r.key}>
              <strong className={r.ok ? 'verdict-right' : 'verdict-wrong'}>{t(r.ok ? 'physMeets' : 'physShort')}</strong>{' '}
              {t(`physRow_${r.key}`, { value: r.value, limit: r.limit, para: r.para })}
            </li>
          ))}
        </ul>
      )}
      <ul className="elig-facts">
        {form.gender === 'female' && <li>{t('physNoChest', { para: data.paras.femaleChest })}</li>}
        <li>{t('physRaceLine', { race: raceText(race, t), para: data.race.para })}</li>
        {bmi?.value !== undefined && (
          <li>
            <strong className={bmi.ok ? 'verdict-right' : 'verdict-wrong'}>{t(bmi.ok ? 'physBmiOk' : 'physBmiOut')}</strong>{' '}
            {t('physBmiRow', { value: bmi.value, min: data.bmi.min, max: data.bmi.max })}
          </li>
        )}
        {bmi?.needHeight && <li>{t('physBmiNeedHeight')}</li>}
        {bmi?.bad && <li role="alert">{t('physBad_weight')}</li>}
        <li>{weightText(data, t)}</li>
        {group.id !== 'general' && <li>{t(group.id.startsWith('st') ? 'physStProof' : 'physCertificate', { para: data.paras.certificate })}</li>}
      </ul>
      <p className="small"><a href={data.notice.url} rel="noopener">{t('eligOpenNotice', { no: data.notice.no })}</a></p>
    </div>
  );
}
