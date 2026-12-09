/* JJ and Mikey · BACKROOMS v3.1 학습 (설계: docs/jjmikey-v3-plan.md)
   문장부터 시작하는 2번 주고받기 대화 · 상황별 문장 사다리 · 역할 고르기/바꾸기 · 힌트 H1~H4 · 누적 복습 · 부모 요약 · 말하기 1단계(소리 감지 + 아이 점검 + 부모 확인) · 7일마다 점검(20줄)
   기록은 localStorage "oq:jjmikey-backrooms-v31" (persist.js 로 저장, 예전 7일 코스 기록과 키가 달라요). 영상 시간은 화면에 표시하지 않아요. */
(() => {
  "use strict";
  const B = window.BK31, BASE = window.COURSE_BASE, KEY = "oq:" + window.COURSE_ID;
  const app = document.getElementById("app"), back = document.getElementById("back"), title = document.getElementById("title");
  app.classList.add("wk");
  const SIT = {}; B.sits.forEach((s) => { SIT[s.id] = s; });
  const LBY = {}, ALLD = Object.keys(B.dialogs);
  ALLD.forEach((k) => { const d = B.dialogs[k]; d.k = k; d.lines.forEach((l, i) => { l.d = k; l.i = i; l.s = d.s; l.lv = d.lv; LBY[l.id] = l; }); });
  Object.keys(B.lv4).forEach((s) => B.lv4[s].forEach((l, i) => { l.who = ""; l.d = "L4-" + s; l.i = i; l.s = s; l.lv = 4; LBY[l.id] = l; }));
  B.check.forEach((l, i) => { l.who = ""; l.d = "CK"; l.i = i; l.s = ""; l.lv = 4; LBY[l.id] = l; });
  const DAYS = {}; B.days.forEach((d) => { DAYS[d.n] = d; });
  const NAME = { J: "JJ", M: "Mikey" }, OTHER = { J: "M", M: "J" };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (s) => app.querySelector(s);
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const iso = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");

  // ---------- 저장 ----------
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } },
    set(o) { try { if (window.OQ) window.OQ.save(KEY, o); else localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} },
  };
  const S = store.get();
  ["lines", "days", "lad", "check", "set"].forEach((k) => { S[k] = S[k] || {}; });
  ["pending", "skip"].forEach((k) => { S[k] = S[k] || []; });
  S.v = 2;
  const save = () => store.set(S);
  const R = (id) => (S.lines[id] = S.lines[id] || { best: 0, star: 0, weak: false, mean: false, again: false, hist: [], last: 0 });
  const doneDays = () => Object.keys(S.days).filter((d) => S.days[d].done).length;

  // ---------- 소리 ----------
  const WA = new Set(window.V31_AUDIO_KEYS || []), OA = new Set(window.AUDIO_KEYS || []), TM = window.V31_TIMINGS || {};
  const player = new Audio(); player.preload = "auto";
  let ptok = 0, unlocked = false, voice = null;
  const unlock = () => {
    if (unlocked) return; unlocked = true;
    try { player.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA="; const p = player.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
  };
  ["pointerdown", "touchend", "click"].forEach((ev) => document.addEventListener(ev, unlock, { capture: true, passive: true }));
  if (window.speechSynthesis) { const pv = () => { const vs = speechSynthesis.getVoices(); voice = vs.find((v) => /en[-_]US/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null; }; pv(); speechSynthesis.onvoiceschanged = pv; }
  const lineKey = (l) => (l.who === "J" ? "jj_" : l.who === "M" ? "mikey_" : "") + slug(l.en);
  const srcOf = (text, who) => {
    const k = slug(text), wk = who ? (who === "J" ? "jj_" : "mikey_") + k : "";
    if (wk && WA.has(wk)) return BASE + "v31-audio/" + wk + ".m4a";
    if (WA.has(k)) return BASE + "v31-audio/" + k + ".m4a";
    if (OA.has(k)) return BASE + "audio/" + k + ".m4a";
    return null;
  };
  const stopAudio = () => { ptok++; try { player.onended = player.onerror = null; player.pause(); } catch (e) {} try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} };
  // play(문장, 말한 사람 J|M|"", { until: 초, rate }) → 끝나면 resolve (화면이 바뀌어 멈추면 resolve 안 해요)
  const play = (text, who, o = {}) => new Promise((res) => {
    const my = ++ptok, k = srcOf(text, who); let iv = null;
    const fin = () => { if (iv) clearInterval(iv); if (my === ptok) res(); };
    const tts = () => {
      if (!window.speechSynthesis) return fin();
      const u = new SpeechSynthesisUtterance(o.until ? text.split(/\s+/).slice(0, 2).join(" ") : text); u.lang = "en-US"; u.rate = o.rate ? 0.55 : 0.8; if (voice) u.voice = voice;
      u.onend = u.onerror = fin; speechSynthesis.speak(u);
    };
    if (!k) return tts();
    player.onended = fin; player.onerror = tts; player.src = k; player.playbackRate = o.rate || 1;
    const p = player.play(); if (p && p.catch) p.catch(tts);
    if (o.until) iv = setInterval(() => { if (my !== ptok) return clearInterval(iv); if (player.currentTime >= o.until) { clearInterval(iv); try { player.pause(); } catch (e) {} fin(); } }, 25);
  });
  const h2Until = (l) => { const T = TM[lineKey(l)]; return T && l.h2 && T[l.h2 - 1] ? T[l.h2 - 1][1] + 0.1 : 0; };
    const ding = () => {
    try {
      const c = ding.c || (ding.c = new (window.AudioContext || window.webkitAudioContext)()); const t = c.currentTime;
      [660, 880].forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.value = f; o.connect(g); g.connect(c.destination); g.gain.setValueAtTime(0.0001, t + i * 0.12); g.gain.exponentialRampToValueAtTime(0.12, t + i * 0.12 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.12 + 0.3); o.start(t + i * 0.12); o.stop(t + i * 0.12 + 0.32); });
    } catch (e) {}
    return new Promise((r) => setTimeout(r, 420));
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  // ---------- 화면 틀 ----------
  let scr = 0, backFn = null, mic = null, D = null;
  const show = (html, { t = window.COURSE.title, onBack = null, cls = "" } = {}) => {
    scr++; stopAudio(); if (mic) { mic.cancel(); mic = null; }
    app.className = "wk " + cls; app.innerHTML = html; title.textContent = t; backFn = onBack; back.style.visibility = onBack ? "visible" : "hidden"; app.scrollTop = 0; return scr;
  };
  back.onclick = () => { if (backFn) backFn(); };
  const art = (sc, cls = "") => {
    const src = BASE + B.artDir + sc.art + ".jpg", ph = `<div class="ph"><span>${sc.emoji}</span></div>`;
    return `<div class="art ${cls}">${ph}<img alt="" src="${src}" onerror="this.remove()" onload="this.parentNode.classList.add('ok')"></div>`;
  };
  const avatar = (who, big) => `<span class="av ${who}${big ? " big" : ""}">${who === "J" ? "JJ" : "M"}</span>`;
  const dots = (i) => [0, 1, 2, 3].map((k) => (k === i ? "●" : "○")).join("");
  const stars = (n) => { const f = Math.floor(n), h = n - f >= 0.5; return "⭐".repeat(f) + (h ? "✨" : ""); };

  // ---------- 한 번 말해 보기(모든 활동의 바탕) ----------
  // cfg: { sc, who, ic, iconMode(full|faint|none), dot, en, ko, words(말해야 할 단어 수), label, hint: ()=>Promise, model: (rate)=>Promise, stop, listenOnly, done(res) }
  // res: { r: full|part|none, short, retried, meaning, ms }
  function turn(cfg) {
    const need = cfg.words, minMs = need <= 1 ? 400 : Math.round(need * 350);
    const me = show(`<div class="turn">
      <div class="top2">${cfg.who ? avatar(cfg.who) : ""}<b>${esc(cfg.label || "")}</b></div>
      ${cfg.sc ? art(cfg.sc) : ""}
      <div class="ic ${cfg.iconMode || "full"}">${esc(cfg.ic || "")}</div>
      ${cfg.dot >= 0 && cfg.dot != null ? `<div class="dots">${dots(cfg.dot)}</div>` : ""}
      <div class="txt" id="txt" hidden>${esc(cfg.en || "")}<small>${esc(cfg.ko || "")}</small></div>
      <div class="st" id="st">🎧 잘 들어요</div><div class="meter"><i id="bar"></i></div>
      <div class="row tools"><button class="b2" id="again">🔊 다시 듣기</button><button class="b2" id="slow">🐢 천천히</button>${cfg.en ? `<button class="b2" id="tx">📖 글자</button><button class="b2" id="ko">🇰🇷 뜻</button>` : ""}</div>
      <div class="row" id="speakRow" hidden><button class="btn good" id="done">✋ 다 했어요</button></div>
      <div class="row check" id="check" hidden>${cfg.listenOnly ? `<button class="btn good" data-r="full">👍 따라 했어요</button>` :
        `<button class="btn good" data-r="full">😀 다 말했어요</button><button class="btn" data-r="part">🙂 조금 말했어요</button><button class="btn soft" data-r="none">🤔 못 했어요</button>`}</div>
      ${cfg.stop ? `<button class="link" id="stop">오늘은 여기까지</button>` : ""}
    </div>`, { t: cfg.title || window.COURSE.title, onBack: cfg.onBack || null });
    const st = $("#st"), bar = $("#bar"), chk = $("#check"), sp = $("#speakRow");
    let shown = !!S.set.showText, meaning = false, retried = false, short = false, last = null, micOn = false, busy = false;
    const alive = () => me === scr;
    const txt = $("#txt"); const setTxt = () => { txt.hidden = !shown && !meaning; txt.querySelector("small").style.display = meaning ? "block" : "none"; };
    setTxt();
    const stopMic = () => { if (mic) { mic.cancel(); mic = null; } };
    function toCheck(s) {
      if (!alive()) return; stopMic(); last = s; sp.hidden = true;
      const mumble = s && s.bursts <= 1 && s.voiced >= 3000 && need >= 3;
      short = micOn && (!s || s.voiced < minMs || mumble); bar.style.width = "0";
      st.textContent = short ? "소리가 조금 작았어요 🐭 괜찮으면 아래를 눌러요" : "어땠어요?"; chk.hidden = false;
    }
    function listen() {
      if (!alive()) return; chk.hidden = true; sp.hidden = false;
      if (!(window.Talk && Talk.OK)) { micOn = false; return toCheck(null); }
      st.textContent = "🎤 말해 보세요!"; micOn = true;
      mic = Talk.listen({ timeout: 9000, onLevel: (v) => { bar.style.width = Math.round(v * 100) + "%"; }, onHeard: (s) => toCheck(s), onNone: (s) => toCheck(s), onFail: () => { micOn = false; toCheck(null); } });
    }
    const hear = async (fn) => {
      if (busy) return; busy = true; stopMic(); chk.hidden = true; sp.hidden = true; st.textContent = "🎧 잘 들어요"; bar.style.width = "0";
      try { await fn(); } catch (e) {}
      busy = false; if (alive()) { await wait(250); if (alive()) listen(); }
    };
    $("#again").onclick = () => hear(() => (cfg.model ? cfg.model(0) : Promise.resolve()));
    $("#slow").onclick = () => hear(() => (cfg.model ? cfg.model(0.7) : Promise.resolve()));
    if ($("#tx")) $("#tx").onclick = () => { shown = !shown; S.set.showText = shown; save(); setTxt(); };
    if ($("#ko")) $("#ko").onclick = () => { meaning = !meaning; setTxt(); };
    $("#done").onclick = () => { if (micOn && mic) { const m = mic; m.cancel(); mic = null; toCheck({ voiced: 0, bursts: 0, ms: 0, early: true }); } else toCheck(null); };
    if ($("#stop")) $("#stop").onclick = () => { stopAudio(); stopMic(); cfg.stop(); };
    chk.onclick = (e) => {
      const b = e.target.closest("button[data-r]"); if (!b || !alive()) return; const r = b.dataset.r;
      if (r === "full" && short && !retried && !cfg.listenOnly) { retried = true; st.textContent = "한 번 더 해 볼까요? 🎤"; hear(() => Promise.resolve()); return; }   // 소리가 짧으면 한 번 더 (불이익 없음)
      stopAudio(); stopMic();
      cfg.done({ r, short: r === "full" && short, retried, meaning, ms: last ? last.voiced : 0, micOn });
    };
    hear(() => (cfg.hint ? cfg.hint() : Promise.resolve()));
    return me;
  }

  // ---------- 줄 연습 (H1~H4) ----------
  const fixStage = (l, s) => (s === 2 && !l.h2 ? 3 : s);
  const lower = (l, s) => { let n = s - 1; if (n === 2 && !l.h2) n = 1; return Math.max(1, n); };
  const STAGE_LABEL = { 1: "🎧 듣고 따라 말해요", 2: "🎵 첫 소리만 듣고 이어서!", 3: "💬 앞 줄을 듣고 말해요", 4: "🖼️ 그림만 보고 말해요" };
  const sitOf = (l) => SIT[l.s] || null;
  // 앞 상대 줄 소리: 같은 대화의 바로 앞 줄 (첫 줄이면 딩만)
  function hint3(l, flowPrev) {
    return (async () => {
      await ding();
      if (flowPrev) return;   // 대화 흐름에서 방금 상대 줄이 나왔어요
      const dl = B.dialogs[l.d], p = dl && l.i > 0 ? dl.lines[l.i - 1] : null;
      if (p) await play(p.en, p.who);
    })();
  }
  function drill(l, start, o, done) {
    const rec = R(l.id), sc = sitOf(l), max = o.maxTries || 3; let stage = fixStage(l, start), tries = 0, consec = 0, mean = false, first = null;
    const stopFn = o.stop ? () => o.stop(l) : null, who = l.who || "";
    const finish = (r) => { rec.last = D ? D.day : rec.last; rec.hist.push(r === "full" ? "f" : r === "part" ? "p" : "n"); if (rec.hist.length > 8) rec.hist.shift(); D && D.touched.add(l.id); save(); done({ r, first, stage }); };
    const run = () => {
      tries++; const words = stage === 2 ? Math.max(1, l.words - l.h2) : l.words;
      turn({
        sc, who, ic: sc ? sc.emoji : "", iconMode: stage === 4 ? "faint" : "full", dot: l.d.charAt(0) === "L" || l.d === "CK" ? -1 : l.i, en: l.en, ko: l.ko, words, label: `${who ? NAME[who] + " · " : ""}${STAGE_LABEL[stage]}`, stop: stopFn, onBack: o.onBack,
        hint: () => (stage === 1 ? play(l.en, who) : stage === 2 ? play(l.en, who, { until: h2Until(l) || 0.8 }) : stage === 3 ? hint3(l, o.flowPrev) : ding()),
        model: (rate) => play(l.en, who, { rate }),
        done: (res) => {
          if (res.meaning) mean = true;
          if (!first) first = { r: res.r, stage };
          if (res.r === "full") {
            const prev = rec.best, eff = mean ? Math.min(stage, 2) : stage;
            rec.best = Math.max(prev, eff); rec.star = Math.max(rec.star, eff >= 3 ? 1 : 0.5); rec.weak = mean; rec.again = false; if (mean) rec.mean = true;
            if (D) { if (res.short) D.sus[l.id] = D.sus[l.id] || "short"; else if (eff >= 3 && prev <= 1 && l.h2) D.sus[l.id] = D.sus[l.id] || "jump"; }
            return finish("full");
          }
          if (res.r === "part") { rec.star = Math.max(rec.star, 0.5); rec.weak = true; return finish("part"); }
          if (D && D.honest < 3) { D.honest++; toastHonest(); }
          consec++;
          if (tries >= max) { rec.weak = true; rec.again = true; return play(l.en, who).then(() => finish("none")); }
          if (consec >= 2 && stage > 1) { stage = lower(l, stage); consec = 0; }
          play(l.en, who).then(run);
        },
      });
    };
    run();
  }
  const toastHonest = () => {
    const el = document.createElement("div"); el.className = "honest"; el.textContent = "✨ 솔직히 말해 줘서 고마워요"; document.body.appendChild(el);
    setTimeout(() => el.classList.add("on"), 20); setTimeout(() => { el.classList.remove("on"); setTimeout(() => el.remove(), 400); }, 1800);
  };
  const startR = (l) => { const r = R(l.id); if (r.weak || r.mean || r.again) return fixStage(l, 1); if (!r.best) return 1; return fixStage(l, Math.max(2, r.best - 1)); };
  const startN4 = (l) => { const r = R(l.id); return fixStage(l, r.weak ? Math.max(1, r.best) : Math.min(4, r.best + 1)); };

  // ---------- 하루 진행 ----------
  function runSteps(steps) { let i = 0; const next = () => { const f = steps[i++]; if (f) f(next); }; next(); }
  const leave = () => { if (confirm("오늘 하던 걸 멈출까요? (한 줄씩 한 건 저장돼요)")) home(); };
  const elapsedMin = () => (Date.now() - D.start) / 60000;
  function skipRest(rest) { rest.forEach((l) => { if (S.skip.indexOf(l.id) < 0) S.skip.push(l.id); R(l.id).weak = true; }); D.skipped.push.apply(D.skipped, rest.map((l) => l.id)); save(); }
  function chain(lines, fn, done) { let i = 0; const nx = () => { if (i >= lines.length) return done(); const l = lines[i++]; fn(l, nx, lines.slice(i)); }; nx(); }
  const LVTXT = { 1: "짧은 말 (한 줄 3~6단어)", 2: "조금 더 긴 말 (6~9단어)", 3: "긴 말 (9~12단어)", 4: "영상 속 진짜 문장 듣고 따라 말하기" };
  const studyDays = () => B.days.filter((d) => !d.check).map((d) => d.n);
  const prevStudy = (n) => { const a = studyDays().filter((x) => x < n); return a.length ? DAYS[a[a.length - 1]] : null; };
  const dialogOf = (d) => (d && d.lv <= 3 ? B.dialogs[d.s + "-" + d.lv] : null);

  // 오늘의 소개 + 역할 고르기
  function stepIntro(n) {
    return (next) => {
      const d = DAYS[n], sc = SIT[d.s], needRole = d.lv <= 3;
      show(`<div class="intro">${art(sc, "wide")}<h2>Day ${n} · ${esc(sc.title)}</h2><p class="goal">${esc(sc.goal)}</p><p>${esc(sc.ko)} · Lv${d.lv} ${esc(LVTXT[d.lv])}</p>
        ${needRole ? `<div class="rolepick"><b>${n === 1 ? "처음엔 누가 될까요?" : "먼저 할 캐릭터를 골라요"}</b>
        <div class="row"><button class="char J ${D.role === "J" ? "sel" : ""}" data-r="J">${avatar("J", 1)}<span>JJ</span></button><button class="char M ${D.role === "M" ? "sel" : ""}" data-r="M">${avatar("M", 1)}<span>Mikey</span></button></div>
        <small>끝나면 역할을 바꿔서 한 번 더 해요 🔁</small></div>` : ""}
        ${n === 1 ? `<p class="note">🎤 말하는 소리가 나는지만 들어요. 녹음하거나 저장하지 않아요.</p>` : ""}
        <button class="btn good big" id="go" ${needRole && !D.role ? "disabled" : ""}>시작! ▶</button></div>`, { onBack: leave });
      app.querySelectorAll(".char").forEach((b) => (b.onclick = () => { D.role = b.dataset.r; app.querySelectorAll(".char").forEach((x) => x.classList.toggle("sel", x === b)); $("#go").disabled = false; }));
      $("#go").onclick = () => { try { if (n === 1 && navigator.mediaDevices) navigator.mediaDevices.getUserMedia({ audio: true }).then((s) => s.getTracks().forEach((t) => t.stop())).catch(() => {}); } catch (e) {} next(); };
    };
  }
  // 누적 복습 (1분 인사): 어제 대화의 내 줄 2개 + 막혔던 줄(최대 2)
  function reviewList(n) {
    const pd = prevStudy(DAYS[n]), seen = new Set(), out = [];
    const add = (l) => { if (l && !seen.has(l.id)) { seen.add(l.id); out.push(l); } };
    S.skip.concat(S.pending).slice(0, 2).forEach((id) => add(LBY[id]));
    if (pd) { const pl = pd.lv <= 3 ? dialogOf(pd).lines.filter((l) => l.who === (D.role || "J")) : B.lv4[pd.s].slice(0, 2); pl.slice(0, 2).forEach(add); }
    const rest = S.skip.concat(S.pending).slice(2);
    S.skip = []; S.pending = rest; save();
    return out.slice(0, 4);
  }
  function stepR(n) {
    return (next) => {
      if (!prevStudy(DAYS[n])) return next();
      const all = reviewList(n); if (!all.length) return next();
      show(`<div class="card1"><h2>🔁 어제 말 복습</h2><p>한 줄씩 ${all.length}개를 다시 말해 봐요.</p><button class="btn good big" id="n">좋아요 ▶</button></div>`, { onBack: leave });
      $("#n").onclick = () => chain(all, (l, nx, rest2) => drill(l, startR(l), { stop: () => { skipRest([l].concat(rest2)); next(); }, onBack: leave }, nx), () => { D.rLines = all.length; next(); });
    };
  }
  // 문장 사다리 (한 칸씩 길게)
  function ladderOf(s) { return B.ladders.filter((x) => x.s === s); }
  function ladder(L, lo, hi, done) {
    const rec = (S.lad[L.id] = S.lad[L.id] || { top: 0 }); let i = lo - 1;
    const run = () => {
      const c = L.cells[i], num = i + 1;
      turn({ sc: SIT[L.s], who: "", ic: "🪜" + "①②③④"[i], en: c.en, ko: c.ko, words: c.words, label: `문장 늘리기 · ${L.ko} ${num}/4`, onBack: leave,
        hint: () => play(c.en, ""), model: (rate) => play(c.en, "", { rate }),
        done: (res) => {
          if (res.r === "none") { return play(c.en, "").then(() => { if (D.ladTry === i) { D.ladTry = -1; return done(); } D.ladTry = i; run(); }); }
          D.ladTry = -1; rec.top = Math.max(rec.top, num);
          if (i < hi - 1) { i++; run(); } else { save(); done(); }
        } });
    };
    D.ladTry = -1; run();
  }
  function stepLad(n) {
    return (next) => {
      const d = DAYS[n], [lo, hi] = B.ladRange[d.lv], ls = ladderOf(d.s);
      show(`<div class="card1"><h2>🪜 문장 늘리기</h2><p>방금 한 말을 한 칸씩 길게!</p><small>${ls.map((x) => esc(x.ko)).join(" · ")}</small><button class="btn good big" id="n">시작 ▶</button></div>`, { onBack: leave });
      $("#n").onclick = () => { let k = 0; const nx = () => { if (k >= ls.length) return next(); ladder(ls[k++], lo, hi, nx); }; nx(); };
    };
  }
  // 대화 한 판 (2번 주고받기)
  function roleplay(dlg, role, done) {
    let i = 0; const sc = SIT[dlg.s];
    const nextLine = () => {
      if (i >= dlg.lines.length) return done();
      const l = dlg.lines[i], prev = i > 0 ? dlg.lines[i - 1] : null, advance = () => { i++; nextLine(); };
      if (l.who !== role) {
        show(`<div class="turn">${art(sc)}<div class="top2">${avatar(l.who)}<b>${NAME[l.who]}</b></div><div class="dots">${dots(i)}</div>
          <div class="txt" ${S.set.showText ? "" : "hidden"}>${esc(l.en)}<small style="display:block">${esc(l.ko)}</small></div><div class="st">🎧 ${NAME[l.who]}가 말해요</div></div>`, { t: `${dlg.k} · 나는 ${NAME[role]}`, onBack: leave });
        const my = scr; play(l.en, l.who).then(() => { if (my === scr) setTimeout(advance, 350); });
      } else {
        drill(l, startN4(l), { flowPrev: !!(prev && prev.who !== l.who), onBack: leave, stop: () => { skipRest([l].concat(dlg.lines.slice(i + 1).filter((x) => x.who === role))); D.stopAll(); } }, advance);
      }
    };
    nextLine();
  }
  const switchScreen = (role, nextFn) => {
    show(`<div class="card1">${avatar(role, 1)}<h2>이제 나는 ${NAME[role]}!</h2><p>역할을 바꿔서 한 번 더 해요 🔁</p><button class="btn good big" id="n">시작 ▶</button></div>`, { onBack: leave });
    $("#n").onclick = nextFn;
  };
  function stepRP(n) {
    return (next) => {
      const d = DAYS[n], dlg = B.dialogs[d.s + "-" + d.lv], r1 = D.role, r2 = OTHER[r1];
      D.stopAll = next;
      const got = (r) => dlg.lines.filter((l) => l.who === r).reduce((a, l) => a + R(l.id).star, 0);
      const fin = (r, cont) => () => { show(`<div class="card1"><h2>🎬 ${r === r1 ? "한 판 끝!" : "두 판 모두 끝!"}</h2><p>${NAME[r]} 줄 별 ${stars(got(r)) || "✨"}</p><button class="btn good" id="n">다음 ▶</button></div>`, { onBack: leave }); $("#n").onclick = cont; };
      show(`<div class="card1">${avatar(r1, 1)}<h2>대화! 나는 ${NAME[r1]}</h2><p>${esc(dlg.k)} · ${esc(SIT[d.s].ko)}</p><button class="btn good big" id="n">시작 ▶</button></div>`, { onBack: leave });
      $("#n").onclick = () => roleplay(dlg, r1, fin(r1, () => switchScreen(r2, () => roleplay(dlg, r2, fin(r2, next)))));
    };
  }
  // Lv4: 영상 속 진짜 문장 4줄 듣고 따라 말하기
  function stepL4(n) {
    return (next) => {
      const d = DAYS[n], ls = B.lv4[d.s];
      show(`<div class="card1"><h2>🎬 영상 속 진짜 문장</h2><p>영상에 나온 문장 ${ls.length}개를 듣고 따라 말해요.</p><button class="btn good big" id="n">시작 ▶</button></div>`, { onBack: leave });
      $("#n").onclick = () => chain(ls, (l, nx, rest) => drill(l, startN4(l) > 3 ? 3 : startN4(l), { maxTries: 2, onBack: leave, stop: () => { skipRest([l].concat(rest)); next(); } }, nx), next);
    };
  }

  // ---------- 점검일 (7·14·21·28일): 20줄 소리 듣고 뜻 말하기 ----------
  function stepCheck(n) {
    return (next) => {
      const items = B.check.map((c) => c).sort(() => Math.random() - 0.5); let i = 0; const res = [];
      const intro = () => { show(`<div class="card1"><h2>📋 Day ${n} 점검</h2><p>영상 속 문장 ${items.length}개를 소리로만 들려줘요.<br>아이가 뜻을 한국어로 말하면 부모님이 눌러 주세요. 틀려도 괜찮아요!</p><button class="btn good big" id="n">시작 ▶</button></div>`, { onBack: leave }); $("#n").onclick = one; };
      const one = () => {
        if (i >= items.length) return end(); const l = items[i++];
        show(`<div class="turn"><div class="st">🎧 ${i}/${items.length} · 잘 들어요</div><div class="ic full">🔊</div>
          <div class="row"><button class="b2" id="a">🔊 다시</button><button class="b2" id="s">🐢 천천히</button></div>
          <div class="txt" ${S.set.showText ? "" : "hidden"}>${esc(l.en)}</div>
          <p class="pt">👨‍👩‍👧 부모님이 눌러요</p><div class="row check"><button class="btn good" data-g="1">⭕ 뜻을 말했어요</button><button class="btn" data-g="0.5">🔺 조금 알아요</button><button class="btn soft" data-g="0">✖️ 몰라요</button></div></div>`, { t: "점검", onBack: leave });
        play(l.en, ""); $("#a").onclick = () => play(l.en, ""); $("#s").onclick = () => play(l.en, "", { rate: 0.7 });
        app.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => { res.push({ id: l.id, g: +b.dataset.g, group: l.group }); one(); }));
      };
      const end = () => {
        const sc = (arr) => (arr.length ? arr.reduce((a, r) => a + r.g, 0) / arr.length * 100 : 0);
        const all = sc(res), lr = sc(res.filter((r) => r.group === "learned")), nw = sc(res.filter((r) => r.group === "new"));
        S.check[n] = { rate: Math.round(all * 10) / 10, learned: Math.round(lr * 10) / 10, fresh: Math.round(nw * 10) / 10, date: iso(new Date()), res };
        D.checkRate = S.check[n].rate; save();
        const want = DAYS[n].rate;
        show(`<div class="card1"><h2>🎉 점검 끝!</h2><p>들은 줄 이해율 <b>${S.check[n].rate}%</b></p><p>배운 말 ${S.check[n].learned}% · 새 줄 ${S.check[n].fresh}%</p>${want != null ? `<small>이 시점 예상은 ${want}%예요 (이 점검은 20줄이라 차이가 나도 괜찮아요)</small>` : ""}<button class="btn good" id="n">다음 ▶</button></div>`, { onBack: leave });
        $("#n").onclick = next;
      };
      intro();
    };
  }
  // 점검일: 막힌 줄 복습 (최대 6줄)
  function stepWeak(n) {
    return (next) => {
      const ids = Object.keys(S.lines).filter((id) => LBY[id] && LBY[id].d.charAt(0) !== "C" && (S.lines[id].weak || S.lines[id].again)).slice(0, 6);
      if (!ids.length) return next();
      show(`<div class="card1"><h2>🔁 막혔던 줄 다시</h2><p>${ids.length}줄을 한 번 더 말해 봐요.</p><button class="btn good big" id="n">좋아요 ▶</button></div>`, { onBack: leave });
      $("#n").onclick = () => chain(ids.map((id) => LBY[id]), (l, nx, rest) => drill(l, startR(l), { onBack: leave, stop: () => { skipRest([l].concat(rest)); next(); } }, nx), next);
    };
  }

  function finishDay() {
    const n = D.day, mins = Math.round(elapsedMin() * 10) / 10;
    let st = 0; D.touched.forEach((id) => { st += R(id).star; });
    const sus = Object.assign({}, D.sus); D.touched.forEach((id) => { const h = R(id).hist; if (!sus[id] && h.length >= 2 && h.slice(-2).every((x) => x !== "f")) sus[id] = "repeat"; });
    const weak = [...D.touched].filter((id) => R(id).weak), mean = [...D.touched].filter((id) => R(id).mean && R(id).last === n);
    weak.forEach((id) => { if (S.pending.indexOf(id) < 0 && S.skip.indexOf(id) < 0) S.pending.push(id); });
    S.pending = S.pending.filter((id) => R(id).weak || sus[id]); Object.keys(sus).forEach((id) => { if (sus[id] === "repeat" && S.pending.indexOf(id) < 0) S.pending.push(id); });
    const d = DAYS[n], prev = S.days[n] || {};
    S.days[n] = Object.assign(prev, { done: true, date: iso(new Date()), minutes: mins, stars: Math.round(st * 2) / 2, role: D.role, sus, weak, mean, skipped: D.skipped.slice(), honest: D.honest, rLines: D.rLines || 0, checkRate: D.checkRate != null ? D.checkRate : undefined });
    save();
    const nx = DAYS[n + 1];
    show(`<div class="card1 fin"><div class="big">🎉</div><h2>Day ${n} 끝!</h2><p>${d.check ? `점검 ${D.checkRate != null ? D.checkRate + "%" : ""}` : `오늘 별 ${stars(st) || "✨"}`}</p>
      ${nx ? `<p class="goal">내일은 ${nx.check ? "점검 📋" : esc(SIT[nx.s].ko)}!</p>` : `<p class="goal">28일 끝! 정말 잘했어요 🏆</p>`}
      <div class="row"><button class="btn" id="par">👨‍👩‍👧 부모 확인</button><button class="btn good" id="hm">처음으로</button></div></div>`, { onBack: home });
    $("#hm").onclick = home; $("#par").onclick = () => parent(n);
  }
  function startDay(n) {
    const d = DAYS[n], pr = prevStudy(d), pdd = pr && S.days[pr.n];
    D = { day: n, role: n === 1 || d.check || d.lv > 3 ? (n === 1 ? null : "J") : OTHER[(pdd && pdd.role) || "M"], start: Date.now(), touched: new Set(), sus: {}, skipped: [], honest: 0 };
    if (n === 1) D.role = null;
    S.set.lastDay = n; save();
    const steps = d.check ? [stepCheck(n), stepWeak(n)]
      : d.lv <= 3 ? [stepIntro(n), stepR(n), stepRP(n), stepLad(n)] : [stepIntro(n), stepR(n), stepL4(n), stepLad(n)];   // 대화(문장)로 바로 시작하고, 사다리는 대화 뒤에 해요. 단어만 따로 읽는 단계는 없어요
    steps.push(() => finishDay());
    runSteps(steps);
  }

  // ---------- 처음 화면 ----------
  function home() {
    D = null; const done = doneDays(), next = Math.min(28, done + 1);
    show(`<div class="home"><div class="hero2"><div class="avs">${avatar("J", 1)}${avatar("M", 1)}</div><h2>JJ &amp; Mikey · BACKROOMS</h2><p>4주 동안 영상 속 문장으로 JJ와 Mikey가 되어 말해 봐요 🎬<br><small>Lv1 → Lv4 · 7일마다 점검 📋</small></p></div>
      <div class="days">${B.days.map((d) => {
        const dd = S.days[d.n] || {}, ok = dd.done, lock = d.n > done + 1, sc = d.s ? SIT[d.s] : null;
        return `<button class="dcard ${ok ? "ok" : ""} ${d.n === next && !ok ? "now" : ""}" data-d="${d.n}" ${lock ? "disabled" : ""}><b>Day ${d.n} · Lv${d.lv}</b><span class="e">${sc ? sc.emoji : "📋"}</span><span>${sc ? esc(sc.ko) : "점검"}</span><small>${ok ? (d.check ? (dd.checkRate != null ? dd.checkRate + "%" : "✅") : stars(dd.stars || 0) || "✅") : lock ? "🔒" : "▶ 시작"}</small></button>`;
      }).join("")}</div>
      <div class="row"><button class="btn good big" id="go">${done >= 28 ? "다시 해 볼까요 ▶" : `Day ${next} 시작 ▶`}</button></div>
      <div class="row small"><button class="b2" id="par">👨‍👩‍👧 부모용</button><button class="b2" id="tx">📖 글자 ${S.set.showText ? "켬" : "끔"}</button></div></div>`, { onBack: () => { location.href = window.HOME_URL || "index.html"; } });
    app.querySelectorAll(".dcard").forEach((b) => (b.onclick = () => startDay(+b.dataset.d)));
    $("#go").onclick = () => startDay(done >= 28 ? 1 : next);
    $("#par").onclick = () => parentGate(); $("#tx").onclick = () => { S.set.showText = !S.set.showText; save(); home(); };
  }

  // ---------- 부모용 ----------
  function parentGate() {
    const a = 3 + Math.floor(Math.random() * 6), b = 4 + Math.floor(Math.random() * 5);
    show(`<div class="card1"><h2>👨‍👩‍👧 부모용</h2><p>${a} + ${b} = ?</p><div class="row">${[a + b - 2, a + b, a + b + 3].sort(() => Math.random() - 0.5).map((v) => `<button class="b2" data-v="${v}">${v}</button>`).join("")}</div></div>`, { onBack: home });
    app.querySelectorAll("[data-v]").forEach((x) => (x.onclick = () => { if (+x.dataset.v === a + b) { const d = Object.keys(S.days).map(Number).sort((p, q) => q - p)[0]; parent(d || 1); } else home(); }));
  }
  const WHY = { short: "소리가 짧았는데 '다 말했어요'를 눌렀어요", jump: "한 번에 높은 단계로 올랐어요", repeat: "두 번 연속 막혔어요" };
  function parent(n) {
    const dd = S.days[n] || {}, d = DAYS[n], sc = d.s ? SIT[d.s] : null, ck = S.check[n];
    const list = (ids, f) => ids && ids.length ? ids.map(f).join("") : "<li class='none'>없어요 👍</li>";
    const lineLi = (id, extra) => { const l = LBY[id]; return l ? `<li>${l.who ? avatar(l.who) : "🎬"} <b>${esc(l.en)}</b> <small>${esc(l.ko || "")}</small>${extra || ""}</li>` : ""; };
    const susIds = Object.keys(dd.sus || {}).slice(0, 3), pdlg = dialogOf(d);
    const ckRows = Object.keys(S.check).map(Number).sort((a, b) => a - b).map((k) => `<li>Day ${k}: <b>${S.check[k].rate}%</b> · 배운 말 ${S.check[k].learned}% · 새 줄 ${S.check[k].fresh}%</li>`).join("");
    show(`<div class="parent"><h2>👨‍👩‍👧 Day ${n} 부모 요약</h2>
      <div class="tabs">${B.days.map((x) => `<button class="b2 ${x.n === n ? "sel" : ""}" data-d="${x.n}">${x.n}</button>`).join("")}</div>
      <p>${sc ? `상황: <b>${esc(sc.ko)}</b> · Lv${d.lv}` : "점검일 (20줄 소리 듣고 뜻 말하기)"} ${dd.done ? `· 걸린 시간 ${dd.minutes || "?"}분 · 별 ${dd.stars || 0}` : "· 아직 안 했어요"}</p>
      ${sc ? `<p class="pt">오늘 말: ${esc(sc.goal)}. 사다리는 한 칸씩 길어지는 같은 문장이에요. 아이가 막히면 '다시 듣기·천천히'를 눌러 주세요.</p>` : ""}
      ${ck ? `<h3>📋 점검 결과</h3><ul><li>줄 이해율 <b>${ck.rate}%</b> (배운 말 ${ck.learned}% · 새 줄 ${ck.fresh}%)</li></ul>` : ""}
      <h3>🔍 확인해 주세요 (의심스러운 줄 ${susIds.length})</h3><ul>${list(susIds, (id) => lineLi(id, ` <em>${esc(WHY[dd.sus[id]] || "")}</em> <button class="b2" data-ok="${id}">인정</button> <button class="b2 red" data-cancel="${id}">취소</button>`))}</ul>
      <h3>☆ 부분 성공·다시 연습할 줄</h3><ul>${list(dd.weak, (id) => lineLi(id))}</ul>
      <h3>🇰🇷 뜻 버튼을 쓴 줄</h3><ul>${list(dd.mean, (id) => lineLi(id))}</ul>
      ${dd.skipped && dd.skipped.length ? `<h3>⏭️ 오늘은 여기까지로 건너뛴 줄 (내일 복습 앞쪽)</h3><ul>${list(dd.skipped, (id) => lineLi(id))}</ul>` : ""}
      ${ckRows ? `<h3>📊 점검 기록</h3><ul>${ckRows}</ul>` : ""}
      ${pdlg ? `<h3>🌟 부모가 칭찬할 줄 (최대 3개 · 별 +0.5)</h3><ul>${pdlg.lines.map((l) => `<li>${avatar(l.who)} ${esc(l.en)} <button class="b2 ${((dd.pstars || []).indexOf(l.id) >= 0) ? "sel" : ""}" data-star="${l.id}">⭐</button></li>`).join("")}</ul>` : ""}
      <p class="pt">판단 기준: 아이 점검 버튼 3종 + 소리 길이만 봐요. 음성 인식은 아직 없어요(2단계). 마이크가 없으면 아이 점검만 써요.</p>
      <div class="row"><button class="btn good" id="hm">처음으로</button></div></div>`, { t: "부모 요약", onBack: home });
    $("#hm").onclick = home;
    app.querySelectorAll(".tabs [data-d]").forEach((b) => (b.onclick = () => parent(+b.dataset.d)));
    app.querySelectorAll("[data-ok]").forEach((b) => (b.onclick = () => { delete S.days[n].sus[b.dataset.ok]; save(); parent(n); }));
    app.querySelectorAll("[data-cancel]").forEach((b) => (b.onclick = () => { const id = b.dataset.cancel, r = R(id); r.best = Math.max(0, r.best - 1); r.star = Math.min(r.star, 0.5); r.weak = true; delete S.days[n].sus[id]; if (S.pending.indexOf(id) < 0) S.pending.push(id); save(); parent(n); }));
    app.querySelectorAll("[data-star]").forEach((b) => (b.onclick = () => { const a = (S.days[n] = S.days[n] || {}).pstars = (S.days[n].pstars || []), id = b.dataset.star, k = a.indexOf(id); if (k >= 0) a.splice(k, 1); else if (a.length < 3) a.push(id); save(); parent(n); }));
  }

  home();
})();
