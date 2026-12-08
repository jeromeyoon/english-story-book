/* 날짜(Day)별 문장 외우기 — 듣고 따라 말하기 → 빈칸 → 순서 맞추기 → 한국어 보고 떠올리기, 그리고 간격 복습 */
(() => {
  const BASE = window.COURSE_BASE, KEY = "oq:" + window.COURSE_ID;
  const { speak, beep } = window.Sound;
  const app = document.getElementById("app"); app.classList.add("daily");
  const back = document.getElementById("back"), title = document.getElementById("title");

  // ---------- 저장 / 날짜 ----------
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } },
    set(o) { try { if (window.OQ) window.OQ.save(KEY, o); else localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} },
  };
  const iso = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const today = () => iso(new Date());
  const addDays = (s, n) => { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return iso(d); };
  const INTERVALS = [1, 3, 7, 14, 30];             // 복습 간격(일): 외운 뒤 1일, 3일, 7일, 14일, 30일
  const state = () => {
    const s = store.get(); s.sent = s.sent || {}; s.days = s.days || {}; s.log = s.log || [];
    // 레벨별 개편: 같은 뜻으로 바뀐 문장은 예전 id 의 기록을 새 id 가 이어 받아요 (예전 기록은 지우지 않음)
    const A = window.ID_ALIAS || {}; for (const o in A) { if (s.sent[o] && !s.sent[A[o]]) s.sent[A[o]] = s.sent[o]; }
    return s;
  };
  const streak = (log) => {
    const set = new Set(log); let d = today(); if (!set.has(d)) d = addDays(d, -1);
    let n = 0; while (set.has(d)) { n++; d = addDays(d, -1); } return n;
  };

  // ---------- 데이터 ----------
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const tokens = (en) => en.split(/\s+/).map((w) => w.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, "")).filter(Boolean);
  const ALL = DAYS.flatMap((D) => D.sentences.map((s, i) => ({ ...s, id: s.id || `d${D.day}s${i + 1}`, img: s.img || `d${D.day}-${i + 1}`, day: D.day, i, color: D.color, words: tokens(s.en) })));
  const SCENES = {}; DAYS.forEach((D) => (D.scenes || []).forEach((sc) => { SCENES[sc.id] = sc; }));   // 씬 교재: 씬 id → 씬
  const byDay = (n) => ALL.filter((x) => x.day === n);
  // 상황 카드 교재(D.unit 이 있는 교재): 카드 번호가 Day 번호 자리를 쓰되, 진행 기록은 "c<번호>" 키에 따로 저장해서
  // 예전 Day 기록(s.days[1..16], s.part)은 지우지 않고 그대로 둡니다. 문장 기록(s.sent·struggle·grew)은 문장 id 그대로 이어져요.
  // 레벨 교재(D.level 이 있는 교재): 카드 이름은 "Lv1 · 2", 진행 기록 키는 D.key("L1-2") — 개편 전 기록(c1~c7)과 섞이지 않아요
  const label = (D) => (D.level ? `Lv${D.level} · ${String(D.key).split("-")[1]}` : D.unit ? `${D.unit} ${D.day}` : `Day ${D.day}`);
  const pk = (D) => D.key || (D.unit ? "c" + D.day : D.day);
  const sentCls = (en) => { const n = en.split(/\s+/).length; return n > 15 ? " xl" : n > 9 ? " long" : ""; };   // 긴 문장은 글자를 조금 줄여 줄바꿈
  const MAXPART = 6;   // 한 판에 최대 6문장 (8문장 이하 카드는 한 번에, 더 많으면 균등하게 나눔)
  const partsOf = (n) => { const xs = byDay(n), k = xs.length <= 8 ? 1 : Math.ceil(xs.length / MAXPART), sz = Math.ceil(xs.length / k); return Array.from({ length: k }, (_, j) => xs.slice(j * sz, (j + 1) * sz)); };
  const stars = (n, max = 3) => "⭐".repeat(n) + "<span class='dim'>" + "☆".repeat(max - n) + "</span>";

  const scene = (x, cls = "") => !x.scene
    ? `<div class="scene ${cls} fb" style="--c:${x.color}"><span class="emo">${x.emoji}</span></div>`   // 그림 없는 문장: 이모지 카드
    : `<div class="scene ${cls}" style="--c:${x.color}"><span class="emo">${x.emoji}</span>` +
    `<img alt="" src="${BASE}img/story/${x.img}.jpg" onerror="this.parentNode.classList.add('fb');this.remove()"></div>`;
  const mimi = (mood = "") =>
    `<span class="pic mimi ${mood}${window.NO_MASCOT ? " fb" : ""}"><span class="emo">🐰</span>` +
    (window.NO_MASCOT ? "" : `<img alt="" src="${BASE}img/mimi${mood ? "-" + mood : ""}.png" onerror="this.parentNode.classList.add('fb');this.remove()">`) + `</span>`;

  // ---------- 화면 틀 ----------
  let backFn = null, timers = [], recCleanup = null;
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); };
  const show = (html, { t = window.COURSE.title, onBack = null } = {}) => {
    timers.forEach(clearTimeout); timers = []; if (window.Karaoke) window.Karaoke.stop(); if (recCleanup) { recCleanup(); recCleanup = null; }
    app.innerHTML = html; title.textContent = t; backFn = onBack;
    back.style.visibility = onBack ? "visible" : "hidden"; app.scrollTop = 0;
  };
  back.addEventListener("click", () => backFn && backFn());
  const on = (sel, fn) => app.querySelectorAll(sel).forEach((el) => el.addEventListener("click", () => fn(el)));
  // 한국어 뜻은 처음에는 숨기고 "뜻 보기"를 누르면 보여요 (영어를 먼저 보게)
  const koHide = (t) => `<p class="ko kohide"><button class="koreveal" type="button">🇰🇷 뜻 보기</button><span class="kotext" hidden>${esc(t)}</span></p>`;
  app.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest(".koreveal"); if (!b) return; b.parentNode.querySelector(".kotext").hidden = false; b.hidden = true; });
  const bar = (i, n) => `<div class="progress"><i style="width:${Math.round(i / n * 100)}%"></i></div>`;

  // ---------- 내 목소리 녹음해서 비교 (녹음은 기기 안에서만 잠깐 쓰고 저장·전송하지 않음) ----------
  const REC = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  const recHtml = () => REC ? `<div class="rec"><button class="btn" id="rec">🎙️ 내 목소리 녹음</button>
    <span id="recplay" hidden><button class="btn" id="mine">▶ 내 소리</button><button class="btn" id="orig">🔊 원래 소리</button></span>
    <span class="hint" id="recmsg"></span></div>` : "";
  function bindRec(x) {
    if (!REC || !app.querySelector("#rec")) return;
    let mr = null, stream = null, url = null, chunks = [];
    const mine = new Audio(), msg = (t) => { app.querySelector("#recmsg").textContent = t; };
    const stop = () => { try { if (mr && mr.state === "recording") mr.stop(); } catch (e) {} };
    recCleanup = () => { stop(); try { mine.pause(); } catch (e) {} if (stream) stream.getTracks().forEach((t) => t.stop()); if (url) URL.revokeObjectURL(url); };
    on("#rec", (btn) => {
      if (mr && mr.state === "recording") return stop();
      navigator.mediaDevices.getUserMedia({ audio: true }).then((s) => {
        stream = s; chunks = []; window.Sound.stop();
        mr = new MediaRecorder(s);
        mr.ondataavailable = (e) => e.data && e.data.size && chunks.push(e.data);
        mr.onstop = () => {
          s.getTracks().forEach((t) => t.stop()); btn.textContent = "🎙️ 다시 녹음";
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || "audio/mp4" })); mine.src = url;
          app.querySelector("#recplay").hidden = false; msg(""); const p = mine.play(); if (p && p.catch) p.catch(() => {});
        };
        mr.start(); btn.textContent = "⏹ 멈추기"; msg("말해 보세요…"); later(stop, 8000);
      }).catch(() => msg("마이크를 쓸 수 없어요. 설정에서 마이크를 허용해 주세요."));
    });
    on("#mine", () => { window.Sound.stop(); mine.currentTime = 0; const p = mine.play(); if (p && p.catch) p.catch(() => {}); });
    on("#orig", () => { try { mine.pause(); } catch (e) {} speak([x.en]); });
  }

  // ---------- 홈 ----------
  function home() {
    const s = state(), t = today();
    const due = ALL.filter((x) => s.sent[x.id] && s.sent[x.id].next <= t);
    const done = ALL.filter((x) => s.sent[x.id]).length, st = streak(s.log);
    const next = DAYS.find((D) => !s.days[pk(D)]);
    const week = [6, 5, 4, 3, 2, 1, 0].map((k) => addDays(t, -k)).map((d) => `<i class="${s.log.includes(d) ? "on" : ""}">${s.log.includes(d) ? "⭐" : "·"}</i>`).join("");
    show(`
      <section class="hero">${mimi()}<div class="hello"><h2>Today's Sentences</h2><p>오늘도 문장 ${done ? "친구가 " + done + "개 있어요" : "을 외워 봐요"} 🎈</p></div></section>
      <div class="streak"><span>🔥 ${st}일 연속</span><span class="week">${week}</span></div>
      ${grewBox(Object.values(s.grew || {}).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 4), "💪 내가 늘었어요! (전에는 어려웠던 문장)")}
      ${due.length ? `<button class="btn good big" id="rev" style="width:100%;margin-bottom:18px">🔁 복습하기 <small>${due.length}문장</small></button>` : ""}
      ${(window.LEVELS || [null]).map((L) => { const cards = DAYS.filter((D) => !L || D.level === L.lv); if (!cards.length) return "";
        const sc = cards.reduce((a, D) => a + ((s.days[pk(D)] || {}).stars ? 1 : 0), 0);
        return (L ? `<h3 class="lvh" data-lv="${L.lv}"><span class="lvb">Lv${L.lv}</span> ${esc(L.name)} <small>${esc(L.range)} · 카드 ${sc}/${cards.length} 완료</small></h3>` : "") + `<div class="grid units">
        ${cards.map((D) => { const k = pk(D), np = partsOf(D.day).length, got = (s.cparts || {})[k] || 0, known = byDay(D.day).filter((x) => s.sent[x.id]).length;
          return `
          <button class="card unit" data-d="${D.day}" style="--c:${D.color}">
            ${next && next.day === D.day ? '<em class="today">오늘 할 차례</em>' : ""}
            <span class="big-emoji">${D.emoji}</span>
            <b>${label(D)}</b><span>${D.title}</span><small>${D.ko} · 문장 ${D.sentences.length}개${np > 1 ? " · " + np + "묶음" : ""}</small>
            <span class="stars">${stars((s.days[k] || {}).stars || 0)}</span>
            ${np > 1 && got && !(s.days[k] || {}).stars ? `<small>묶음 ${got}/${np} 완료</small>` : ""}
            ${D.unit && known ? `<small>🧠 외운 문장 ${known}/${D.sentences.length}</small>` : ""}
            ${s.part && s.part[k] && !(s.days[k] || {}).stars ? `<small>▶ 하던 중 ${Math.round(s.part[k].done / s.part[k].total * 100)}%</small>` : ""}
          </button>`; }).join("")}
      </div>`; }).join("")}
      `, { onBack: () => { location.href = window.HOME_URL || "index.html"; } });
    bindGrew(Object.values(s.grew || {}).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 4));
    on("[data-d]", (el) => { const n = +el.dataset.d, D = DAYS.find((d) => d.day === n), got = (state().cparts || {})[pk(D)] || 0, np = partsOf(n).length; startDay(n, got < np ? got : 0); });
    const r = app.querySelector("#rev"); if (r) r.addEventListener("click", () => startReview(due));
  }

  // ---------- 내가 늘었어요: 전에 틀렸던 것을 나중에 한 번에 맞히면 기록해 줘요 ----------
  const keyOf = (x) => x && x.id, textOf = (x) => ({ en: x.en, ko: x.ko });
  const noteMiss = (x, sid) => { const k = keyOf(x); if (!k) return; const s = state(); s.struggle = s.struggle || {}; s.struggle[k] = { sid, ...textOf(x) }; store.set(s); };
  const noteClean = (x, sid) => {
    const k = keyOf(x), s = state(); if (!k || !s.struggle || !s.struggle[k] || s.struggle[k].sid === sid) return null;
    const g = { ...textOf(x), date: iso(new Date()) }; s.grew = s.grew || {}; s.grew[k] = g; delete s.struggle[k]; store.set(s); return g;
  };
  const grewBox = (list, head) => list.length ? `<div class="grew"><h3>${head}</h3>${list.map((g, n) => `<button class="listen" data-g="${n}">🔊 ${esc(g.en)} <small>${esc(g.ko)}</small></button>`).join("")}</div>` : "";
  const bindGrew = (list) => on("[data-g]", (el) => speak([list[+el.dataset.g].en]));

  // ---------- 단계 실행기 ----------
  // steps: [{ f: 화면함수(x, ctx), x }] — 각 화면은 끝나면 ctx.next() 를, 틀리면 ctx.miss() 를 부릅니다.
  function run(steps, name, onDone, hook) {
    let i = 0, mist = 0, stepMiss = 0; const sid = Date.now(), grew = [], missed = new Set();
    const ctx = { miss() { mist++; stepMiss++; noteMiss(steps[i].x, sid); missed.add(keyOf(steps[i].x)); },
      next() { if (!stepMiss && steps[i].f !== sListen && steps[i].f !== sScene) { const g = noteClean(steps[i].x, sid); if (g) grew.push(g); } if (hook) hook(steps[i], i + 1, steps.length, missed); stepMiss = 0; i++; go(); },
      pos: () => [i, steps.length], back: () => home() };
    function go() { if (i >= steps.length) return onDone(mist, grew, missed); steps[i].f(steps[i].x, ctx); }
    go();
  }

  // 0) 씬 읽기(씬 교재): 그림 1장 위에 두고, 그 씬의 이어지는 문장들을 차례로 듣고 읽어요 (문장을 누르면 그 문장만 들려요)
  function sScene(g, ctx) {
    const [i, tot] = ctx.pos(), xs = g.sentences;
    show(`${bar(i, tot)}<div class="book">${scene(g, "big")}
      <div class="step">🎬 장면 ${esc(g.title)} <small class="hint">(문장을 누르면 소리가 나요)</small></div>
      <div class="review">${xs.map((x, k) => `<button class="listen" data-k="${k}">🔊 ${esc(x.en)}${x.time ? ` <span class="vtime">▶ ${esc(x.time)}</span>` : ""} <small>${esc(x.ko)}</small></button>`).join("")}</div>
      <div class="opts"><button class="btn" id="all">▶ 처음부터 이어서 듣기</button><button class="btn good big" id="nx">다음 ▶</button></div></div>`, { t: name0(), onBack: ctx.back });
    on("[data-k]", (el) => speak([xs[+el.dataset.k].en]));
    on("#all", () => speak(xs.map((x) => x.en)));
    on("#nx", () => ctx.next());
    later(() => speak(xs.map((x) => x.en)), 300);
  }

  // 1) 함께 읽기: 소리를 들으며 단어가 하나씩 켜져요 · 단어를 누르면 그 단어 소리가 나요
  let hlOn = true;   // 단어 따라가기 (끄면 혼자 읽기 연습)
  const words = (en) => en.split(/\s+/).filter(Boolean);
  const cleanW = (w) => w.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, "");
  function sListen(x, ctx) {
    let n = 0; const [i, tot] = ctx.pos(), need = x.words.length > 14 ? 1 : 2;   // 아주 긴 문장은 한 번만 따라 말해요
    show(`${bar(i, tot)}<div class="book">${scene(x, "big")}
      <div class="step">① 함께 읽어요 <small class="hint">(단어를 누르면 소리가 나요)</small>${x.time ? `<span class="vtime" title="영상에서 나오는 대략의 시간">▶ 영상 ${esc(x.time)}</span>` : ""}</div>
      <p class="sent${sentCls(x.en)}" id="rd">${words(x.en).map((w) => `<button class="w" type="button" data-w="${esc(cleanW(w))}">${esc(w)}</button>`).join(" ")}</p>${koHide(x.ko)}
      <div class="opts"><button class="btn" id="p1">🔊 듣기</button><button class="btn" id="p2">🐢 천천히</button><button class="btn" id="hl">${hlOn ? "✨ 따라가기 켜짐" : "🙈 따라가기 꺼짐"}</button></div>
      ${recHtml()}
      <div class="opts"><button class="btn good big" id="said">따라 말했어요 <small id="n">0/${need}</small></button></div></div>`, { t: name0(), onBack: ctx.back });
    const box = app.querySelector("#rd"), hear = () => window.Karaoke.say(box, x.en, "", hlOn);
    on("#p1", hear); on("#p2", () => window.Karaoke.say(box, x.en, "slow", hlOn));
    on("#hl", (b) => { hlOn = !hlOn; b.textContent = hlOn ? "✨ 따라가기 켜짐" : "🙈 따라가기 꺼짐"; });
    on(".w", (b) => { window.Karaoke.stop(); speak([b.dataset.w]); });
    on("#said", () => { if (n >= need) return; n++; app.querySelector("#n").textContent = n + "/" + need; beep(true); if (n >= need) later(() => ctx.next(), 350); else hear(); });
    later(hear, 250); bindRec(x);
  }

  // 2) 빈칸 채우기
  function sBlank(x, ctx) {
    const [i, tot] = ctx.pos();
    const cand = x.words.map((w, k) => ({ w, k })).filter((o) => o.k > 0 && o.w.length >= 3);
    const pick = (cand.length ? cand : x.words.map((w, k) => ({ w, k }))).reduce((a, b) => (b.w.length > a.w.length ? b : a));
    const pool = [...new Set(ALL.flatMap((y) => y.words).filter((w) => w.length >= 3 && w.toLowerCase() !== pick.w.toLowerCase()).map((w) => w.toLowerCase()))];
    const opts = shuffle([pick.w, ...shuffle(pool).slice(0, 2)]);
    const parts = x.words.map((w, k) => (k === pick.k ? `<mark id="m">____</mark>` : esc(w))).join(" ");
    show(`${bar(i, tot)}<div class="book">${scene(x, "big")}
      <div class="step">② 빈칸에 알맞은 말은?</div>
      <p class="sent${sentCls(x.en)}">${parts}.</p>${koHide(x.ko)}
      <div class="opts">${opts.map((o) => `<button class="opt" data-w="${esc(o)}">${esc(o)}</button>`).join("")}</div>
      <div class="opts"><button class="btn big" id="nx" hidden>다음 ▶</button></div></div>`, { t: name0(), onBack: ctx.back });
    let solved = false;
    on(".opt", (el) => {
      if (solved) return; const w = el.dataset.w;
      if (w.toLowerCase() === pick.w.toLowerCase()) {
        solved = true; el.classList.add("good"); beep(true);
        const m = app.querySelector("#m"); m.textContent = pick.w; m.className = "right-ans";
        speak([x.en]); app.querySelector("#nx").hidden = false;
      } else { ctx.miss(); el.classList.add("bad"); beep(false); speak([w]); }
    });
    on("#nx", () => ctx.next());
  }
  const name0 = () => title.textContent;

  // 3) 순서 맞추기: 8단어 이하는 낱말 하나씩, 더 긴 문장은 덩어리(쉼표·2~4단어) 단위로 맞춰요
  const chunksOf = (x) => {
    const N = x.words.length; if (N <= 8) return x.words.map((w) => w);
    const sz = N <= 12 ? 2 : N <= 16 ? 3 : 4, raw = x.en.split(/\s+/).filter((t) => cleanW(t)), segs = []; let cur = [];
    raw.forEach((t) => { cur.push(cleanW(t)); if (/,$/.test(t)) { segs.push(cur); cur = []; } }); if (cur.length) segs.push(cur);
    let pieces = [];
    segs.forEach((sg) => { const n = Math.ceil(sg.length / sz); let at = 0; for (let j = 0; j < n; j++) { const len = Math.floor(sg.length / n) + (j < sg.length % n ? 1 : 0); pieces.push(sg.slice(at, at + len)); at += len; } });
    for (let j = 0; j < pieces.length; j++) if (pieces[j].length === 1 && pieces.length > 1) {   // 낱말 하나짜리 덩어리는 옆 덩어리와 합쳐요
      const t = j + 1 < pieces.length ? j + 1 : j - 1, a = Math.min(j, t), b = Math.max(j, t);
      if (pieces[a].length + pieces[b].length <= sz + 1) { pieces.splice(a, 2, pieces[a].concat(pieces[b])); j = Math.max(-1, a - 1); }
    }
    return pieces.map((p) => p.join(" "));
  };
  function sOrder(x, ctx) {
    const [i, tot] = ctx.pos();
    const units = chunksOf(x), chunk = units.length !== x.words.length;
    let bank = units.map((w, k) => ({ w, k })), put = [], wrong = 0, over = false;
    for (let t = 0; t < 8; t++) { const sh = shuffle(bank); bank = sh; if (sh.map((o) => o.k).join() !== units.map((_, k) => k).join()) break; }
    show(`${bar(i, tot)}<div class="book">${scene(x, "big")}
      <div class="step">③ 순서대로 ${chunk ? "덩어리를" : "말을"} 눌러요${chunk ? ' <small class="hint">(긴 문장은 덩어리로 맞춰요)</small>' : ""}</div>
      ${koHide(x.ko)}
      <div class="slots${chunk ? " chunk" : ""}" id="slots"></div><div class="bank${chunk ? " chunk" : ""}" id="bank"></div>
      <div class="opts"><button class="btn big" id="nx" hidden>다음 ▶</button></div></div>`, { t: name0(), onBack: ctx.back });
    const draw = () => {
      app.querySelector("#slots").innerHTML = put.map((o, j) => `<button class="chip" data-j="${j}">${esc(o.w)}</button>`).join("") || `<span class="ph">여기에 순서대로</span>`;
      app.querySelector("#bank").innerHTML = bank.map((o, j) => `<button class="chip bk" data-b="${j}">${esc(o.w)}</button>`).join("");
      on("[data-b]", (el) => { if (over) return; const o = bank.splice(+el.dataset.b, 1)[0]; put.push(o); speak(o.w.split(" ")); draw(); if (!bank.length) check(); });
      on("[data-j]", (el) => { if (over) return; bank.push(put.splice(+el.dataset.j, 1)[0]); draw(); });
    };
    const finish = () => { over = true; const sl = app.querySelector("#slots"); sl.classList.add("ok"); beep(true); speak([x.en]); app.querySelector("#nx").hidden = false; };
    const check = () => {
      if (put.every((o, j) => o.k === j)) return finish();
      ctx.miss(); wrong++; beep(false); const sl = app.querySelector("#slots"); sl.classList.add("shake");
      later(() => {
        if (wrong >= 3) { put = units.map((w, k) => ({ w, k })); bank = []; draw(); finish(); }
        else { bank = put.concat(bank); put = []; draw(); }
      }, 600);
    };
    draw(); on("#nx", () => ctx.next());
  }

  // 4) 한국어 보고 떠올리기 (스스로 확인) — 복습에서도 사용
  function sRecall(x, ctx, review) {
    const [i, tot] = ctx.pos();
    show(`${bar(i, tot)}<div class="book">${scene(x, "big")}
      <div class="step">${review ? "🔁 복습" : "④ 영어로 말해 봐요"}</div>
      <p class="sent ko-big">${esc(x.ko)}</p>
      <p class="sent${sentCls(x.en)}" id="en" hidden>${esc(x.en)}</p>
      <div class="opts" id="a1"><button class="btn big" id="show">🔍 정답 보기</button></div>
      <div class="opts" id="a2" hidden><button class="btn good big" id="ok">😊 말했어요!</button><button class="btn big" id="again">🔁 다시 해 볼래요</button></div>
      <div id="recwrap" hidden>${recHtml()}</div></div>`, { t: name0(), onBack: ctx.back });
    on("#show", () => { app.querySelector("#en").hidden = false; app.querySelector("#a1").hidden = true; app.querySelector("#a2").hidden = false; app.querySelector("#recwrap").hidden = false; speak([x.en]); });
    on("#ok", () => { beep(true); ctx.next(); });
    bindRec(x);
    on("#again", () => { ctx.miss(); app.querySelector("#en").hidden = true; app.querySelector("#a1").hidden = false; app.querySelector("#a2").hidden = true; });
  }

  // 5) 단어 바꿔서 말하기 (문장 틀 응용: square → circle ...)
  function sSwap(x, ctx) {
    const [i, tot] = ctx.pos(), sw = x.swap[0], opts = [{ w: sw.w, ko: sw.ko, e: sw.e }, ...sw.alts], seen = new Set([0]);
    const re = new RegExp("\\b" + sw.w + "\\b", "i");
    const line = (o) => esc(x.en).replace(re, `<mark>${esc(o.w)}</mark>`);
    show(`${bar(i, tot)}<div class="book"><div class="scene big fb" style="--c:${x.color}"><span class="emo" id="swe">${sw.e}</span></div>
      <div class="step">⑤ 말을 바꿔서 말해요</div>
      <p class="sent" id="sw">${line(opts[0])}</p>
      <div class="opts">${opts.map((o, k) => `<button class="chip" data-i="${k}">${o.e} ${esc(o.w)}<small>${esc(o.ko)}</small></button>`).join("")}</div>
      <div class="opts"><button class="btn big" id="nx" hidden>다음 ▶</button></div></div>`, { t: name0(), onBack: ctx.back });
    on("[data-i]", (el) => {
      const k = +el.dataset.i, o = opts[k]; seen.add(k);
      app.querySelector("#sw").innerHTML = line(o); app.querySelector("#swe").textContent = o.e;
      speak([x.en.replace(re, o.w)]); beep(true);
      if (seen.size === opts.length) app.querySelector("#nx").hidden = false;
    });
    on("#nx", () => ctx.next());
  }

  // ---------- Day 학습 ----------
  function startDay(n, p = 0) {
    const D = DAYS.find((d) => d.day === n), parts = partsOf(n), xs = parts[p], key = pk(D), name = `${label(D)} · ${D.title}` + (parts.length > 1 ? ` (${p + 1}/${parts.length})` : "");
    // 오늘의 한 판(약 5분) = 듣기 → 순서 맞추기 → 떠올리기. 더 하고 싶으면 마지막에 빈칸 · 바꿔 말하기
    // 상황 카드는 미니 퀴즈(빈칸)를 본 흐름에 넣어요: 듣기 → 순서 맞추기 → 빈칸 → 떠올리기
    const blanks = xs.map((x) => ({ f: sBlank, x }));
    // 씬 교재: 먼저 씬(그림 1장 + 이어지는 문장들)을 읽고 시작해요
    const scn = [], seen = new Set(); xs.forEach((x) => { if (x.sceneId && !seen.has(x.sceneId)) { seen.add(x.sceneId); scn.push({ f: sScene, x: { id: "scene:" + x.sceneId, title: SCENES[x.sceneId].title, scene: x.scene, img: x.img, emoji: x.emoji, color: x.color, sentences: xs.filter((y) => y.sceneId === x.sceneId) } }); } });
    const steps = [...scn, ...xs.map((x) => ({ f: sListen, x })), ...xs.map((x) => ({ f: sOrder, x })), ...(D.unit ? blanks : []), ...xs.map((x) => ({ f: sRecall, x }))];
    const extra = [...(D.unit ? [] : blanks), ...xs.filter((x) => x.swap).map((x) => ({ f: sSwap, x }))];
    title.textContent = name;
    // 한 문장을 끝낼 때마다(떠올리기 단계) 바로 저장: Day 중간에 닫아도 푼 문장은 복습에 남아요
    const hook = (step, done, total, missed) => {
      const s = state(), t = today(), x = step.x; s.part = s.part || {};
      if (step.f === sRecall && (!s.sent[x.id] || missed.has(x.id))) s.sent[x.id] = { box: 1, next: addDays(t, INTERVALS[0]) };
      s.part[key] = { done, total, date: t, p };
      if (!s.log.includes(t)) s.log.push(t);
      store.set(s);
    };
    run(steps, name, (mist, grew, missed) => {
      const s = state(), t = today(), st = 3; if (s.part) delete s.part[key];   // 틀린 횟수로 별을 깎지 않아요: 끝까지 하면 별 3개
      xs.forEach((x) => { if (!s.sent[x.id] || missed.has(x.id)) s.sent[x.id] = { box: 1, next: addDays(t, INTERVALS[0]) }; });   // 틀린 문장은 내일 다시 복습
      s.cparts = s.cparts || {}; s.cparts[key] = Math.max(s.cparts[key] || 0, p + 1);
      if (p + 1 >= parts.length) s.days[key] = { stars: Math.max((s.days[key] || {}).stars || 0, st), date: t };   // 카드의 모든 묶음을 끝내면 별 3개
      if (!s.log.includes(t)) s.log.push(t);
      store.set(s); finishDay(D, xs, st, grew, extra, name, p, parts.length);
    }, hook);
  }

  function finishDay(D, xs, st, grew = [], extra = [], name = "", p = 0, np = 1) {
    const nextD = DAYS.find((d) => d.day === D.day + 1), hasPart = p + 1 < np, hasNext = !hasPart && !!nextD;
    show(`<div class="result">${mimi("happy")}<h2>Great job!</h2><div class="bigstars">${stars(st)}</div>
      <p>오늘의 문장을 외웠어요! 내일 다시 만나요 🌙</p>
      ${grewBox(grew, "💪 전에는 헷갈렸는데 이번엔 해냈어요!")}
      <div class="review">${xs.map((x) => `<button class="listen" data-s="${x.id}">🔊 ${esc(x.en)} <small>${esc(x.ko)}</small></button>`).join("")}</div>
      ${extra.length ? `<div class="opts"><button class="btn big" id="more" style="background:#4b6bfb;box-shadow:0 5px 0 #3149c4">🎮 더 해 볼까요? <small>빈칸 · 바꿔 말하기</small></button></div>` : ""}
      <div class="opts"><button class="btn big" id="h">🏠 처음으로</button>${hasPart ? `<button class="btn good big" id="n">다음 묶음 ▶</button>` : hasNext ? `<button class="btn good big" id="n">${label(nextD)} ▶</button>` : ""}</div></div>`, { t: label(D), onBack: home });
    bindGrew(grew); on("[data-s]", (el) => speak([ALL.find((y) => y.id === el.dataset.s).en]));
    on("#more", () => run(extra, name, (m, g, missed) => {
      const s = state(), t = today(); xs.forEach((x) => { if (missed.has(x.id)) s.sent[x.id] = { box: 1, next: addDays(t, INTERVALS[0]) }; });
      store.set(s); finishDay(D, xs, 3, g, [], name, p, np);
    }));
    on("#h", home); const nb = app.querySelector("#n"); if (nb) nb.addEventListener("click", () => (hasPart ? startDay(D.day, p + 1) : startDay(D.day + 1)));
  }

  // ---------- 복습 ----------
  function startReview(due) {
    const list = shuffle(due).slice(0, 6), results = {};
    const steps = list.map((x) => ({ f: (xx, ctx) => sRecall(xx, { ...ctx, miss: () => { results[xx.id] = false; ctx.miss(); } }, true), x }));
    run(steps, "복습", (mist, grew) => {
      const s = state(), t = today();
      list.forEach((x) => {
        const r = s.sent[x.id]; if (!r) return;
        if (results[x.id] === false) { r.box = 1; r.next = addDays(t, INTERVALS[0]); }
        else { r.box = Math.min((r.box || 1) + 1, INTERVALS.length); r.next = addDays(t, INTERVALS[r.box - 1]); }
      });
      if (!s.log.includes(t)) s.log.push(t);
      store.set(s);
      show(`<div class="result">${mimi("happy")}<h2>복습 끝!</h2><p>${list.length}문장을 다시 봤어요 👏</p>${grewBox(grew, "💪 전에는 헷갈렸는데 이번엔 해냈어요!")}
        <div class="opts"><button class="btn good big" id="h">🏠 처음으로</button></div></div>`, { t: "복습", onBack: home });
      bindGrew(grew); on("#h", home);
    });
  }

  home();
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
