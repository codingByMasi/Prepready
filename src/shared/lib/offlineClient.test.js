// @vitest-environment jsdom
// The page side of offline use with a fake service worker: support check, register only when asked, messages, saved check, and no crash.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { askWorker, isSavedOffline, offlineSupported, registerServiceWorker, savePageOffline } from './offlineClient.js';

class FakeChannel {
  constructor() {
    this.port1 = {};
    this.port2 = { postMessage: (data) => this.port1.onmessage?.({ data }) };
  }
}

// A fake worker that answers each message, and fake caches holding the given saved addresses.
function fakeBrowser({ saved = [], reply = (m) => ({ ok: m.urls ? m.urls.length : 0 }), active = true } = {}) {
  const sent = [];
  const worker = { postMessage: (m, [port]) => { sent.push(m); port.postMessage(reply(m)); } };
  const register = vi.fn(() => Promise.resolve({}));
  Object.defineProperty(navigator, 'serviceWorker', { value: { ready: Promise.resolve({ active: active ? worker : null }), register }, configurable: true });
  const caches = {
    keys: async () => ['rp-shell-abc', 'rp-saved-abc'],
    open: async (n) => ({ match: async (url) => (n.startsWith('rp-saved-') && saved.includes(url) ? {} : undefined) }),
  };
  Object.defineProperty(window, 'caches', { value: caches, configurable: true });
  vi.stubGlobal('MessageChannel', FakeChannel);
  return { sent, register };
}

afterEach(() => {
  delete navigator.serviceWorker;
  delete window.caches;
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('offline client', () => {
  it('says no support without a service worker or caches, or on an insecure page', () => {
    expect(offlineSupported()).toBe(false);
    fakeBrowser();
    expect(offlineSupported()).toBe(true);
    expect(offlineSupported({ caches: {}, isSecureContext: false })).toBe(false);
    expect(offlineSupported({ isSecureContext: true })).toBe(false);
  });

  it('never registers in development or without support, and registers /sw.js when the page has loaded', async () => {
    registerServiceWorker({ enabled: true });
    const { register, sent } = fakeBrowser();
    registerServiceWorker({ enabled: false });
    expect(register).not.toHaveBeenCalled();
    registerServiceWorker({ enabled: true });
    expect(register).toHaveBeenCalledWith('/sw.js', { scope: '/', updateViaCache: 'none' });
    await vi.waitFor(() => expect(sent).toEqual([{ type: 'refresh' }]));
  });

  it('a failed registration does not throw', async () => {
    const { register } = fakeBrowser();
    register.mockImplementation(() => Promise.reject(new Error('blocked')));
    expect(() => registerServiceWorker({ enabled: true })).not.toThrow();
    await Promise.resolve();
  });

  it('asks the worker to save a page and gets its answer', async () => {
    const { sent } = fakeBrowser();
    expect(await savePageOffline('/in/en/practice/a/')).toEqual({ ok: 1 });
    expect(sent).toEqual([{ type: 'save', urls: ['/in/en/practice/a/'] }]);
  });

  it('gives null when there is no active worker, no support, or no answer in time', async () => {
    expect(await askWorker({ type: 'clear' })).toBeNull();
    fakeBrowser({ active: false });
    expect(await askWorker({ type: 'clear' })).toBeNull();
    const worker = { postMessage: () => {} };
    Object.defineProperty(navigator, 'serviceWorker', { value: { ready: Promise.resolve({ active: worker }) }, configurable: true });
    expect(await askWorker({ type: 'clear' }, { timeout: 5 })).toBeNull();
  });

  it('finds a page only in the saved caches', async () => {
    fakeBrowser({ saved: [`${window.location.origin}/in/en/practice/a/`] });
    expect(await isSavedOffline('/in/en/practice/a/')).toBe(true);
    expect(await isSavedOffline('/in/en/practice/b/')).toBe(false);
    window.caches.keys = async () => { throw new Error('blocked'); };
    expect(await isSavedOffline('/in/en/practice/a/')).toBe(false);
  });
});
