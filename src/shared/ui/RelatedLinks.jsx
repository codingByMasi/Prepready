// A small "Related" block: rows of plain links with real page names, such as related exams and free tools.
import { Fragment } from 'react';

// rows: [{ label, links: [{ href, name }] }]
export function RelatedLinks({ rows, t }) {
  if (!rows?.length) return null;
  return (
    <section className="related" aria-labelledby="related-title">
      <h2 id="related-title">{t('relTitle')}</h2>
      {rows.map((row) => (
        <p key={row.label + row.links[0].href}>
          {row.label}
          {row.links.map((l, i) => <Fragment key={l.href}>{i ? ', ' : ''}<a href={l.href}>{l.name}</a></Fragment>)}
        </p>
      ))}
    </section>
  );
}
