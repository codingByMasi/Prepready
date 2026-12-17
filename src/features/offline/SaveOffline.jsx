// "Save for offline" box on practice and mock pages: asks the service worker to keep this page (its questions are inside the page) on this phone.
import { useEffect, useState } from 'react';
import { isSavedOffline, offlineSupported, savePageOffline } from '../../shared/lib/offlineClient.js';
import { addOfflinePage } from './offlinePages.js';

// state: null (not shown: no support, or before the page wakes up), 'idle', 'saving', 'saved' or 'failed'.
export function SaveOffline({ path, title, lang, t }) {
  const [state, setState] = useState(null);
  useEffect(() => {
    if (!offlineSupported()) return undefined;
    let live = true;
    setState('idle');
    isSavedOffline(path).then((yes) => { if (live && yes) setState('saved'); });
    return () => { live = false; };
  }, [path]);
  if (!state) return null;
  const save = async () => {
    setState('saving');
    const res = await savePageOffline(path);
    if (res && res.ok > 0) {
      addOfflinePage(path, title);
      setState('saved');
    } else setState('failed');
  };
  return (
    <section className="save-offline" aria-live="polite" id="save-offline">
      {state === 'saved'
        ? <p className="small">{t('offlineSavedNote')} <a href={`/${lang}/offline/`}>{t('offlineListLink')}</a></p>
        : <p className="small">{t('offlineSaveNote')}</p>}
      {state !== 'saved' && (
        <button type="button" className="button button-small" onClick={save} disabled={state === 'saving'}>
          {state === 'saving' ? t('offlineSaving') : t('offlineSave')}
        </button>
      )}
      {state === 'failed' && <p className="small" role="alert">{t('offlineSaveFailed')}</p>}
    </section>
  );
}
