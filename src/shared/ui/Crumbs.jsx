// Visible breadcrumbs: links back up the site, ending with the current page (search engines get the same list as JSON-LD from the head).
export function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map((c, i) => (
        <span key={c.href}>{i > 0 && ' › '}<a href={c.href}>{c.name}</a></span>
      ))}
    </nav>
  );
}
