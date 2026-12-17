// Visible breadcrumbs from the same list the page head turns into BreadcrumbList data; the last entry is the page itself, so it is not a link.
export function Crumbs({ crumbs, t }) {
  const up = crumbs.slice(0, -1);
  return (
    <nav className="crumbs" aria-label={t('crumbsLabel')}>
      {up.map((c, i) => <span key={c.path}>{i ? ' › ' : ''}<a href={c.path}>{c.name}</a></span>)}
    </nav>
  );
}
