/* JJ and Mikey · BACKROOMS 빠른 이해 (설계: docs/jjmikey-10x-app.md)
   문장 은행(자막 전체) → 소리 듣고 3개 중 터치 → 실제 날짜 간격 반복 → 장면 원음(YouTube 공식 임베드) → 말하기 → 주간 점검.
   기록은 localStorage "oq:jjmikey-backrooms-fast" (persist.js). 예전 28일 코스 기록(oq:jjmikey-backrooms-v31)은 읽기만 해요(이미 말해 본 낱말 참고용).
   영상 시간은 화면에 표시하지 않아요. 영어 글자는 기본 숨김(부모가 켤 수 있어요). */
(() => {
  "use strict";
  const IDX = window.BANK_INDEX, BASE = window.COURSE_BASE, KEY = "oq:" + window.COURSE_ID, TEST = window.__FAST_TEST || null;
  const PARTS = "courses/jjmikey/img/parts/";
  const app = document.getElementById("app"), back = document.getElementById("back"), title = document.getElementById("title");
  app.classList.add("wk", "fast");
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (s) => app.querySelector(s);
  const wait = (ms) => new Promise((r) => setTimeout(r, TEST ? Math.min(ms, 5) : ms));
  const p2 = (n) => String(n).padStart(2, "0"), p4 = (n) => String(n).padStart(4, "0");
  const rnd = (n) => Math.floor(Math.random() * n);
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- 시간 (테스트·점검용으로 날짜를 옮길 수 있어요: ?now=2026-12-11T09:00 또는 __fast.setNow) ----------
  let OFF = 0;
  try { const q = new URLSearchParams(location.search).get("now"); if (q && !isNaN(Date.parse(q))) OFF = Date.parse(q) - Date.now(); } catch (e) {}
  const nowMs = () => Date.now() + OFF;
  const dstr = (ms) => { const d = new Date(ms); return d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()); };
  const today = () => dstr(nowMs());
  const dnum = (s) => { const a = s.split("-"); return Date.UTC(+a[0], +a[1] - 1, +a[2]) / 864e5; };
  const diff = (a, b) => Math.round(dnum(a) - dnum(b));
  const addD = (s, n) => { const d = new Date((dnum(s) + n) * 864e5); return d.getUTCFullYear() + "-" + p2(d.getUTCMonth() + 1) + "-" + p2(d.getUTCDate()); };

  // ---------- 저장 ----------
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } },
    set(o) { try { if (window.OQ) window.OQ.save(KEY, o); else localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} },
  };
  const S = store.get();
  S.v = 1; S.L = S.L || {}; S.days = S.days || {}; S.log = S.log || []; S.chk = S.chk || []; S.hide = S.hide || [];
  S.set = Object.assign({ minutes: 15, revMin: 7, showText: false, orig: true, mic: true }, S.set || {});
  S.flow = Object.assign({ n: 16, adj: "", reason: "처음에는 16줄로 시작해요", upAt: "" }, S.flow || {});
  const save = () => { if (S.log.length > 6000) S.log.splice(0, 1000); store.set(S); };
  const Day = (d) => (S.days[d || today()] = S.days[d || today()] || { new: 0, rev: 0, rl: 0, chk: 0, spk: 0, scn: 0, ms: 0, blocks: {} });

  // ---------- 은행 색인 ----------
  const ROW = {}, ROWS = IDX.rows.map((r) => (ROW[r[0]] = { n: r[0], id: "b" + p4(r[0]), lv: r[1], fr: r[2], len: r[3], w: r[4], pic: r[5], ch: r[6], t0: r[7], t1: r[8], fq: r[9], ed: r[10] }));
  const VI = {}; IDX.vocab.forEach((w, i) => { VI[w] = i; });
  const FRNAME = IDX.frames, NOGROUP = new Set(["short", "other", "the _"].map((f) => FRNAME.indexOf(f)));
  const rowOf = (id) => ROW[+id.slice(1)];
  const NAMEW = new Set([VI.jj, VI.mikey].filter((x) => x != null));
  const LINES = {}, chP = {};
  function loadChunk(c) {
    if (c < 0 || c > Math.floor((IDX.n - 1) / IDX.chunk)) return Promise.resolve(true);
    if (chP[c]) return chP[c];
    return (chP[c] = new Promise((res) => {
      const s = document.createElement("script"); s.src = BASE + "bank/c" + p2(c) + ".js";
      s.onload = () => { ((window.BANK_CHUNKS || {})["c" + p2(c)] || []).forEach((l) => { LINES[l.id] = l; }); res(true); };
      s.onerror = () => { chP[c] = null; res(false); }; document.head.appendChild(s);
    }));
  }
  async function need(ids) { const cs = new Set(); ids.forEach((id) => { const r = rowOf(id); if (r) { cs.add(r.ch); cs.add(r.ch - 1); cs.add(r.ch + 1); } }); await Promise.all([...cs].map(loadChunk)); }

  // ---------- 그림 부품 (courses/jjmikey/img/parts/manifest.json: {이름: 파일}; 없으면 이모지) ----------
  let MAN = {};
  const manP = (async () => { try { const r = await fetch(PARTS + "manifest.json", { cache: "no-cache" }); if (r.ok) MAN = (await r.json()) || {}; } catch (e) {} })();
  const EMO = { key: "🔑", door: "🚪", "locked-door": "🔒", "open-door": "🚪✨", button: "🔘", lever: "🕹️", lock: "🔐", gate: "⛩️", room: "🏠", hall: "🛤️", stairs: "🪜", "arrow-sign": "🪧", light: "💡", "dark-room": "🌑", "monster-green": "👾", "monster-tall": "👹", jj: "🧑", mikey: "🧒", "jj-run": "🏃", "mikey-hide": "🙈", locker: "🗄️", box: "📦", chest: "🧰", sword: "🗡️", pickaxe: "⛏️", "tool-bench": "🛠️", wall: "🧱", floor: "⬜", window: "🪟", trap: "🪤", rope: "🪢", "exit-sign": "🏁", flashlight: "🔦", map: "🗺️", one: "1️⃣", two: "2️⃣", three: "3️⃣", plus: "➕", up: "⬆️", down: "⬇️", left: "⬅️", right: "➡️", behind: "🔙", "in-front": "🔜", inside: "📥", outside: "📤", scared: "😱", happy: "😄", surprised: "😲" };
  const partHTML = (p) => { const f = MAN[p], em = EMO[p] || "❓"; return f ? `<span class="pi"><img alt="" src="${PARTS + esc(f)}" onerror="this.outerHTML='<span class=pp>${em}</span>'"></span>` : `<span class="pp">${em}</span>`; };
  const CAT = (p) => ["key", "door", "locked-door", "open-door", "button", "lever", "lock", "gate", "room", "hall", "stairs", "arrow-sign", "light", "dark-room", "monster-green", "monster-tall", "locker", "box", "chest", "sword", "pickaxe", "tool-bench", "wall", "floor", "window", "trap", "rope", "exit-sign", "flashlight", "map"].includes(p) ? "obj" : ["jj", "mikey", "jj-run", "mikey-hide"].includes(p) ? "char" : ["one", "two", "three"].includes(p) ? "num" : ["up", "down", "left", "right"].includes(p) ? "dir" : ["behind", "in-front", "inside", "outside"].includes(p) ? "pos" : ["scared", "happy", "surprised"].includes(p) ? "emo" : "x";
  const CONF = { key: ["lock", "door", "box"], lock: ["key", "door"], door: ["gate", "window", "locker"], gate: ["door", "wall"], button: ["lever", "key", "light"], lever: ["button", "rope"], "monster-green": ["monster-tall", "box", "locker"], room: ["hall", "stairs"], hall: ["room", "stairs"], stairs: ["hall", "room"], light: ["flashlight", "button"], flashlight: ["light", "key"], "open-door": ["locked-door", "door"], "locked-door": ["open-door", "door"], left: ["right"], right: ["left"], up: ["down"], down: ["up"], one: ["two", "three"], two: ["one", "three"], three: ["two", "one"], behind: ["in-front", "inside"], "in-front": ["behind", "outside"], inside: ["outside"], outside: ["inside"], "jj-run": ["mikey-hide", "jj"], "arrow-sign": ["exit-sign", "map"], "exit-sign": ["arrow-sign", "door"], locker: ["box", "chest"] };
  const ALLP = Object.keys(EMO);
  function altParts(parts, avoid) {
    const key = (a) => a.slice().sort().join("+"), ban = new Set(avoid.map(key));
    for (let t = 0; t < 40; t++) {
      const out = parts.slice(), i = rnd(out.length), p = out[i], pool = (CONF[p] || []).concat(ALLP.filter((x) => CAT(x) === CAT(p) && x !== p));
      const q = pool[rnd(pool.length)]; if (!q || out.includes(q)) continue; out[i] = q;
      if (!ban.has(key(out))) return out;
    }
    return null;
  }

  // ---------- 소리 ----------
  const WA = {};   // (사용 안 함) 자리
  const player = new Audio(); player.preload = "auto";
  let ptok = 0, unlocked = false, voice = null, ttsMiss = 0;
  const unlock = () => { if (unlocked) return; unlocked = true; try { player.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA="; const p = player.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {} };
  ["pointerdown", "touchend", "click"].forEach((ev) => document.addEventListener(ev, unlock, { capture: true, passive: true }));
  if (window.speechSynthesis) { const pv = () => { const vs = speechSynthesis.getVoices(); voice = vs.find((v) => /en[-_]US/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null; }; pv(); speechSynthesis.onvoiceschanged = pv; }
  const stopAudio = () => { ptok++; try { player.onended = player.onerror = null; player.pause(); } catch (e) {} try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} Orig.stop(); };
  const srcOf = (l) => "courses/jjmikey/episodes/backrooms/" + (l.au.indexOf("/") >= 0 ? l.au : "bank/audio/" + l.au) + ".m4a";
  const ttsPlay = (l, rate) => new Promise((res) => {
    if (TEST) { TEST.played.push({ id: l.id, src: srcOf(l), rate: rate || 1 }); return res(); }
    const my = ++ptok, fin = () => { if (my === ptok) res(); };
    const viaSpeech = () => {
      if (!window.speechSynthesis) return fin();
      const u = new SpeechSynthesisUtterance(l.en); u.lang = "en-US"; u.rate = rate && rate < 1 ? 0.55 : 0.8; if (voice) u.voice = voice; u.onend = u.onerror = fin; speechSynthesis.speak(u);
    };
    player.onended = fin; player.onerror = () => { ttsMiss++; viaSpeech(); }; player.src = srcOf(l); player.playbackRate = rate || 1;
    const p = player.play(); if (p && p.catch) p.catch(viaSpeech);
  });
  // play(줄, {rate, orig}) → {kind: "tts" | "orig", fb: 원음을 시도했지만 합성으로 대체했는지}
  async function playLine(l, o = {}) {
    const row = rowOf(l.id);
    if (o.orig && S.set.orig && row && l.t && l.t[0]) {
      const r = await Orig.play(l.t[0][0], l.t[0][1], o.rate);
      if (r.ok) return { kind: "orig", fb: false };
      await ttsPlay(l, o.rate); return { kind: "tts", fb: true, why: r.why };
    }
    await ttsPlay(l, o.rate); return { kind: "tts", fb: false };
  }

  // ---------- 원음: YouTube 공식 IFrame 임베드 (영상에서 뽑은 음성 파일은 저장소에 없어요) ----------
  const Orig = (() => {
    const VID = IDX.video; let lastWhy = "", lastErr = 0, yt = null, ready = false, failed = 0, dead = false, loading = null, wrap = null, endWatch = null, cur = null, active = null;
    const online = () => (navigator.onLine !== false) && !(TEST && TEST.offline);
    function ensureWrap() { if (wrap) return wrap; wrap = document.createElement("div"); wrap.id = "ytwrap"; wrap.innerHTML = '<div id="ytp"></div>'; document.body.appendChild(wrap); return wrap; }
    function load() {
      if (loading) return loading;
      loading = new Promise((res) => {
        const done = (ok) => res(ok);
        const mk = () => { try { ensureWrap(); yt = new YT.Player("ytp", { width: "100%", height: "100%", videoId: VID, playerVars: { controls: 0, disablekb: 1, fs: 0, modestbranding: 1, playsinline: 1, rel: 0, iv_load_policy: 3, cc_load_policy: 0, origin: location.origin }, events: { onReady: () => { ready = true; done(true); }, onError: (e) => { lastErr = e && e.data; dead = true; done(false); }, onStateChange: (e) => { if (cur) cur(e.data); } } }); } catch (e) { done(false); } };
        if (window.YT && window.YT.Player) return mk();
        window.onYouTubeIframeAPIReady = mk;
        const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => done(false); document.head.appendChild(s);
        setTimeout(() => done(false), 8000);
      });
      loading.then((ok) => { if (!ok) loading = null; });
      return loading;
    }
    const show = (on) => { if (wrap) wrap.classList.toggle("on", on); document.body.classList.toggle("yt-on", on); };
    function stop() { if (active) active({ ok: false, why: "stopped", soft: true }); if (endWatch) { clearInterval(endWatch); endWatch = null; } cur = null; try { if (yt && ready && yt.pauseVideo) yt.pauseVideo(); } catch (e) {} show(false); }
    async function play0(start, end, rate) {
      if (!online()) return { ok: false, why: "offline" };
      if (dead || failed >= 3) return { ok: false, why: "failed" };
      if (TEST && TEST.yt) { const r = TEST.yt.play(start, end); if (!r) failed++; return { ok: !!r, why: r ? "" : "test" }; }
      const ok = await load(); if (!ok || !yt || !ready) { failed++; return { ok: false, why: "load" }; }
      ensureWrap(); show(true); if (active) active({ ok: false, why: "superseded", soft: true });
      return new Promise((res) => {
        let playing = false, fin = false;
        const done = (r) => { if (fin) return; fin = true; if (active === done) active = null; clearTimeout(t1); clearTimeout(t2); if (endWatch) { clearInterval(endWatch); endWatch = null; } cur = null; try { yt.pauseVideo(); } catch (e) {} if (!r.ok && !r.soft) failed++; else if (r.ok) failed = 0; res(r); };
        active = done;
        const t1 = setTimeout(() => { if (!playing) done({ ok: false, why: "nostart" }); }, 6000);
        const t2 = setTimeout(() => done(playing ? { ok: true } : { ok: false, why: "timeout" }), ((end - start) / (rate || 1) + 9) * 1000);
        cur = (st) => { if (st === 1) { playing = true; } else if ((st === 0 || st === 2) && playing) done({ ok: true }); };
        try { yt.setPlaybackRate(rate && rate < 1 ? 0.75 : 1); yt.loadVideoById({ videoId: VID, startSeconds: Math.max(0, start - 0.12), endSeconds: end + 0.2 }); } catch (e) { return done({ ok: false, why: "api" }); }
        endWatch = setInterval(() => { try { if (playing && yt.getCurrentTime() >= end + 0.2) done({ ok: true }); } catch (e) {} }, 80);
      });
    }
    const play = async (a, b, c) => { const r = await play0(a, b, c); if (!r.ok && !r.soft) lastWhy = r.why || ""; return r; };
    return { play, stop, load, why: () => lastWhy + (lastErr ? " err" + lastErr : ""), isOn: () => !!(S.set.orig && online() && !dead && failed < 3), failedCount: () => failed };
  })();

  const ding = (() => { let c = null; return () => { try { c = c || new (window.AudioContext || window.webkitAudioContext)(); const t = c.currentTime;[660, 880].forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.value = f; o.connect(g); g.connect(c.destination); g.gain.setValueAtTime(0.0001, t + i * 0.12); g.gain.exponentialRampToValueAtTime(0.1, t + i * 0.12 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.12 + 0.28); o.start(t + i * 0.12); o.stop(t + i * 0.12 + 0.3); }); } catch (e) {} }; })();

  // ---------- 화면 틀 ----------
  let scr = 0, backFn = null, mic = null, STOP = false;
  const show = (html, { t = "빠른 이해", onBack = null, cls = "" } = {}) => {
    scr++; stopAudio(); if (mic) { mic.cancel(); mic = null; } app.className = "wk fast " + cls; app.innerHTML = html; title.textContent = t; backFn = onBack; back.style.visibility = onBack ? "visible" : "hidden"; app.scrollTop = 0; return scr;
  };
  back.onclick = () => { if (backFn) backFn(); };

  // ---------- 알고 있는 낱말 · 틀 ----------
  function v31Seed() {   // 예전 28일 코스에서 말해 본 줄의 낱말 (읽기만)
    const w = new Set();
    try {
      const d = JSON.parse(localStorage.getItem("oq:jjmikey-backrooms-v31") || "{}"), B = window.BK31; if (!B) return w;
      const T = {}; Object.keys(B.dialogs).forEach((k) => B.dialogs[k].lines.forEach((l) => { T[l.id] = l.en; })); Object.keys(B.lv4).forEach((s) => B.lv4[s].forEach((l) => { T[l.id] = l.en; }));
      Object.keys(d.lines || {}).forEach((id) => { const r = d.lines[id]; if (T[id] && (r.ind || r.imi)) (T[id].toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || []).forEach((x) => { if (VI[x] != null) w.add(VI[x]); }); });
    } catch (e) {}
    return w;
  }
  function known() {
    const W = v31Seed(), F = new Map();
    Object.keys(S.L).forEach((id) => { const r = S.L[id], row = rowOf(id); if (!row) return; if (r.ok1 || r.st >= 1) { row.w.forEach((x) => W.add(x)); if (!NOGROUP.has(row.fr)) F.set(row.fr, (F.get(row.fr) || 0) + 1); } });
    return { W, F };
  }

  // ---------- 지표 ----------
  const evs = (f) => S.log.filter(f);
  const median = (a) => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
  const avgMs = (kind) => { const a = evs((e) => e.k === kind && e.tot > 0).slice(-120).map((e) => e.tot); return a.length >= 8 ? median(a) : 0; };
  const since = (days) => nowMs() - days * 864e5;
  const rate = (a, pick) => { const n = a.length, k = a.filter(pick).length; return { n, k, p: n ? k / n : null }; };
  const wilson = (k, n) => { if (!n) return null; const z = 1.96, p = k / n, d = 1 + z * z / n, c = p + z * z / (2 * n), m = z * Math.sqrt((p * (1 - p) + z * z / (4 * n)) / n); return [Math.max(0, (c - m) / d), Math.min(1, (c + m) / d)]; };
  const pc = (x) => (x == null ? "–" : Math.round(x * 100) + "%");
  const fmtRate = (r) => { if (!r.n) return "아직 기록이 없어요"; const w = wilson(r.k, r.n); return pc(r.p) + " (" + r.k + "/" + r.n + " · 약 " + pc(w[0]) + "~" + pc(w[1]) + ")"; };
  function delayedStats() {   // 같은 날 안의 재확인은 빼고, 실제 날짜가 지나서 다시 맞힌 첫 응답만
    const base = evs((e) => e.k === "rev" && e.gap >= 1 && e.t >= since(14));
    return { h24: rate(base.filter((e) => e.gap >= 1 && e.gap <= 2), (e) => e.f === 1), d7: rate(base.filter((e) => e.gap >= 6 && e.gap <= 10), (e) => e.f === 1), other: rate(base.filter((e) => e.gap > 2 && e.gap < 6 || e.gap > 10), (e) => e.f === 1), recent: rate(evs((e) => e.k === "rev" && e.gap >= 1 && e.t >= since(7)), (e) => e.f === 1) };
  }
  const learnedCount = () => Object.keys(S.L).length;
  function dueLines() {
    const t = today(), out = [];
    Object.keys(S.L).forEach((id) => { const r = S.L[id]; if (r.due && r.due <= t) out.push(id); });
    return out.sort((a, b) => (S.L[a].due < S.L[b].due ? -1 : S.L[a].due > S.L[b].due ? 1 : (S.L[b].lap || 0) - (S.L[a].lap || 0)));
  }
  const capByTime = () => Math.max(4, Math.floor((S.set.minutes * 60000 * 0.5) / (avgMs("new") || 14000)));
  const dayRates = () => { const m = {}; S.log.forEach((e) => { if (e.k === "rev" && e.gap >= 1) { const d = dstr(e.t); (m[d] = m[d] || { n: 0, k: 0 }); m[d].n++; if (e.f === 1) m[d].k++; } }); return m; };

  // 하루가 바뀌면 새 줄 유량을 한 번만 조절해요 (시간 예산 초과 · 최근 지연 정답률 70% 미만 → 줄이기 / 2일 연속 70% 이상 → 조금 늘리기)
  function adjustFlow() {
    const d = today(); if (S.flow.adj === d) return;
    const due = dueLines(), avg = avgMs("rev") || 6500, budget = limits().rev * 60000, over = due.length * avg > budget, ds = delayedStats();
    const r7 = ds.recent.n >= 8 ? ds.recent.p : null, dr = dayRates(), days = Object.keys(dr).filter((x) => x < d && dr[x].n >= 5).sort(), l2 = days.slice(-2);
    const up2 = l2.length === 2 && l2.every((x) => dr[x].k / dr[x].n >= 0.7) && diff(l2[1], l2[0]) === 1 && diff(d, l2[1]) <= 2 && S.flow.upAt !== l2[1];
    const cap = capByTime(); let n = S.flow.n, why = "";
    if (over || (r7 != null && r7 < 0.7)) { n = Math.max(4, Math.round(n * 0.75)); why = over ? "복습이 하루 예산(" + Math.round(limits().rev * 10) / 10 + "분)을 넘어서 새 줄을 줄였어요" : "최근 지연 정답률이 70% 미만이라 새 줄을 줄였어요"; }
    else if (up2) { n = Math.round(n * 1.15) + 1; S.flow.upAt = l2[1]; why = "2일 연속 지연 정답률 70% 이상이라 조금 늘렸어요"; }
    else why = S.flow.reason && /줄였|늘렸/.test(S.flow.reason) ? "어제와 같게 유지해요" : S.flow.reason;
    if (n > cap) { n = cap; why = "하루 시간(" + S.set.minutes + "분) 안에 들어가도록 맞췄어요"; }
    S.flow.n = n; S.flow.adj = d; S.flow.reason = why; S.flow.cap = cap; save();
  }

  // ---------- 새 줄 고르기: 많이 나오고 · 이미 아는 틀/낱말 · 새 요소 1개 · 쉬운 줄부터, 같은 틀 묶기 ----------
  function pickNew(n) {
    const { W, F } = known(), hide = new Set(S.hide), pool = ROWS.filter((r) => !S.L[r.id] && !hide.has(r.id)), chosen = [], Wc = new Set(W), frs = new Set(F.keys());
    while (chosen.length < n && pool.length) {
      let best = -1, bs = 1e9, bnw = 0;
      for (let i = 0; i < pool.length; i++) {
        const r = pool[i], nw = r.w.filter((x) => !Wc.has(x) && !NAMEW.has(x)).length, fk = frs.has(r.fr) || NOGROUP.has(r.fr) ? 0 : 1;
        const sc = nw * 10 + fk * 3 + r.lv * 1.5 + Math.min(r.len, 12) * 0.3 - Math.log(1 + r.fq) * 1.5 - (r.pic ? 0.6 : 0) + (r.ed ? 0.5 : 0);
        if (sc < bs) { bs = sc; best = i; bnw = nw; }
      }
      const r = pool.splice(best, 1)[0]; r.nw = bnw; r.tf = bnw === 0 && (frs.has(r.fr) || NOGROUP.has(r.fr)); chosen.push(r); r.w.forEach((x) => Wc.add(x)); if (!NOGROUP.has(r.fr)) frs.add(r.fr);
    }
    const order = [], seen = new Set();   // 같은 틀 줄을 이어서
    chosen.forEach((r) => { if (seen.has(r.id)) return; order.push(r); seen.add(r.id); if (!NOGROUP.has(r.fr)) chosen.forEach((q) => { if (!seen.has(q.id) && q.fr === r.fr) { order.push(q); seen.add(q.id); } }); });
    return order;
  }

  // ---------- 문제 만들기 ----------
  function koOptions(l) {
    const row = rowOf(l.id), cands = Object.keys(LINES).map((id) => LINES[id]).filter((x) => x.id !== l.id && x.ko !== l.ko);
    const sw = new Set(row.w), jac = (x) => { const r = rowOf(x.id), s = new Set(r.w); let i = 0; sw.forEach((v) => { if (s.has(v)) i++; }); return i / (sw.size + s.size - i || 1); };
    const sc = (x) => (x.fr === l.fr ? 0 : 3) + Math.abs(x.lv - l.lv) * 1.2 + Math.abs(x.len - l.len) * 0.4 + Math.random() * 1.5;
    const ok = cands.filter((x) => jac(x) < 0.6).sort((a, b) => sc(a) - sc(b)), pick = [];
    for (const x of ok) { if (pick.length >= 2) break; if (!pick.some((p) => p.ko === x.ko)) pick.push(x); }
    return pick;
  }
  function makeItem(l, o = {}) {
    const r = S.L[l.id], row = rowOf(l.id);
    let md = l.pic && l.pic.length && (!r || r.md !== "pic" || o.mode === "pic") ? "pic" : "ko"; if (o.mode) md = o.mode === "pic" && l.pic.length ? "pic" : "ko";
    let opts = [];
    if (md === "pic") {
      const a = altParts(l.pic, [l.pic]); const b = a ? altParts(l.pic, [l.pic, a]) : null;
      if (a && b) opts = [{ ok: 1, parts: l.pic }, { ok: 0, parts: a }, { ok: 0, parts: b }]; else md = "ko";
    }
    if (md === "ko") {
      const d = koOptions(l); if (d.length < 2) return null;
      opts = [{ ok: 1, ko: l.ko }, { ok: 0, ko: d[0].ko }, { ok: 0, ko: d[1].ko }];
    }
    return { id: l.id, md, opts: shuffle(opts), line: l, orig: !!o.orig };
  }

  // ---------- 한 문제 화면 ----------
  // 반환: {f: 도움 없이 첫 응답 정답(1/0) 또는 null, a: 도움 뒤 응답(1/0) 또는 null, h: 도움 종류 비트(1 다시, 2 천천히, 4 뜻), ms, tot, au, fb, md} | {stop:true}
  function runItem(it, o = {}) {
    return new Promise(async (resolve) => {
      const l = it.line, me = show(`<div class="q m-${it.md}">
        <div class="qhead"><span>${esc(o.count || "")}</span><span class="qtag">${esc(o.tag || "")}</span></div>
        <button class="spk" id="spk" aria-label="소리 듣기">🔊</button>
        <div class="st" id="st">🎧 잘 들어요</div>
        ${S.set.showText ? `<p class="entext">${esc(l.en)}${l.ed ? ` <small title="자막 원문: ${esc(l.orig || "")}">✎ 교정</small>` : ""}</p>` : ""}
        <div class="opts m-${it.md}" id="opts">${it.opts.map((p, i) => `<button class="fopt${p.parts && p.parts.length > 1 ? " multi" : ""}" data-i="${i}" data-ok="${p.ok}">${it.md === "pic" ? p.parts.map(partHTML).join("") : esc(p.ko)}</button>`).join("")}</div>
        <p class="mean" id="mean" hidden>${esc(l.ko)}</p>
        <div class="row"><button class="b2" id="help">🆘 도와줘</button></div>
        <div class="row helps" id="hp" hidden><button class="b2" id="h1">🔊 다시</button><button class="b2" id="h2">🐢 천천히</button><button class="b2" id="h3">🇰🇷 뜻</button></div>
        ${o.stop === false ? "" : `<button class="link" id="stop">오늘은 여기까지</button>`}</div>`, { t: o.title || "빠른 이해", onBack: o.onBack || null });
      const alive = () => me === scr; let h = 0, first = null, aft = null, answered = false, kind = "tts", fb = false, tAudio = performance.now(), t0 = performance.now(), why = "";
      const st = $("#st"), opts = app.querySelectorAll(".fopt");
      const hear = async (rate, orig) => { st.textContent = rate ? "🐢 천천히" : "🎧 잘 들어요"; const r = await playLine(l, { rate, orig }); if (!alive()) return null; st.textContent = "👆 눌러 봐요"; tAudio = performance.now(); return r; };
      $("#spk").onclick = async () => { if (answered) return; h |= 1; await hear(); };
      $("#help").onclick = () => { $("#hp").hidden = !$("#hp").hidden; };
      $("#h1").onclick = async () => { if (answered) return; h |= 1; await hear(); };
      $("#h2").onclick = async () => { if (answered) return; h |= 2; await hear(0.7); };
      $("#h3").onclick = () => { if (answered) return; h |= 4; $("#mean").hidden = false; if (it.md === "ko") app.querySelectorAll('.fopt[data-ok="1"]').forEach((b) => b.classList.add("hint")); };
      if ($("#stop")) $("#stop").onclick = () => { answered = true; stopAudio(); resolve({ stop: true }); };
      opts.forEach((b) => (b.onclick = async () => {
        if (answered) return; const ok = b.dataset.ok === "1", ms = Math.max(0, Math.round(performance.now() - tAudio));
        const hadHelp = h !== 0; answered = true;
        if (!hadHelp) first = ok ? 1 : 0; else aft = ok ? 1 : 0;
        const tot = TEST ? Math.round(TEST.dur ? TEST.dur() : 5000) : Math.round(performance.now() - t0);
        b.classList.add(ok ? "good" : "bad"); app.querySelectorAll('.fopt[data-ok="1"]').forEach((x) => x.classList.add("good"));
        $("#mean").hidden = false; st.textContent = ok ? "👍 맞아요!" : "🙂 이 소리였어요";
        if (ok) { ding(); await wait(700); } else { await wait(200); await playLine(l, { rate: 0.85 }); await wait(1100); }
        if (!alive()) return;
        resolve({ f: first, a: aft, h, ms: TEST ? Math.round(TEST.ms ? TEST.ms() : 1500) : ms, tot, au: kind, fb, why, md: it.md });
      }));
      await manP;
      const r = await hear(0, it.orig); if (r) { kind = r.kind; fb = r.fb; why = r.why || ""; }
    });
  }

  // ---------- 줄 기록 · 간격 반복 ----------
  const LAD = [1, 3, 7, 14, 30, 60, 120];
  function recordNew(res, it, tf) {
    const d = today(), r = (S.L[it.id] = S.L[it.id] || { f: d, st: 0, due: d, n: 0, ok1: 0, lap: 0, h: "" });
    r.n++; if (res.f === 1) r.ok1++; else r.lap++; r.last = nowMs(); r.lastD = d; r.md = it.md; r.h = (r.h + (res.f === 1 ? "o" : res.a === 1 ? "h" : "x")).slice(-8); r.src = r.src || "new"; r.tf = tf ? 1 : 0;
    Day().new++;
  }
  function logEv(k, it, res, extra) {
    S.log.push(Object.assign({ t: nowMs(), id: it.id, k, f: res.f, a: res.a, h: res.h, ms: res.ms, tot: res.tot, au: res.au, fb: res.fb ? 1 : 0, md: res.md }, extra || {}));
    Day().ms += Math.min(res.tot || 0, 60000);
  }
  function afterRecheck(it, res) {   // 같은 블록 재확인
    const r = S.L[it.id]; if (!r) return; r.n++; r.last = nowMs(); r.lastD = today(); r.md = it.md;
    if (res.f === 1) { r.ok1++; r.st = Math.max(r.st, 1); r.due = addD(today(), LAD[0]); r.h = (r.h + "R").slice(-8); } else { r.lap++; r.st = 0; r.due = addD(today(), 1); r.h = (r.h + "r").slice(-8); }
  }
  function afterReview(it, res, gap) {
    const r = S.L[it.id]; if (!r) return; r.n++; r.last = nowMs(); r.lastD = today(); r.md = it.md; const d = today();
    if (res.f === 1) { r.ok1++; r.st++; r.due = addD(d, LAD[Math.min(r.st, LAD.length) - 1]); r.h = (r.h + "o").slice(-8); }
    else { r.lap++; r.st = Math.max(0, r.st - 2); r.due = addD(d, 1); r.h = (r.h + (res.a === 1 ? "h" : "x")).slice(-8); }
    Day().rev++;
  }

  // ---------- 블록 실행기: 새 줄 / 복습 / 점검 ----------
  let D = null;   // 지금 진행 중인 블록 상태
  const elapsed = () => performance.now() - D.t0;
  async function runQueue(q, { tag, limitMs, onBack, title: ttl }) {
    D = { t0: performance.now(), done: 0, fin: 0, stopped: false };
    let i = 0; const total0 = q.length;
    while (i < q.length) {
      if (limitMs && elapsed() >= limitMs && q[i].kind !== "rl") { D.limit = true; break; }
      const x = q[i], l = LINES[x.id]; if (!l) { i++; continue; }
      const it = makeItem(l, { mode: x.mode, orig: x.orig }); if (!it) { i++; continue; }
      const res = await runItem(it, { count: x.kind === "rc" ? "한 번 더" : x.kind === "rl" ? "다시" : (D.fin + 1) + "/" + total0, tag: x.kind === "rc" ? "방금 배운 말" : x.kind === "rl" ? "다시 한번" : tag, onBack, title: ttl });
      if (res.stop) { D.stopped = true; break; }
      if (x.wantOrig && res.au !== "orig") { res.fb = true; res.why = res.why || "offline"; }   // 원음을 쓰려 했지만 못 써서 합성 음성으로 대체 → '원음 아님'으로 기록
      const ins = (kind, d, extra) => { q.splice(Math.min(q.length, i + 1 + d), 0, Object.assign({ id: x.id, kind }, extra || {})); };
      if (x.kind === "new") {
        recordNew(res, it, x.tf); logEv("new", it, res, { tf: x.tf ? 1 : 0, nw: x.nw || 0 });
        ins("rc", 4 + rnd(3), { mode: it.md === "pic" ? "ko" : "pic" }); if (res.f !== 1) ins("rl", 2);
        D.fin++;
      } else if (x.kind === "rev") {
        const r = S.L[x.id], gap = r && r.lastD ? diff(today(), r.lastD) : 0;
        logEv("rev", it, res, { gap, st: r ? r.st : 0 }); afterReview(it, res, gap); if (res.f !== 1) ins("rl", 3); D.fin++;
      } else if (x.kind === "rc") { logEv("rc", it, res); afterRecheck(it, res); if (res.f !== 1) ins("rl", 3); }
      else if (x.kind === "rl") { logEv("rl", it, res); Day().rl++; }
      else if (x.kind === "chk") { logEv("chk", it, res, { src: x.src }); const d = today(); const r = (S.L[x.id] = S.L[x.id] || { f: d, st: 0, due: addD(d, 1), n: 1, ok1: res.f === 1 ? 1 : 0, lap: res.f === 1 ? 0 : 1, h: "", src: "chk", last: nowMs(), lastD: d }); D.fin++; D.chkRes = D.chkRes || []; D.chkRes.push({ id: x.id, f: res.f, a: res.a, au: res.au, fb: res.fb ? 1 : 0, g: x.group }); }
      save(); i++;
    }
    return D;
  }
  const leave = () => { if (confirm("오늘 하던 걸 멈출까요? (한 문제씩 한 건 저장돼요)")) { STOP = true; stopAudio(); home(); } };

  // ---------- ① 새 줄 ----------
  async function blockNew(limitMin) {
    const day = Day(), left = Math.max(0, S.flow.n - day.new);
    if (!left) return endBlock("new", { msg: "오늘 새 줄 목표를 다 했어요 🎉" });
    const rows = pickNew(left); if (!rows.length) return endBlock("new", { msg: "새로 들을 줄이 모두 끝났어요 🏆" });
    await need(rows.map((r) => r.id));
    const q = rows.map((r) => ({ id: r.id, kind: "new", tf: r.tf, nw: r.nw }));
    const d = await runQueue(q, { tag: "새 줄", limitMs: limitMin * 60000, onBack: leave, title: "새 줄" });
    endBlock("new", { n: d.fin, stopped: d.stopped });
  }
  // ---------- ② 복습 ----------
  async function blockRev(limitMin) {
    const due = dueLines(); if (!due.length) return endBlock("rev", { msg: "오늘 복습할 줄이 없어요 🙂" });
    const avg = avgMs("rev") || 6500, cap = Math.max(4, Math.floor((limitMin * 60000) / avg)), ids = due.slice(0, cap);
    await need(ids);
    const useOrig = Orig.isOn() && !TEST, q = ids.map((id, k) => ({ id, kind: "rev", orig: useOrig && k % 5 === 4 && rowOf(id).t0 > 0 && S.L[id].st >= 2 }));
    const d = await runQueue(q, { tag: "복습", limitMs: limitMin * 60000, onBack: leave, title: "복습" });
    endBlock("rev", { n: d.fin, stopped: d.stopped, left: Math.max(0, due.length - d.fin) });
  }

  // ---------- ③ 장면 (원음) ----------
  const VROWS = ROWS.slice().sort((a, b) => a.n - b.n);   // 영상 순서(번호순)
  function sceneCandidates() {
    const ids = Object.keys(S.L).filter((id) => S.L[id].st >= 1 || S.L[id].ok1).map((id) => rowOf(id)).sort((a, b) => a.n - b.n), used = S.scn || {};
    const gone = new Set(ids.map((r) => r.n)), out = [];
    for (let k = 0; k < VROWS.length; k++) {   // 영상 순서(번호)로 이어진 줄을 묶어요: 쉬는 시간 1.5초 이하, 5줄 · 25초 이하
      const g = [VROWS[k]];
      while (g.length < 5 && k + g.length < VROWS.length) { const a = g[g.length - 1], b = VROWS[k + g.length]; if (b.t0 - a.t1 > 1.5 || b.t1 - g[0].t0 > 25 || b.t0 < a.t0) break; g.push(b); }
      const known = g.filter((r) => gone.has(r.n)).length;
      if (g.length >= 2 && known >= 2 && known >= Math.ceil(g.length * 0.4) && !used[g[0].id]) out.push({ g, known, key: g[0].id });
    }
    return out.sort((a, b) => b.known / b.g.length - a.known / a.g.length || b.g.length - a.g.length);
  }
  async function blockScene(limitMin) {
    const cs = sceneCandidates(); D = { t0: performance.now(), fin: 0 };
    if (!cs.length) return endBlock("scene", { msg: "아직 장면으로 들을 만큼 알게 된 줄이 모이지 않았어요. 새 줄을 더 해 봐요 🙂" });
    const sc = cs[0], g = sc.g; await need(g.map((r) => r.id));
    const lines = g.map((r) => LINES[r.id]).filter(Boolean), t0 = g[0].t0, t1 = g[g.length - 1].t1;
    S.scn = S.scn || {}; S.scn[sc.key] = { date: today(), orig: 0, tts: 0 };
    const rec = S.scn[sc.key], useOrig = Orig.isOn();
    const me = show(`<div class="scene"><h2>🎬 장면을 들어요</h2><p class="sub2">${useOrig ? "영상에서 나온 진짜 소리예요. 글자 없이 귀로만 들어요." : "인터넷이 없어서 합성 음성으로 들려줘요 (원음 아님)."}</p>
      <div class="ytslot" id="ytslot">${useOrig ? "" : "🔇"}</div>
      <div class="st" id="st">▶ 눌러서 들어요</div>
      <div class="row"><button class="btn good big" id="go">▶ 장면 듣기</button><button class="b2" id="slow">🐢 천천히</button></div>
      <div class="lines" id="ln">${lines.map((l, i) => `<button class="b2" data-i="${i}" aria-label="한 줄 듣기">🔊 ${i + 1}</button>`).join("")}</div>
      <p class="pt" id="info"></p>
      <div class="row"><button class="btn" id="next" disabled>다음 ▶</button></div><button class="link" id="stop">여기까지</button></div>`, { t: "장면 듣기", onBack: leave });
    const alive = () => me === scr, st = $("#st"), info = $("#info"); let plays = 0, fbN = 0;
    const upd = () => { info.textContent = plays + "번 들었어요" + (fbN ? " · 원음을 못 불러와서 합성 음성으로 대체했어요(원음 아님)" : ""); $("#next").disabled = plays < 2; };
    let busy = false;
    const playScene = async (rate) => {
      if (busy) return; busy = true; try { await playScene0(rate); } finally { busy = false; }
    };
    const playScene0 = async (rate) => {
      st.textContent = "🎧 잘 들어요";
      if (useOrig) { const r = await Orig.play(t0, t1, rate); if (!alive()) return; if (r.ok) { rec.orig++; plays++; st.textContent = "👍"; upd(); logScene("orig", false); return; } fbN++; }
      for (const l of lines) { await playLine(l, { rate }); if (!alive()) return; await wait(200); }
      rec.tts++; plays++; st.textContent = "👍"; upd(); logScene("tts", S.set.orig);
    };
    const logScene = (au, fb) => { S.log.push({ t: nowMs(), id: g[0].id, k: "scn", au, fb: fb ? 1 : 0, why: fb ? Orig.why() : "", n: lines.length, tot: Math.round((TEST ? 20000 : performance.now() - D.t0)) }); Day().scn++; Day().ms += TEST ? 20000 : Math.min(performance.now() - D.t0, 60000); D.t0 = performance.now(); save(); };
    $("#go").onclick = () => playScene(1); $("#slow").onclick = () => playScene(0.7);
    app.querySelectorAll("#ln [data-i]").forEach((b) => (b.onclick = async () => { await playLine(lines[+b.dataset.i], {}); }));
    $("#stop").onclick = () => { stopAudio(); endBlock("scene", { n: plays, stopped: true }); };
    $("#next").onclick = async () => {   // 장면 속 줄 두 개를 원음으로 이해 확인 (원음 성공을 따로 기록)
      const pick = shuffle(lines.slice()).slice(0, 2).map((l) => ({ id: l.id, kind: "sc", orig: useOrig })), ok = [];
      for (const x of pick) {
        const it = makeItem(LINES[x.id], { mode: "ko", orig: x.orig }); if (!it) continue;
        const res = await runItem(it, { count: "장면 속 말", tag: "원음", onBack: leave, title: "장면 속 말" }); if (res.stop) break; if (S.set.orig && res.au !== "orig") res.fb = true; logEv("scq", it, res); ok.push(res); save();
      }
      endBlock("scene", { n: plays });
    };
    upd();
  }

  // ---------- ④ 말하기 (이해한 줄 중심) ----------
  async function blockSpeak(limitMin) {
    D = { t0: performance.now(), fin: 0 };
    const cand = Object.keys(S.L).filter((id) => { const r = S.L[id]; return r.ok1 && (r.st >= 1) && !/x$/.test(r.h || ""); }).sort((a, b) => (S.L[a].spk || 0) - (S.L[b].spk || 0) || S.L[b].st - S.L[a].st).slice(0, 5);
    if (!cand.length) return endBlock("speak", { msg: "아직 말해 볼 줄이 없어요. 먼저 새 줄을 이해해 봐요 🙂" });
    await need(cand);
    const old = window.COURSE_ID;
    const t = performance.now();
    for (let i = 0; i < cand.length; i++) {
      const l = LINES[cand[i]]; if (!l) continue;
      const res = await speakOne(l, i + 1 + "/" + cand.length); if (res === "stop") break;
      const r = S.L[l.id]; r.spk = (r.spk || 0) + 1; r.spkAt = today(); Day().spk++; S.log.push({ t: nowMs(), id: l.id, k: "spk", sp: res, tot: 6000 }); Day().ms += TEST ? 6000 : Math.min(performance.now() - t, 60000) / cand.length; D.fin++; save();
    }
    endBlock("speak", { n: D.fin });
  }
  function speakOne(l, count) {
    return new Promise(async (resolve) => {
      const me = show(`<div class="q speak"><div class="qhead"><span>${count}</span><span class="qtag">말해 봐요</span></div>
        <button class="spk" id="spk">🔊</button><p class="mean">${esc(l.ko)}</p>${S.set.showText ? `<p class="entext">${esc(l.en)}</p>` : ""}
        <div class="st" id="st">🎧 잘 들어요</div><div class="meter"><i id="bar"></i></div>
        <div class="row"><button class="btn good" id="done">✋ 다 했어요</button><button class="b2" id="again">🔊 다시</button></div><button class="link" id="stop">여기까지</button></div>`, { t: "말하기", onBack: leave });
      const alive = () => me === scr; let heard = null;
      const fin = (v) => { if (mic) { mic.cancel(); mic = null; } resolve(v); };
      $("#stop").onclick = () => { stopAudio(); fin("stop"); };
      $("#spk").onclick = $("#again").onclick = () => playLine(l, {});
      $("#done").onclick = () => { const s0 = mic && mic.stats ? mic.stats() : null; fin(s0 && s0.voiced >= 400 ? "mic" : "tap"); };
      await playLine(l, {}); if (!alive()) return; $("#st").textContent = "🎤 따라 말해 봐요";
      if (!TEST && S.set.mic && window.Talk && Talk.OK) mic = Talk.listen({ timeout: 9000, onLevel: (v) => { const b = $("#bar"); if (b) b.style.width = Math.round(v * 100) + "%"; }, onHeard: () => fin("mic"), onNone: () => { $("#st").textContent = "✋ 말하고 눌러요"; }, onFail: () => { mic = null; $("#st").textContent = "✋ 말하고 눌러요"; } });
      else $("#st").textContent = "✋ 말하고 눌러요";
    });
  }

  // ---------- 📋 주간 점검: 본 적 없는 줄 12~20개 ----------
  function checkDue() { const last = S.chk.length ? S.chk[S.chk.length - 1].date : null; return learnedCount() >= 20 && (!last || diff(today(), last) >= 7); }
  async function blockCheck() {
    const { W, F } = known(), seenChk = new Set(); S.chk.forEach((c) => (c.items || []).forEach((x) => seenChk.add(x.id)));
    const pool = ROWS.filter((r) => !S.L[r.id] && !seenChk.has(r.id) && !S.hide.includes(r.id) && r.len >= 2);
    const ok = (r) => r.w.filter((x) => !W.has(x) && !NAMEW.has(x)).length;
    const lrn = shuffle(pool.filter((r) => ok(r) <= 1 && (F.has(r.fr) || NOGROUP.has(r.fr)))).slice(0, 8), fresh = shuffle(pool.filter((r) => ok(r) >= 2 && r.lv <= 3)).slice(0, 8);
    const rows = shuffle(lrn.map((r) => ({ r, g: "learned" })).concat(fresh.map((r) => ({ r, g: "new" }))));
    if (rows.length < 12) return endBlock("chk", { msg: "점검할 새 줄이 모자라요. 나중에 다시 해요 🙂" });
    await need(rows.map((x) => x.r.id));
    const useOrig = Orig.isOn(), q = rows.map((x) => ({ id: x.r.id, kind: "chk", orig: useOrig, wantOrig: S.set.orig, group: x.g, src: useOrig ? "orig" : "tts" }));
    const d = await runQueue(q, { tag: "점검", limitMs: 0, onBack: leave, title: "주간 점검" });
    if (d.stopped && (d.chkRes || []).length < 12) return endBlock("chk", { stopped: true, msg: "점검을 중간에 멈췄어요. 12줄 이상 풀어야 결과가 저장돼요." });
    const res = d.chkRes || [], n = res.length, k = res.filter((x) => x.f === 1).length, ko = res.filter((x) => x.au === "orig"), tt = res.filter((x) => x.au !== "orig");
    const rec = { date: today(), n, k, p: n ? k / n : 0, w: wilson(k, n), orig: { n: ko.length, k: ko.filter((x) => x.f === 1).length }, tts: { n: tt.length, k: tt.filter((x) => x.f === 1).length }, grp: { learned: { n: res.filter((x) => x.g === "learned").length, k: res.filter((x) => x.g === "learned" && x.f === 1).length }, fresh: { n: res.filter((x) => x.g === "new").length, k: res.filter((x) => x.g === "new" && x.f === 1).length } }, items: res };
    S.chk.push(rec); Day().chk++; save(); endBlock("chk", { check: rec });
  }

  // ---------- 블록 끝 · 쉬는 시간 ----------
  function planOrder() { const h = new Date(nowMs()).getHours(); return h < 12 ? ["rev", "new", "scene", "speak"] : ["new", "rev", "scene", "speak"]; }
  const BLK = { new: "① 새 줄 듣고 이해", rev: "② 복습", scene: "③ 장면 원음 듣기", speak: "④ 말하기", chk: "📋 주간 점검" };
  const activeMin = () => Math.round((Day().ms / 60000) * 10) / 10;
  function limits() { const m = S.set.minutes; return { new: Math.min(8, Math.max(3, m * 0.4)), rev: Math.min(S.set.revMin, Math.max(3, m * 0.5), 8), scene: Math.max(1.5, m * 0.12), speak: Math.max(1.5, m * 0.15) }; }
  function endBlock(k, o = {}) {
    const day = Day(); day.blocks[k] = (day.blocks[k] || 0) + 1; save();
    const order = planOrder(), nxt = order.find((b) => !day.blocks[b]), over = activeMin() >= S.set.minutes, hard = activeMin() >= 30, ck = o.check;
    show(`<div class="card1 fin"><div class="big">${o.stopped ? "🙂" : "🎉"}</div><h2>${esc(BLK[k])} 끝!</h2>
      ${o.msg ? `<p>${esc(o.msg)}</p>` : o.n != null ? `<p>${k === "new" ? "새 줄 " : k === "rev" ? "복습 " : ""}<b>${o.n}</b>${k === "scene" ? "번 들었어요" : k === "speak" ? "줄 말했어요" : "개 했어요"}</p>` : ""}
      ${o.left ? `<p class="note">아직 복습할 줄이 ${o.left}개 남았어요. 내일 이어서 해요.</p>` : ""}
      ${ck ? `<p>처음 들은 소리로 맞힌 줄 <b>${ck.k}/${ck.n}</b> (${pc(ck.p)}, 약 ${pc(ck.w[0])}~${pc(ck.w[1])})</p><p class="note">${ck.n}줄 점검이라 작은 차이는 의미가 없어요. 부모 화면에서 자세히 볼 수 있어요.</p>` : ""}
      <p class="note">오늘 ${activeMin()}분 했어요 · 목표 ${S.set.minutes}분</p>
      ${hard ? `<p class="goal">오늘은 충분해요. 내일 또 만나요! 🌙</p>` : over ? `<p class="goal">목표 시간을 채웠어요 🎉 더 하고 싶으면 이어서 해도 돼요.</p>` : ""}
      <div class="row">${nxt && !hard && !o.stopped ? `<button class="btn good big" id="nx">🌿 쉬었다가 ${esc(BLK[nxt])} ▶</button>` : ""}<button class="btn ${nxt && !hard ? "" : "good"}" id="hm">처음으로</button></div></div>`, { onBack: home });
    $("#hm").onclick = home; if ($("#nx")) $("#nx").onclick = () => restThen(nxt);
  }
  function restThen(k) {
    let left = TEST ? 0 : 45;
    const me = show(`<div class="card1"><div class="big">🌿</div><h2>잠깐 쉬어요</h2><p>물 한 모금 마시고, 먼 곳을 바라봐요 👀</p><p class="st" id="cd">${left}초</p><button class="btn good big" id="go">${esc(BLK[k])} 시작 ▶</button></div>`, { onBack: home });
    const iv = setInterval(() => { if (me !== scr) return clearInterval(iv); left--; const c = $("#cd"); if (c) c.textContent = Math.max(0, left) + "초"; }, 1000);
    $("#go").onclick = () => { clearInterval(iv); startBlock(k); };
  }
  function startBlock(k) {
    STOP = false; const L = limits(); adjustFlow();
    if (activeMin() >= 30) { show(`<div class="card1 fin"><div class="big">🌙</div><h2>오늘은 충분해요</h2><p>오늘 ${activeMin()}분 했어요. 하루 최대 30분이에요. 내일 또 만나요!</p><button class="btn good" id="hm">처음으로</button></div>`, { onBack: home }); $("#hm").onclick = home; return; }
    if (k === "new") return blockNew(L.new); if (k === "rev") return blockRev(L.rev); if (k === "scene") return blockScene(L.scene); if (k === "speak") return blockSpeak(L.speak); if (k === "chk") return blockCheck();
  }

  // ---------- 처음 화면 ----------
  function home() {
    stopAudio(); adjustFlow(); const day = Day(), due = dueLines(), avg = avgMs("rev") || 6500, left = Math.max(0, S.flow.n - day.new), h = new Date(nowMs()).getHours(), L = limits();
    const tip = h < 12 ? "☀️ 아침에는 어제 배운 말을 떠올려 보는 복습(②)부터 해요." : h >= 17 ? "🌙 저녁에는 새 줄(①)을 들어요. 자고 나면 더 오래 기억돼요." : "🙂 새 줄(①)과 복습(②)을 나누어서 해요. 아침엔 복습, 저녁엔 새 줄이 좋아요.";
    const order = planOrder(), dueMin = Math.round(((due.length * avg) / 60000) * 10) / 10, debt = Math.max(0, due.length - Math.floor((L.rev * 60000) / avg));
    const nm = { new: `${left}줄 남음 · 오늘 목표 ${S.flow.n}줄`, rev: `${due.length}줄${due.length ? " · 약 " + Math.min(dueMin, L.rev) + "분" : ""}`, scene: "원음 장면 1개", speak: "이해한 줄 5개" };
    const cd = checkDue();
    show(`<div class="home"><div class="hero2"><div class="avs"><span class="av J big">JJ</span><span class="av M big">M</span></div><h2>⚡ 빠른 이해 · BACKROOMS</h2>
      <p>영상 속 진짜 말을 귀로 알아듣는 연습이에요. 소리를 듣고 맞는 그림이나 뜻을 눌러요.<br><small>모르면 🆘 도와줘를 눌러요. 벌점은 없어요.</small></p></div>
      <p class="tip">${tip}</p>
      <div class="plan">${cd ? `<button class="pl chk" data-k="chk"><b>📋 주간 점검</b><span>본 적 없는 줄 16개 · 부모 화면에 결과</span></button>` : ""}${order.map((k) => `<button class="pl ${day.blocks[k] ? "ok" : ""}" data-k="${k}"><b>${BLK[k]}${day.blocks[k] ? " ✅" : ""}</b><span>${nm[k]}</span></button>`).join("")}</div>
      <p class="note">오늘 ${activeMin()}분 / 목표 ${S.set.minutes}분 · 새 줄 ${day.new} · 복습 ${day.rev}${debt ? ` · 복습이 ${debt}줄 밀렸어요` : ""}</p>
      <div class="row"><button class="btn good big" id="go">${order.every((k) => day.blocks[k]) ? "한 번 더 ▶" : "오늘 시작 ▶"}</button></div>
      <div class="row small"><button class="b2" id="par">👨‍👩‍👧 부모용</button><a class="b2" href="play.html?c=${encodeURIComponent(window.COURSE.id)}&e=backrooms&m=week">📅 28일 코스</a></div></div>`, { onBack: () => { location.href = "play.html?c=" + encodeURIComponent(window.COURSE.id); } });
    app.querySelectorAll(".pl").forEach((b) => (b.onclick = () => startBlock(b.dataset.k)));
    $("#go").onclick = () => startBlock(cd ? "chk" : order.find((k) => !day.blocks[k]) || order[0]);
    $("#par").onclick = parentGate;
  }

  // ---------- 부모용 ----------
  function parentGate() {
    const a = 3 + rnd(6), b = 4 + rnd(5);
    show(`<div class="card1"><h2>👨‍👩‍👧 부모용</h2><p>${a} + ${b} = ?</p><div class="row">${shuffle([a + b - 2, a + b, a + b + 3]).map((v) => `<button class="b2" data-v="${v}">${v}</button>`).join("")}</div></div>`, { onBack: home });
    app.querySelectorAll("[data-v]").forEach((x) => (x.onclick = () => { if (+x.dataset.v === a + b) parent(); else home(); }));
  }
  function metrics() {
    const d = today(), ds = delayedStats(), all7 = evs((e) => (e.k === "new" || e.k === "rev") && e.t >= since(7)), first7 = all7.filter((e) => e.h === 0 || e.h == null);
    const ms7 = all7.filter((e) => e.f === 1 || e.f === 0).map((e) => e.ms || 0), helped = all7.filter((e) => e.h > 0).length;
    const au = (a) => rate(evs((e) => (e.k === "new" || e.k === "rev" || e.k === "scq" || e.k === "chk") && e.au === a && (e.f === 1 || e.f === 0) && e.t >= since(30)), (e) => e.f === 1);
    const orig = au("orig"), tts = au("tts"), fbN = evs((e) => (e.k === "scn" || e.k === "scq" || e.k === "chk" || e.k === "rev") && e.fb === 1 && e.t >= since(30)).length;
    const tf = rate(evs((e) => e.k === "new" && e.tf === 1), (e) => e.f === 1), ntf = rate(evs((e) => e.k === "new" && e.tf !== 1), (e) => e.f === 1);
    const due = dueLines(), avg = avgMs("rev") || 6500, cap = Math.floor((limits().rev * 60000) / avg), digest = Object.keys(S.L).filter((id) => S.L[id].st >= 3).length;
    return { d, day: Day(d), total: learnedCount(), digest, ds, avgMs: ms7.length ? Math.round(ms7.reduce((a, b) => a + b, 0) / ms7.length) : null, helpRate: rate(all7, (e) => e.h > 0), orig, tts, fbN, tf, ntf, due: due.length, debt: Math.max(0, due.length - cap), debtMin: Math.round(Math.max(0, due.length - cap) * avg / 6000) / 10, minToday: activeMin(), flow: S.flow, newFlowCap: capByTime() };
  }
  function parent() {
    const m = metrics(), ck = S.chk.slice(-5).reverse(), weak = Object.keys(S.L).filter((id) => /[xh]$/.test(S.L[id].h || "") || (S.L[id].lap || 0) >= 2).slice(0, 12);
    need(weak).then(() => {
      const li = (id) => { const l = LINES[id]; return l ? `<li><b>${esc(l.en)}</b> <small>${esc(l.ko)}</small> <em>${l.ed ? (l.ed === 2 ? "교정(낱말)" : "교정(글자)") : "자막 그대로"}</em></li>` : ""; };
      show(`<div class="parent"><h2>👨‍👩‍👧 빠른 이해 · 부모 화면</h2>
        <p class="pt">아이의 기록이에요. 작은 표본의 숫자이니 ±범위와 함께 보세요. 한국어 뜻은 직접 번역한 것으로 아직 검수 전이에요.</p>
        <ul class="mt">
          <li>📚 새 줄: 오늘 <b>${m.day.new}</b> · 누적 <b>${m.total}</b>줄 (3번 이상 날짜 간격을 넘겨 맞힌 줄 ${m.digest})</li>
          <li>⏱ 오늘 학습 <b>${m.minToday}분</b> (목표 ${S.set.minutes}분) · 새 줄 ${m.day.new} · 복습 ${m.day.rev} · 장면 ${m.day.scn} · 말하기 ${m.day.spk}</li>
          <li>🧠 <b>24시간 뒤</b> 도움 없이 첫 응답 정답률: ${esc(fmtRate(m.ds.h24))}</li>
          <li>🧠 <b>7일 뒤</b> 도움 없이 첫 응답 정답률: ${esc(fmtRate(m.ds.d7))}</li>
          <li class="sub">그 밖의 간격(3일·14일 등): ${esc(fmtRate(m.ds.other))} · 최근 7일 지연 전체: ${esc(fmtRate(m.ds.recent))}</li>
          <li>⏲ 평균 응답 시간(소리 끝난 뒤): ${m.avgMs == null ? "–" : (m.avgMs / 1000).toFixed(1) + "초"} · 🆘 도움 사용 ${esc(fmtRate(m.helpRate))}</li>
          <li>📆 복습 빚: 오늘 due <b>${m.due}</b>줄${m.debt ? ` (예산 ${limits().rev}분을 넘는 ${m.debt}줄 ≈ ${m.debtMin}분)` : " (예산 안)"}</li>
          <li>🚿 새 줄 유량: 하루 <b>${m.flow.n}</b>줄 <small>(시간 기준 상한 ${m.newFlowCap}줄 · ${esc(m.flow.reason || "")})</small></li>
          <li>🔈 합성 음성 첫 응답 정답률: ${esc(fmtRate(m.tts))}</li>
          <li>🎬 원음(영상 임베드) 첫 응답 정답률: ${esc(fmtRate(m.orig))}${m.fbN ? ` · 원음을 못 불러와 합성으로 대체한 횟수 ${m.fbN}` : ""}</li>
          <li>🔁 전이: 이미 아는 틀·낱말로 된 새 줄 첫 응답 ${esc(fmtRate(m.tf))} · 그 밖의 새 줄 ${esc(fmtRate(m.ntf))}</li></ul>
        <h3>📋 주간 점검 (본 적 없는 줄)</h3>${ck.length ? `<ul>${ck.map((c) => `<li><span>${esc(c.date)}: 처음 들은 소리로 <b>${c.k}/${c.n}</b> = ${pc(c.p)} (95% 범위 약 ${pc(c.w[0])}~${pc(c.w[1])}, ±${Math.round(((c.w[1] - c.w[0]) / 2) * 100)}%p) · 원음 ${c.orig.n ? c.orig.k + "/" + c.orig.n : "–"} · 합성 ${c.tts.n ? c.tts.k + "/" + c.tts.n : "–"}${c.grp ? ` · 아는 말로 된 줄 ${c.grp.learned.k}/${c.grp.learned.n} · 새 줄 ${c.grp.fresh.k}/${c.grp.fresh.n}` : ""}</span></li>`).join("")}</ul><p class="pt">3지선다의 우연 정답은 33%예요. 12~20줄이라 작은 차이는 의미가 없어요.</p>` : `<p class="pt">아직 없어요. 20줄 넘게 배우면 일주일에 한 번 홈에 나타나요.</p>`}
        <h3>🔍 최근 자주 막힌 줄</h3><ul>${weak.map(li).join("") || "<li class='none'>없어요 👍</li>"}</ul>
        <h3>⚙️ 설정</h3>
        <div class="row small"><span>하루 시간</span>${[10, 15, 20, 30].map((v) => `<button class="b2 ${S.set.minutes === v ? "sel" : ""}" data-m="${v}">${v}분</button>`).join("")}</div>
        <div class="row small"><span>복습 예산</span>${[5, 7, 10].map((v) => `<button class="b2 ${S.set.revMin === v ? "sel" : ""}" data-r="${v}">${v}분</button>`).join("")}</div>
        <div class="row small"><button class="b2 ${S.set.showText ? "sel" : ""}" id="tx">📖 영어 글자 ${S.set.showText ? "보임" : "숨김"}</button><button class="b2 ${S.set.orig ? "sel" : ""}" id="og">🎬 원음(YouTube) ${S.set.orig ? "켬" : "끔"}</button></div>
        <p class="pt">원음은 YouTube 공식 임베드로 해당 구간만 재생해요(영상도 함께 보여요). 인터넷이 없거나 실패하면 합성 음성으로 대체하고 '원음 아님'으로 기록해요. 28일 코스 기록은 그대로 두고 읽기만 해요.</p>
        <div class="row"><button class="btn good" id="hm">처음으로</button></div></div>`, { t: "부모 화면", onBack: home });
      $("#hm").onclick = home;
      app.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => { S.set.minutes = +b.dataset.m; S.flow.adj = ""; save(); parent(); }));
      app.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => { S.set.revMin = +b.dataset.r; S.flow.adj = ""; save(); parent(); }));
      $("#tx").onclick = () => { S.set.showText = !S.set.showText; save(); parent(); }; $("#og").onclick = () => { S.set.orig = !S.set.orig; save(); parent(); };
    });
  }

  window.__fast = { showItemForTest: (l, md) => runItem(makeItem(l, { mode: md })), Orig, S, setNow(iso) { OFF = Date.parse(iso) - Date.now(); S.flow.adj = ""; }, today, home, save, rows: ROWS, ROW, LINES, dueLines, metrics, delayedStats, pickNew, startBlock, adjustFlow, diff, addD, nowMs, known, makeItem, altParts, koOptions, checkDue, limits, scene: sceneCandidates };
  home();
})();
