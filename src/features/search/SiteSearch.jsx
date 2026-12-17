// The search box and its results: loads the index on first use, then matches as the visitor types. The words also go in the address (?q=) so a search can be shared.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchIndex } from './useSearchIndex.js';
import { MAX_RESULTS, searchSite } from './matchSearch.js';
import { SearchResults } from './SearchResults.jsx';
import { SearchIdeas } from './SearchIdeas.jsx';

const MAX_LENGTH = 100;

// Keeps ?q= in the address bar in step with the box, without adding a history entry per letter.
function rememberQuery(value) {
  try {
    const url = new URL(window.location.href);
    if (value.trim()) url.searchParams.set('q', value);
    else url.searchParams.delete('q');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  } catch { /* an old browser without URL support keeps the old address; search still works */ }
}

export function SiteSearch({ indexUrl, ideas, browse, t }) {
  const [q, setQ] = useState('');
  const [wanted, setWanted] = useState(false);
  const input = useRef(null);
  const { state, index, reload } = useSearchIndex(indexUrl, wanted);

  // A search opened from a link or the home page box: /search/?q=ganit
  useEffect(() => {
    const start = new URLSearchParams(window.location.search).get('q');
    if (start && start.trim()) {
      setQ(start.slice(0, MAX_LENGTH));
      setWanted(true);
    }
  }, []);

  const change = (value) => {
    setQ(value.slice(0, MAX_LENGTH));
    setWanted(true);
    rememberQuery(value.slice(0, MAX_LENGTH));
  };
  const typed = q.trim();
  const results = useMemo(() => (index && typed ? searchSite(index, typed) : []), [index, typed]);
  const ready = state === 'ready' && typed;

  let status = '';
  if (typed && state === 'error') status = t('searchError');
  else if (typed && !ready) status = t('searchLoading');
  else if (ready && !results.length) status = t('searchNone', { q: typed });
  else if (ready) status = results.length === 1 ? t('searchCountOne', { q: typed }) : t('searchCount', { n: results.length, q: typed });

  return (
    <div className="site-search">
      <form className="search-form" role="search" method="get" onSubmit={(e) => { e.preventDefault(); input.current?.blur(); }}>
        <label className="field" htmlFor="site-search">{t('searchLabel')}</label>
        <input
          ref={input} id="site-search" className="input" type="search" name="q" value={q} maxLength={MAX_LENGTH}
          autoComplete="off" autoCapitalize="off" spellCheck="false" enterKeyHint="search" placeholder={t('searchPlaceholder')}
          aria-describedby="site-search-help" onFocus={() => setWanted(true)} onChange={(e) => change(e.target.value)}
        />
        <p className="small" id="site-search-help">{t('searchHelp')}</p>
      </form>

      <p className="search-status" role="status">{status}</p>
      {typed && state === 'error' && <button type="button" className="button" onClick={reload}>{t('searchRetry')}</button>}
      {ready && results.length > 0 && <SearchResults results={results} t={t} />}
      {ready && results.length > MAX_RESULTS && <p className="small">{t('searchMore', { max: MAX_RESULTS })}</p>}
      {!typed && <SearchIdeas title={t('searchIdeasTitle')} ideas={ideas} browse={browse} onPick={change} t={t} />}
      {ready && !results.length && <SearchIdeas title={t('searchNoneTip')} ideas={ideas} browse={browse} onPick={change} t={t} />}
    </div>
  );
}
