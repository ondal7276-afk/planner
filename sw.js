// 앱 화면 파일만 보관(적은 내용은 보관하지 않음). 인터넷이 되면 늘 새 파일을 먼저 씀
const CACHE = 'planner-v5', FILES = ['./', 'shim.js', 'shim.css', 'supabase.js', 'avatar.webp', 'cats.jpg', 'manifest.webmanifest', 'icons/icon2-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).catch(() => {})); self.skipWaiting() });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('planner-') && x != CACHE).map(x => caches.delete(x))))); self.clients.claim() });
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method != 'GET' || u.origin != location.origin || u.pathname.endsWith('.mp4')) return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(u.pathname, c)) } return r }).catch(() => caches.match(u.pathname).then(r => r || caches.match('./')))) });
