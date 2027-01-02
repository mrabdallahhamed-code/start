// Service Worker — يفعّل "إضافة للشاشة الرئيسية"، ويضمن أن الصفحات تظهر بآخر نسخة دائماً
const CACHE_NAME = 'itqan-shell-v5';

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

// تنبيهات الجوال
self.addEventListener('push', (event) => {
  let d = {}; try { d = event.data ? event.data.json() : {}; } catch { d = { body: event.data && event.data.text() }; }
  event.waitUntil(self.registration.showNotification(d.title || 'مبتدأ', { body: d.body || '', tag: d.tag, data: { url: d.url || '/' }, icon: '/assets/icons/icon-192.png', badge: '/assets/icons/icon-192.png', dir: 'auto', lang: 'ar' }));
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || '/', self.location.origin).href;
  event.waitUntil((async () => {
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of cs) if (new URL(c.url).origin === self.location.origin) { await c.focus(); return c.navigate(url); }
    return self.clients.openWindow(url);
  })());
});
