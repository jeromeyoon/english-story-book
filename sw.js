const CACHE = "oq-v41";
const CORE = ["./", "index.html", "play.html", "css/style.css", "css/landing.css", "js/app.js", "js/sound.js", "js/karaoke.js", "js/talk.js", "js/daily.js", "js/grammar.js", "js/stress.js", "js/stress-ui.js", "js/persist.js", "js/episodes.js", "js/week.js", "css/week.css", "js/fast.js", "css/fast.css", "courses/jjmikey/episodes/backrooms/bank/index.js", "courses/jjmikey/episodes.js", "courses/courses.js", "manifest.webmanifest", "icon.svg"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// 네트워크 우선(그림/코드 업데이트 반영), 실패 시 캐시 → 오프라인에서도 동작
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).origin !== location.origin) return;   // YouTube 등 다른 사이트 요청은 건드리지 않아요
  // 문장 은행 소리(bank/audio)·chunk 는 쓴 것만 캐시에 쌓여요(점진 캐시). 전체 사전 캐시는 하지 않아요.
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request)));
});
