// About, How we check, Privacy and Contact: a title and paragraphs from the language file.
import { config } from '../config.js';
import { words } from '../shared/i18n/i18n.js';
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';

export function InfoPage({ route, data, t }) {
  const w = words(route.lang);
  return (
    <article className="prose">
      <Breadcrumbs items={data.crumbs} />
      <h1>{t(`${data.key}Title`)}</h1>
      {w[`${data.key}Body`].map((p) => <p key={p}>{p}</p>)}
      {data.key === 'contact' && (
        <p>{config.contactEmail
          ? <>{t('contactEmailLabel')}<a href={`mailto:${config.contactEmail}`}>{config.contactEmail}</a></>
          : t('contactNoEmail')}</p>
      )}
    </article>
  );
}
