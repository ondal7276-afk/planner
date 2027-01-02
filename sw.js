// 앱 화면 파일만 보관(적은 내용은 앱이 따로 기기에 보관). 인터넷이 되면 새 파일을 먼저 쓰고, 느리거나 없으면 보관한 것을 씀
const CACHE = 'planner-v6', FONT = 'planner-font', FILES = ['./', 'shim.js', 'shim.css', 'supabase.js', 'avatar.webp', 'cats.jpg', 'manifest.webmanifest', 'icons/icon2-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting() });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('planner-') && x != CACHE && x != FONT).map(x => caches.delete(x)))).then(() => self.clients.claim())) });
const font = async r => { const c = await caches.open(FONT), h = await c.match(r.url); if (h) return h; const n = await fetch(r); if (n.ok || n.type == 'opaque') c.put(r.url, n.clone()); return n };
const page = async (e, u) => { const old = caches.match(u.pathname).then(r => r || (e.request.mode == 'navigate' ? caches.match('./') : undefined));
  const now = fetch(e.request.url, { cache: 'no-cache' }).then(async r => { if (r.ok) { const c = await caches.open(CACHE); await c.put(u.pathname, r.clone()) } return r }); e.waitUntil(now.catch(() => { }));
  const h = await old; if (!h) return now; return Promise.race([now.catch(() => h), new Promise(k => setTimeout(() => k(h), 3000))]) };
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method != 'GET') return; if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)) return e.respondWith(font(e.request)); if (u.origin != location.origin || u.pathname.endsWith('.mp4')) return; e.respondWith(page(e, u)) });
