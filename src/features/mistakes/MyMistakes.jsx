// The "My mistakes" list: reads saved ids after the page loads, fetches the questions, and offers remove and retry.
import { useEffect, useState } from 'react';
import { readMistakes, removeMistake, removeMistakes } from './mistakesStore.js';
import { useQuestionBank } from './useQuestionBank.js';
import { MistakeItem } from './MistakeItem.jsx';
import { MistakesRetry, RETRY_SIZE } from './MistakesRetry.jsx';

// Own keys only, so a saved id such as "constructor" can never match something built into every object.
const has = (bank, id) => Boolean(bank) && Object.prototype.hasOwnProperty.call(bank, id);

export function MyMistakes({ bankUrl, country, lang, t }) {
  const [list, setList] = useState(null);
  const [retry, setRetry] = useState(null);
  useEffect(() => { setList(readMistakes()); }, []);
  const { state, bank, reload } = useQuestionBank(bankUrl, Boolean(list?.length));

  // A question that was changed or taken off the site since it was saved cannot be shown, so it leaves the list.
  useEffect(() => {
    if (state !== 'ready' || !list) return;
    const gone = list.filter((e) => !has(bank, e.id)).map((e) => e.id);
    if (gone.length) setList(removeMistakes(gone));
  }, [state, bank, list]);

  if (!list) return <p className="muted" id="mistakes-loading">{t('mistakesLoading')}</p>;
  if (!list.length) {
    return (
      <div className="notice" id="mistakes-empty">
        <p>{t('mistakesEmpty')}</p>
        <a className="button button-primary" href={`/${country}/${lang}/practice/`}>{t('mistakesStart')}</a>
      </div>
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

  const shown = list.filter((e) => has(bank, e.id));
  const back = () => { setRetry(null); setList(readMistakes()); window.scrollTo(0, 0); };
  if (retry) return <MistakesRetry questions={retry} onDone={back} t={t} />;
  const startRetry = () => {
    setRetry(shown.slice(0, RETRY_SIZE).map((e) => ({ id: e.id, ...bank[e.id] })));
    window.scrollTo(0, 0);
  };
  return (
    <>
      <p className="score-bar" aria-live="polite">{t('mistakesCount', { n: shown.length })}</p>
      <button type="button" className="button button-primary" onClick={startRetry}>{t('mistakesRetry', { n: Math.min(shown.length, RETRY_SIZE) })}</button>
      <ol className="question-list mistake-list">
        {shown.map((e) => <MistakeItem key={e.id} id={e.id} q={bank[e.id]} onRemove={(id) => setList(removeMistake(id))} t={t} />)}
      </ol>
    </>
  );
}
