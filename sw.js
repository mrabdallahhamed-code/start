// Service Worker — يفعّل "إضافة للشاشة الرئيسية"، ويضمن أن الصفحات تظهر بآخر نسخة دائماً
const CACHE_NAME = 'itqan-shell-v3';

self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// الصفحات (HTML): نتحقق دائماً من الخادم متجاوزين ذاكرة المتصفح المؤقتة،
// حتى يرى العميل أي تحديث فور نشره دون انتظار أو مسح ذاكرة.
// بقية الملفات (CSS/JS/صور): الشبكة أولاً بالسلوك المعتاد (مرقّمة بإصدار).
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if(req.method !== 'GET') return;
  const isPage = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  const url = new URL(req.url);
  if(isPage && url.origin === self.location.origin){
    // رابط فريد لكل طلب يتجاوز نسخة الخادم الوسيط (CDN) المخزّنة حتى 10 دقائق
    url.searchParams.set('__fresh', Date.now().toString(36));
    event.respondWith(
      fetch(url.toString(), { cache: 'no-store', credentials: 'same-origin', redirect: 'follow' })
        .then(r => (r.ok && !r.redirected) ? r : fetch(req))
        .catch(() => fetch(req).catch(() => caches.match(req)))
    );
    return;
  }
  event.respondWith(fetch(req).catch(() => caches.match(req)));
});
