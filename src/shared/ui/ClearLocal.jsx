// A "clear" button for data kept on this phone, with a second tap to confirm (no browser pop-up), and a short note when done.
import { useState } from 'react';

export function ClearLocal({ label, warn, onClear, t, id }) {
  const [step, setStep] = useState('idle');
  if (step === 'done') return <p className="small" role="status" id={id}>{t('clearDone')}</p>;
  if (step === 'ask') {
    return (
      <div className="notice" role="alert" id={id}>
        <p>{warn}</p>
        <div className="button-row">
          <button type="button" className="button button-danger" onClick={() => { onClear(); setStep('done'); }}>{t('clearYes')}</button>
          <button type="button" className="button" onClick={() => setStep('idle')}>{t('clearNo')}</button>
        </div>
      </div>
    );
  }
  return <button type="button" className="button button-small" id={id} onClick={() => setStep('ask')}>{label}</button>;
}
