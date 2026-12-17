// Breadcrumb trail above the page title: links from home down to the parent page, then this page's own name (not a link).
import { Fragment } from 'react';

export function Breadcrumbs({ items }) {
  if (!items?.length) return null;
  const last = items.length - 1;
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map((c, i) => (i < last
        ? <Fragment key={c.href}><a href={c.href}>{c.name}</a>{' › '}</Fragment>
        : <span key={c.href} aria-current="page">{c.name}</span>))}
    </nav>
  );
}
