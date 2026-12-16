// Service Worker — يفعّل "إضافة للشاشة الرئيسية"، ويضمن أن الصفحات تظهر بآخر نسخة دائماً
const CACHE_NAME = 'itqan-shell-v2';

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
  if(isPage){
    event.respondWith(fetch(req, { cache: 'no-cache' }).catch(() => caches.match(req)));
    return;
  }
  event.respondWith(fetch(req).catch(() => caches.match(req)));
});
