// The page side of offline use: registers the service worker (production only, where supported) and talks to it. Never throws.

export const SW_URL = '/sw.js';

const nav = () => (typeof navigator !== 'undefined' ? navigator : null);

// True where this browser can keep pages for offline use (service workers and the Cache API, on https or this computer).
export function offlineSupported(win = typeof window !== 'undefined' ? window : null) {
  try {
    if (!win || !nav() || !('serviceWorker' in nav()) || !('caches' in win)) return false;
    return win.isSecureContext !== false;
  } catch {
    return false;
  }
}

// Sends one message to the active worker and waits for its reply (or null after the time limit or on any problem).
export async function askWorker(message, { timeout = 20000 } = {}) {
  try {
    if (!offlineSupported()) return null;
    const reg = await Promise.race([nav().serviceWorker.ready, new Promise((r) => setTimeout(() => r(null), timeout))]);
    const worker = reg && reg.active;
    if (!worker) return null;
    return await new Promise((resolve) => {
      const channel = new MessageChannel();
      const timer = setTimeout(() => resolve(null), timeout);
      channel.port1.onmessage = (e) => { clearTimeout(timer); resolve(e.data); };
      worker.postMessage(message, [channel.port2]);
    });
  } catch {
    return null;
  }
}

// Registers the worker after the page has loaded, then asks it to refresh pages kept by an older build (when online).
export function registerServiceWorker({ enabled }) {
  if (!enabled || !offlineSupported()) return;
  const go = () => {
    nav().serviceWorker.register(SW_URL, { scope: '/', updateViaCache: 'none' })
      .then(() => { if (nav().onLine !== false) askWorker({ type: 'refresh' }, { timeout: 60000 }); })
      .catch(() => { /* no offline copies, the site works as before */ });
  };
  if (document.readyState === 'complete') go();
  else window.addEventListener('load', go, { once: true });
}

// Is this address kept as a page saved for offline? Looks only in the saved caches the worker made.
export async function isSavedOffline(path) {
  try {
    if (!offlineSupported()) return false;
    const names = (await caches.keys()).filter((n) => n.startsWith('rp-saved-'));
    const url = new URL(path, window.location.origin).href;
    for (const n of names) if (await (await caches.open(n)).match(url)) return true;
    return false;
  } catch {
    return false;
  }
}

export const savePageOffline = (path) => askWorker({ type: 'save', urls: [path] });
export const clearOfflineCopies = () => askWorker({ type: 'clear' });
