// The list of matching pages: title, kind of page and a short description, each a link to the page.
import { MAX_RESULTS } from './matchSearch.js';

export function SearchResults({ results, t }) {
  return (
    <ol className="search-results" id="search-results">
      {results.slice(0, MAX_RESULTS).map((r) => (
        <li key={r.u}>
          <a className="search-hit" href={r.u}>
            <span className="search-hit-title">{r.t}</span>
            <span className="search-hit-meta">
              <span className="search-kind">{t(`searchKind_${r.k}`)}</span>
              {r.d ? ` · ${r.d}` : ''}
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}
