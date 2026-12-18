// "Add to calendar" button: builds an .ics file for one exam date in the browser and downloads it. Nothing is sent anywhere.
import { config } from '../../config.js';
import { icsFile, icsName } from './icsFile.js';

export function AddToCalendar({ ev, label, t }) {
  const save = () => {
    const blob = new Blob([icsFile({ ...ev, app: config.siteName })], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = icsName(ev.uid);
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <button type="button" className="button cal-button" onClick={save}>{t('datesAddCal', { what: label })}</button>;
}
