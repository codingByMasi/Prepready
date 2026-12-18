// The offline page (/en/offline/, /hi/offline/): shown by the service worker when there is no internet and the asked page is not kept. Noindex.
import { OfflineList } from '../features/offline/OfflineList.jsx';
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';

export function OfflinePage({ data, t }) {
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{t('offlineTitle')}</h1>
      <p className="lead">{t('offlineLead')}</p>
      <ul className="facts">{t('offlineTips').split('\n').map((p) => <li key={p}>{p}</li>)}</ul>
      <OfflineList t={t} />
      <p><a className="button button-primary" href="/">{t('offlineHome')}</a></p>
    </>
  );
}
