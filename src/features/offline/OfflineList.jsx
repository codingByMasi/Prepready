// On the offline page: the pages this visitor saved for offline that are really still kept on this phone, and a button to remove the copies.
import { useEffect, useState } from 'react';
import { clearOfflineCopies, isSavedOffline, offlineSupported } from '../../shared/lib/offlineClient.js';
import { clearOfflinePages, readOfflinePages } from './offlinePages.js';
import { ClearLocal } from '../../shared/ui/ClearLocal.jsx';

export function OfflineList({ t }) {
  const [pages, setPages] = useState(null);
  useEffect(() => {
    if (!offlineSupported()) { setPages('none'); return undefined; }
    let live = true;
    const list = readOfflinePages();
    Promise.all(list.map((p) => isSavedOffline(p.path))).then((kept) => { if (live) setPages(list.filter((_, i) => kept[i])); });
    return () => { live = false; };
  }, []);
  if (pages === null) return null;
  if (pages === 'none') return <p className="notice" id="offline-unsupported">{t('offlineUnsupported')}</p>;
  return (
    <section aria-labelledby="offline-list-title">
      <h2 id="offline-list-title">{t('offlineListTitle')}</h2>
      {pages.length
        ? <ul className="set-list" id="offline-list">{pages.map((p) => <li key={p.path}><a className="set-link" href={p.path}><span className="set-link-title">{p.title}</span></a></li>)}</ul>
        : <p id="offline-list-empty">{t('offlineListEmpty')}</p>}
      <p className="small">{t('offlineClearNote')}</p>
      <ClearLocal id="clear-offline" label={t('offlineClearLabel')} warn={t('offlineClearWarn')} t={t} onClear={() => { clearOfflineCopies(); clearOfflinePages(); setPages([]); }} />
    </section>
  );
}
