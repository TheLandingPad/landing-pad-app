/// <reference lib="webworker" />
export {};

declare const self: ServiceWorkerGlobalScope & {
  __WB_MANIFEST: { url: string; integrity: string }[];
};

const files = self.__WB_MANIFEST;
const urls = new Map(files.map(file => [new URL(file.url, self.location.origin).href, file]));
const prefix = 'landing-pad-';
const edition = crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(files)))
  .then(hash => prefix + hex(hash));

function hex(hash: ArrayBuffer) {
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
}

// Hosts such as Cloudflare redirect /index.html to /. Browsers refuse a redirected
// response for a page load, so serve a fresh copy with the same body and headers.
function unredirected(response: Response) {
  if (!response.redirected) return response;
  const { status, statusText, headers } = response;
  return new Response(response.body, { status, statusText, headers });
}

async function download() {
  const cache = await caches.open(await edition);
  // addAll commits the batch only once all files have passed integrity checks.
  await cache.addAll(files.map(file =>
    new Request(file.url, { cache: 'reload', integrity: file.integrity })
  ));
}

async function complete() {
  const cache = await caches.open(await edition);
  const checks = await Promise.all(files.map(async file => {
    const response = await cache.match(file.url);
    if (!response?.ok) return false;
    const digest = await crypto.subtle.digest('SHA-256', await response.arrayBuffer());
    return file.integrity === 'sha256-' + btoa(String.fromCharCode(...new Uint8Array(digest)));
  }));
  return checks.every(Boolean);
}

self.addEventListener('install', event => {
  event.waitUntil(download());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const current = await edition;
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== current) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  const file = urls.get(request.mode === 'navigate' && url.pathname === '/'
    ? new URL('/index.html', url).href : url.href);
  if (!file) return;

  event.respondWith((async () => {
    const cache = await caches.open(await edition);
    return unredirected(await cache.match(file.url) ?? await fetch(file.url, { integrity: file.integrity }));
  })());
});

self.addEventListener('message', event => {
  const port = event.ports[0];
  if (!port || !['check', 'retry'].includes(event.data)) return;
  event.waitUntil((async () => {
    try {
      if (event.data === 'retry') await download();
      port.postMessage(await complete());
    } catch {
      port.postMessage(false);
    }
  })());
});
