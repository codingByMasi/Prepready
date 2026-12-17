// Fetches the question bank (text, options, answer, solution by id) only on the "My mistakes" and "Saved questions" pages.
import { useEffect, useState } from 'react';

// Own keys only, so a saved id such as "constructor" can never match something built into every object.
export const inBank = (bank, id) => Boolean(bank) && Object.prototype.hasOwnProperty.call(bank, id);

// state: 'loading', 'ready' or 'error'. reload() tries again after a failed fetch.
export function useQuestionBank(url, wanted) {
  const [state, setState] = useState('loading');
  const [bank, setBank] = useState(null);
  const [round, setRound] = useState(0);
  useEffect(() => {
    if (!wanted) return undefined;
    let live = true;
    setState('loading');
    Promise.resolve()
      .then(() => fetch(url))
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('bad status'))))
      .then((json) => {
        if (!live) return;
        if (!json || typeof json !== 'object' || Array.isArray(json)) throw new Error('bad data');
        setBank(json);
        setState('ready');
      })
      .catch(() => { if (live) setState('error'); });
    return () => { live = false; };
  }, [url, wanted, round]);
  return { state, bank, reload: () => setRound((r) => r + 1) };
}
