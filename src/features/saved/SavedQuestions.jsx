// The "Saved questions" list: reads saved ids after the page loads, fetches the questions, and offers remove, practise again and clear.
import { useEffect, useState } from 'react';
import { clearSaved, readSaved, removeSaved } from './savedStore.js';
import { inBank, useQuestionBank } from '../mistakes/useQuestionBank.js';
import { MistakeItem } from '../mistakes/MistakeItem.jsx';
import { MistakesRetry, RETRY_SIZE } from '../mistakes/MistakesRetry.jsx';
import { noteAnswer } from '../mistakes/mistakesStore.js';
import { ClearLocal } from '../../shared/ui/ClearLocal.jsx';

// Practising saved questions keeps them saved; a wrong answer also goes to "My mistakes", as everywhere else.
const keys = { title: 'savedRetryTitle', note: 'savedRetryNote', done: 'savedRetryDone' };

export function SavedQuestions({ bankUrl, country, lang, t }) {
  const [list, setList] = useState(null);
  const [retry, setRetry] = useState(null);
  useEffect(() => { setList(readSaved()); }, []);
  const { state, bank, reload } = useQuestionBank(bankUrl, Boolean(list?.length));

  // A question changed or taken off the site since it was saved cannot be shown, so it leaves the list.
  useEffect(() => {
    if (state !== 'ready' || !list) return;
    const gone = list.filter((e) => !inBank(bank, e.id)).map((e) => e.id);
    if (gone.length) setList(removeSaved(gone));
  }, [state, bank, list]);

  if (!list) return <p className="muted" id="saved-loading">{t('savedLoading')}</p>;
  const local = (
    <section className="local-data" aria-labelledby="local-data-title">
      <h2 id="local-data-title">{t('localDataTitle')}</h2>
      <p className="small">{t('localDataNote')}</p>
      {list.length > 0 && <ClearLocal id="clear-saved" label={t('clearSavedLabel')} warn={t('clearSavedWarn')} t={t} onClear={() => setList(clearSaved())} />}
    </section>
  );
  if (!list.length) {
    return (
      <>
        <div className="notice" id="saved-empty">
          <p>{t('savedEmpty')}</p>
          <a className="button button-primary" href={`/${country}/${lang}/practice/`}>{t('mistakesStart')}</a>
        </div>
        {local}
      </>
    );
  }
  if (state === 'error') {
    return (
      <div className="notice" role="alert">
        <p>{t('savedError')}</p>
        <button type="button" className="button" onClick={reload}>{t('mistakesTryLoad')}</button>
      </div>
    );
  }
  if (state !== 'ready') return <p className="muted" id="saved-loading">{t('savedLoading')}</p>;

  const shown = list.filter((e) => inBank(bank, e.id));
  const back = () => { setRetry(null); setList(readSaved()); window.scrollTo(0, 0); };
  if (retry) return <MistakesRetry questions={retry} onDone={back} t={t} keys={keys} onAnswer={(q, i) => noteAnswer(q, i)} />;
  const start = () => {
    setRetry(shown.slice(0, RETRY_SIZE).map((e) => ({ id: e.id, ...bank[e.id] })));
    window.scrollTo(0, 0);
  };
  return (
    <>
      <p className="score-bar" aria-live="polite">{t('savedCount', { n: shown.length })}</p>
      <button type="button" className="button button-primary" id="saved-practise" onClick={start}>{t('savedPractise', { n: Math.min(shown.length, RETRY_SIZE) })}</button>
      <ol className="question-list">
        {shown.map((e) => <MistakeItem key={e.id} id={e.id} q={bank[e.id]} prefix="saved" removeKey="savedRemove" onRemove={(id) => setList(removeSaved(id))} t={t} />)}
      </ol>
      {local}
    </>
  );
}
