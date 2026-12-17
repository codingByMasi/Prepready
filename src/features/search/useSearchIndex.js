// Fetches the site search index only once it is wanted (the box is used or the address has ?q=), so other pages never load it.
import { useEffect, useState } from 'react';
import { prepareIndex } from './matchSearch.js';

// state: 'idle' (not wanted yet), 'loading', 'ready' or 'error'. reload() tries again after a failed fetch.
export function useSearchIndex(url, wanted) {
  const [state, setState] = useState('idle');
  const [index, setIndex] = useState(null);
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
        const prepared = prepareIndex(json);
        if (!prepared.items.length) throw new Error('empty index');
        setIndex(prepared);
        setState('ready');
      })
      .catch(() => { if (live) setState('error'); });
    return () => { live = false; };
  }, [url, wanted, round]);
  return { state, index, reload: () => setRound((r) => r + 1) };
}
