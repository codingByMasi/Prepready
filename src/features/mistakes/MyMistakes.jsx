// The "My mistakes" list: reads saved ids after the page loads, fetches the questions, shows what is due today, and offers revise, retry, remove and clear.
import { useEffect, useState } from 'react';
import { clearMistakes, dueMistakes, readMistakes, removeMistake, removeMistakes } from './mistakesStore.js';
import { inBank, useQuestionBank } from './useQuestionBank.js';
import { MistakeItem } from './MistakeItem.jsx';
import { MistakesRetry, RETRY_SIZE } from './MistakesRetry.jsx';
import { StudyStatus } from './StudyStatus.jsx';
import { studyStatus } from './studyStatus.js';
import { clearDaily } from '../daily/dailyStore.js';
import { ClearLocal } from '../../shared/ui/ClearLocal.jsx';
import { localDay } from '../../shared/lib/timeText.js';
import { showDate } from '../../shared/lib/dates.js';

export function MyMistakes({ bankUrl, country, lang, t }) {
  const [list, setList] = useState(null);
  const [day, setDay] = useState(null);
  const [retry, setRetry] = useState(null);
  useEffect(() => { setDay(localDay()); setList(readMistakes()); }, []);
  const { state, bank, reload } = useQuestionBank(bankUrl, Boolean(list?.length));

  // A question that was changed or taken off the site since it was saved cannot be shown, so it leaves the list.
  useEffect(() => {
    if (state !== 'ready' || !list) return;
    const gone = list.filter((e) => !inBank(bank, e.id)).map((e) => e.id);
    if (gone.length) setList(removeMistakes(gone));
  }, [state, bank, list]);

  if (!list || !day) return <p className="muted" id="mistakes-loading">{t('mistakesLoading')}</p>;
  const status = studyStatus(day);
  const local = (
    <section className="local-data" aria-labelledby="local-data-title">
      <h2 id="local-data-title">{t('localDataTitle')}</h2>
      <p className="small">{t('localDataNote')}</p>
      {(status.mistakes > 0 || status.streak > 0) && (
        <ClearLocal id="clear-revision" label={t('clearRevisionLabel')} warn={t('clearRevisionWarn')} t={t} onClear={() => { clearDaily(); setList(clearMistakes()); }} />
      )}
    </section>
  );
  const top = <StudyStatus status={status} country={country} lang={lang} t={t} here="mistakes" />;

  if (!list.length) {
    return (
      <>
        {top}
        <div className="notice" id="mistakes-empty">
          <p>{t('mistakesEmpty')}</p>
          <a className="button button-primary" href={`/${country}/${lang}/practice/`}>{t('mistakesStart')}</a>
        </div>
        {local}
      </>
    );
  }
  if (state === 'error') {
    return (
      <div className="notice" role="alert">
        <p>{t('mistakesError')}</p>
        <button type="button" className="button" onClick={reload}>{t('mistakesTryLoad')}</button>
      </div>
    );
  }
  if (state !== 'ready') return <p className="muted" id="mistakes-loading">{t('mistakesLoading')}</p>;

  const shown = list.filter((e) => inBank(bank, e.id));
  const due = dueMistakes(shown, day);
  const back = () => { setRetry(null); setList(readMistakes()); window.scrollTo(0, 0); };
  if (retry) return <MistakesRetry questions={retry} onDone={back} t={t} />;
  const startRetry = (entries) => {
    setRetry(entries.slice(0, RETRY_SIZE).map((e) => ({ id: e.id, ...bank[e.id] })));
    window.scrollTo(0, 0);
  };
  const when = (e) => (e.due <= day ? t('mistakesDueNow') : t('mistakesDueOn', { date: showDate(e.due, lang) }));
  return (
    <>
      {top}
      <p className="score-bar" aria-live="polite">{t('mistakesCount', { n: shown.length })}</p>
      <div className="button-row">
        {due.length > 0 && <button type="button" className="button button-primary" id="revise-due" onClick={() => startRetry(due)}>{t('mistakesReviseDue', { n: Math.min(due.length, RETRY_SIZE) })}</button>}
        <button type="button" className={due.length ? 'button' : 'button button-primary'} id="retry-all" onClick={() => startRetry(shown)}>{t('mistakesRetry', { n: Math.min(shown.length, RETRY_SIZE) })}</button>
      </div>
      <ol className="question-list mistake-list">
        {shown.map((e) => (
          <MistakeItem key={e.id} id={e.id} q={bank[e.id]} onRemove={(id) => setList(removeMistake(id))} t={t} extra={<p className="small mistake-due">{when(e)}</p>} />
        ))}
      </ol>
      {local}
    </>
  );
}
