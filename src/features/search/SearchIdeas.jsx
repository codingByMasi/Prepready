// Search ideas (tap to search for them) and links to browse the main lists, shown before typing and when nothing matched.
export function SearchIdeas({ title, ideas, browse, onPick, t }) {
  return (
    <div className="search-ideas">
      <p className="search-ideas-title">{title}</p>
      <ul className="search-idea-list">
        {ideas.map((idea) => (
          <li key={idea}><button type="button" className="search-idea" onClick={() => onPick(idea)}>{idea}</button></li>
        ))}
      </ul>
      <p className="search-ideas-title">{t('searchBrowseTitle')}</p>
      <ul className="search-browse">
        {browse.map((b) => <li key={b.href}><a href={b.href}>{b.label}</a></li>)}
      </ul>
    </div>
  );
}
