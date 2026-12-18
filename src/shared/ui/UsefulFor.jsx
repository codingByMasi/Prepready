// "Useful for: exam, exam ... and N more exams": the exams whose practice uses this set or notes page, as links.
import { Fragment } from 'react';

// useful: { links: [{ href, name }], more } from the build; fallback: the page's own short exam list [{ id, name }] under base.
export function UsefulFor({ useful, fallback, base, t }) {
  const links = useful ? useful.links : fallback.map((e) => ({ href: `${base}/${e.id}/`, name: e.name }));
  return (
    <>
      {t('setUsefulFor')}
      {links.map((l, i) => <Fragment key={l.href}>{i ? ', ' : ''}<a href={l.href}>{l.name}</a></Fragment>)}
      {useful?.more > 0 && t('relMore', { n: useful.more })}
    </>
  );
}
