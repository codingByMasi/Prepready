// A plain search form that opens the search page with the words typed (?q=). Works without JavaScript and loads nothing on the page it sits on.
export function SearchBox({ action, t }) {
  return (
    <form className="search-form home-search" role="search" method="get" action={action}>
      <label className="field" htmlFor="home-search">{t('searchHomeLabel')}</label>
      <div className="search-row">
        <input id="home-search" className="input" type="search" name="q" maxLength={100} autoComplete="off" enterKeyHint="search" placeholder={t('searchPlaceholder')} />
        <button type="submit" className="button button-primary">{t('searchButton')}</button>
      </div>
    </form>
  );
}
