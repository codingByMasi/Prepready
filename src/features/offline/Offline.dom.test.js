// @vitest-environment jsdom
// Offline use in a fake browser: the offline page in both languages, "Save for offline" on a practice set, the saved list and removing copies.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../../app/App.jsx';
import { renderPage } from '../../entryServer.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const setRoute = { kind: 'set', country: 'in', lang: 'en', set: 'percentage-set-1' };
const offlineRoute = { kind: 'offline', lang: 'en' };
const setPath = '/in/en/practice/percentage-set-1/';
const flush = async () => { for (let i = 0; i < 6; i += 1) await act(async () => { await Promise.resolve(); }); };

class FakeChannel {
  constructor() {
    this.port1 = {};
    this.port2 = { postMessage: (data) => this.port1.onmessage?.({ data }) };
  }
}

// A fake service worker that keeps saved pages in a fake "rp-saved-" cache.
function fakeWorker({ fail = false } = {}) {
  const kept = new Set();
  const sent = [];
  const worker = {
    postMessage: (m, [port]) => {
      sent.push(m.type);
      if (m.type === 'save' && !fail) m.urls.forEach((u) => kept.add(new URL(u, window.location.origin).href));
      if (m.type === 'clear') kept.clear();
      port.postMessage({ ok: fail ? 0 : (m.urls || []).length });
    },
  };
  Object.defineProperty(navigator, 'serviceWorker', { value: { ready: Promise.resolve({ active: worker }) }, configurable: true });
  Object.defineProperty(window, 'caches', {
    value: { keys: async () => ['rp-saved-abc'], open: async () => ({ match: async (url) => (kept.has(url) ? {} : undefined) }) },
    configurable: true,
  });
  vi.stubGlobal('MessageChannel', FakeChannel);
  return { sent, kept };
}

function mount(r) {
  const page = renderPage(r);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  let root;
  act(() => { root = hydrateRoot(document.getElementById('root'), createElement(App, { route: r, data })); });
  return { root, errors };
}

beforeEach(() => { vi.spyOn(window, 'scrollTo').mockImplementation(() => {}); });
afterEach(() => {
  delete navigator.serviceWorker;
  delete window.caches;
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  localStorage.clear();
});

describe('offline use', () => {
  it.each(['en', 'hi'])('%s: the offline page is noindex, has one H1 and a link home, and needs no server data', (lang) => {
    const { head, html } = renderPage({ kind: 'offline', lang });
    expect(head).toContain('<meta name="robots" content="noindex">');
    expect(head).toContain(`href="https://examtestify.com/${lang}/offline/"`);
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain('href="/"');
  });

  it('shows no "Save for offline" where the browser cannot keep pages, and says so on the offline page', async () => {
    let m = mount(setRoute);
    await flush();
    expect(document.getElementById('save-offline')).toBeNull();
    act(() => m.root.unmount());
    m = mount(offlineRoute);
    await flush();
    expect(document.getElementById('offline-unsupported')).not.toBeNull();
    expect(m.errors).not.toHaveBeenCalled();
    act(() => m.root.unmount());
  });

  it('saves a practice set for offline, lists it on the offline page, and removes the copies after a second tap', async () => {
    const { sent } = fakeWorker();
    let m = mount(setRoute);
    await flush();
    const box = document.getElementById('save-offline');
    act(() => box.querySelector('button').click());
    await flush();
    expect(sent).toEqual(['save']);
    expect(box.textContent).toContain('Saved for offline');
    expect(box.querySelector('a').getAttribute('href')).toBe('/en/offline/');
    act(() => m.root.unmount());

    // Opening the set again shows it as saved straight away.
    m = mount(setRoute);
    await flush();
    expect(document.getElementById('save-offline').querySelector('button')).toBeNull();
    act(() => m.root.unmount());

    m = mount(offlineRoute);
    await flush();
    expect(document.querySelector(`#offline-list a[href="${setPath}"]`)).not.toBeNull();
    act(() => document.getElementById('clear-offline').click());
    expect(sent).toEqual(['save']);
    act(() => document.querySelector('#clear-offline .button-danger').click());
    await flush();
    expect(sent).toEqual(['save', 'clear']);
    expect(document.getElementById('offline-list-empty')).not.toBeNull();
    expect(JSON.parse(localStorage.getItem('readyprep.offline.v1'))).toEqual([]);
    expect(m.errors).not.toHaveBeenCalled();
    act(() => m.root.unmount());
  });

  it('says plainly when saving did not work, and lists nothing', async () => {
    fakeWorker({ fail: true });
    const m = mount(setRoute);
    await flush();
    act(() => document.querySelector('#save-offline button').click());
    await flush();
    expect(document.querySelector('#save-offline [role="alert"]')).not.toBeNull();
    expect(localStorage.getItem('readyprep.offline.v1')).toBeNull();
    act(() => m.root.unmount());
  });
});
