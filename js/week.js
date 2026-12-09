/* JJ and Mikey · BACKROOMS 1주일 코스 (설계: docs/jjmikey-course7.md v2.1)
   역할극 · 캐릭터 선택/교대 · 고르는 순간 · 문장 사다리 · 힌트 H1~H4 · 누적 복습 · 요약 말하기 · 부모 요약 · 말하기 1단계(소리 감지 + 아이 점검 + 부모 확인)
   기록은 localStorage "oq:<교재>-<에피소드>-week" (persist.js 로 저장). 영상 시간은 화면에 표시하지 않아요. */
(() => {
  "use strict";
  const B = window.BK7, BASE = window.COURSE_BASE, KEY = "oq:" + window.COURSE_ID;
  const app = document.getElementById("app"), back = document.getElementById("back"), title = document.getElementById("title");
  app.classList.add("wk");
  const SC = B.scenes, LINES = SC.flatMap((s) => s.lines), LBY = {}; LINES.forEach((l) => { LBY[l.id] = l; });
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
  ["lines", "days", "lad", "pick", "test", "set"].forEach((k) => { S[k] = S[k] || {}; });
  ["pending", "skip"].forEach((k) => { S[k] = S[k] || []; });
  S.v = 1;
  const save = () => store.set(S);
  const R = (id) => (S.lines[id] = S.lines[id] || { best: 0, star: 0, weak: false, mean: false, again: false, hist: [], last: 0 });
  const doneDays = () => Object.keys(S.days).filter((d) => S.days[d].done).length;

  // ---------- 소리 ----------
  const WA = new Set(window.WEEK_AUDIO_KEYS || []), OA = new Set(window.AUDIO_KEYS || []), TM = window.WEEK_TIMINGS || {};
  const player = new Audio(); player.preload = "auto";
  let ptok = 0, unlocked = false, voice = null;
  const unlock = () => {
    if (unlocked) return; unlocked = true;
    try { player.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA="; const p = player.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
  };
  ["pointerdown", "touchend", "click"].forEach((ev) => document.addEventListener(ev, unlock, { capture: true, passive: true }));
  if (window.speechSynthesis) { const pv = () => { const vs = speechSynthesis.getVoices(); voice = vs.find((v) => /en[-_]US/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null; }; pv(); speechSynthesis.onvoiceschanged = pv; }
  const lineKey = (l) => (l.who === "J" ? "jj_" : "mikey_") + slug(l.en);
  const srcOf = (text, who) => {
    const k = slug(text), wk = who ? (who === "J" ? "jj_" : "mikey_") + k : "";
    if (wk && WA.has(wk)) return BASE + "week-audio/" + wk + ".m4a";
    if (WA.has(k)) return BASE + "week-audio/" + k + ".m4a";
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
  const sumUntil = (sc) => { const T = TM[slug(sc.sum)]; return T && T[1] ? T[1][1] + 0.1 : 0; };   // 요약문 앞 2단어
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
    const src = BASE + B.artDir + sc.art + ".jpg", ph = sc.pending
      ? `<div class="ph"><span>${sc.emoji}🚪</span><small>그림이 곧 와요</small></div>` : `<div class="ph"><span>${sc.emoji}</span></div>`;
    return `<div class="art ${cls}">${ph}<img alt="" src="${src}" onerror="this.remove()" onload="this.parentNode.classList.add('ok')"></div>`;
  };
  const cardArt = (c) => `<div class="art sm"><div class="ph"><span>${c.emoji}</span></div><img alt="" src="${BASE + B.artDir + c.art}.jpg" onerror="this.remove()" onload="this.parentNode.classList.add('ok')"></div>`;
  const avatar = (who, big) => `<span class="av ${who}${big ? " big" : ""}">${who === "J" ? "JJ" : "M"}</span>`;
  const dots = (i) => [0, 1, 2, 3, 4, 5].map((k) => (k === i ? "●" : "○")).join("");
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
  // 앞 상대 줄 소리: 내 앞 줄이 상대 줄이면 그 줄, 내 줄이면 그 앞의 상대 줄, 장면 첫 줄이면 딩 + 이전 장면 마지막 줄
  function hint3(l, flowPrev) {
    return (async () => {
      await ding();
      if (flowPrev) return;   // 역할극 흐름에서 방금 상대 줄이 나왔어요
      const sc = SC[l.s - 1]; let j = l.i - 1; while (j >= 0 && sc.lines[j].who === l.who) j--;
      let p = j >= 0 ? sc.lines[j] : null;
      if (!p && l.s > 1) { const ps = SC[l.s - 2].lines; p = ps[ps.length - 1]; }
      if (p) await play(p.en, p.who);
    })();
  }
  function drill(l, start, o, done) {
    const rec = R(l.id), sc = SC[l.s - 1], max = o.maxTries || 3; let stage = fixStage(l, start), tries = 0, consec = 0, mean = false, first = null;
    const stopFn = o.stop ? () => o.stop(l) : null;
    const finish = (r) => { rec.last = D ? D.day : rec.last; rec.hist.push(r === "full" ? "f" : r === "part" ? "p" : "n"); if (rec.hist.length > 8) rec.hist.shift(); D && D.touched.add(l.id); save(); done({ r, first, stage }); };
    const run = () => {
      tries++; const words = stage === 2 ? Math.max(1, l.words - l.h2) : l.words;
      turn({
        sc, who: l.who, ic: l.ic, iconMode: stage === 4 ? "faint" : "full", dot: l.i, en: l.en, ko: l.ko, words, label: `${NAME[l.who]} · ${STAGE_LABEL[stage]}`, stop: stopFn, onBack: o.onBack,
        hint: () => (stage === 1 ? play(l.en, l.who) : stage === 2 ? play(l.en, l.who, { until: h2Until(l) || 0.8 }) : stage === 3 ? hint3(l, o.flowPrev) : ding()),
        model: (rate) => play(l.en, l.who, { rate }),
        done: (res) => {
          if (res.meaning) mean = true;
          if (!first) { first = { r: res.r, stage }; if (o.test) S.test[l.id + "@" + o.testKey] = { r: res.r, role: o.role, day: 7 }; }
          if (res.r === "full") {
            const prev = rec.best, eff = mean ? Math.min(stage, 2) : stage;
            rec.best = Math.max(prev, eff); rec.star = Math.max(rec.star, eff >= 3 ? 1 : 0.5); rec.weak = mean; rec.again = false; if (mean) rec.mean = true;
            if (D) { if (res.short) D.sus[l.id] = D.sus[l.id] || "short"; else if (eff >= 3 && prev <= 1 && l.h2 && !o.test) D.sus[l.id] = D.sus[l.id] || "jump"; }
            return finish("full");
          }
          if (res.r === "part") { rec.star = Math.max(rec.star, 0.5); rec.weak = true; return finish("part"); }
          if (D && D.honest < 3) { D.honest++; toastHonest(); }
          consec++;
          if (tries >= max) { rec.weak = true; rec.again = true; return play(l.en, l.who).then(() => finish("none")); }   // 정답 소리를 한 번 더 들려주고 다음 줄로
          if (consec >= 2 && stage > 1) { stage = lower(l, stage); consec = 0; }
          play(l.en, l.who).then(run);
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
  function skipRest(kind, rest) {   // 오늘은 여기까지: 남은 줄은 내일 복습 맨 앞
    rest.forEach((l) => { if (S.skip.indexOf(l.id) < 0) S.skip.push(l.id); const r = R(l.id); r.weak = true; });
    D.skipped.push.apply(D.skipped, rest.map((l) => l.id)); save();
  }
  function chain(lines, fn, done) { let i = 0; const nx = () => { if (i >= lines.length) return done(); const l = lines[i++]; fn(l, nx, lines.slice(i)); }; nx(); }

  // 새 장면: 소개 / 듣기
  function stepIntro(n) {
    return (next) => {
      const sc = SC[n - 1], dd = B.days[n];
      show(`<div class="intro">${art(sc, "wide")}<h2>Day ${n} · ${esc(sc.title)}</h2><p class="goal">${esc(dd.goal)}</p>
        <p>${esc(sc.ko)}</p>
        <div class="rolepick"><b>${n === 1 ? "처음엔 누가 될까요?" : "먼저 할 캐릭터를 골라요"}</b>
        <div class="row"><button class="char J ${D.role === "J" ? "sel" : ""}" data-r="J">${avatar("J", 1)}<span>JJ</span></button><button class="char M ${D.role === "M" ? "sel" : ""}" data-r="M">${avatar("M", 1)}<span>Mikey</span></button></div>
        <small>끝나면 역할을 바꿔서 한 번 더 해요 🔁</small></div>
        ${n === 1 ? `<p class="note">🎤 말하는 소리가 나는지만 들어요. 녹음하거나 저장하지 않아요.</p>` : ""}
        <button class="btn good big" id="go" ${D.role ? "" : "disabled"}>시작! ▶</button></div>`, { onBack: leave });
      app.querySelectorAll(".char").forEach((b) => (b.onclick = () => { D.role = b.dataset.r; app.querySelectorAll(".char").forEach((x) => x.classList.toggle("sel", x === b)); $("#go").disabled = false; }));
      $("#go").onclick = () => { try { if (n === 1 && navigator.mediaDevices) navigator.mediaDevices.getUserMedia({ audio: true }).then((s) => s.getTracks().forEach((t) => t.stop())).catch(() => {}); } catch (e) {} next(); };
    };
  }
  // 이야기 한 바퀴 + 단어 카드
  function stepW(n) {
    return (next) => {
      const cards = (B.cardDays[n] || []).map((k) => B.cards[k]);
      const pics = n === 1 ? SC : SC.slice(0, n - 1), sums = n === 1 ? [] : SC.slice(Math.max(0, n - 3), n - 1);
      const items = [];
      cards.forEach((c) => items.push({ card: c }));
      if (n === 1) pics.forEach((sc) => items.push({ pic: sc }));
      else sums.forEach((sc) => items.push({ sum: sc }));
      if (!items.length) return next();
      let i = 0;
      const step = () => {
        if (i >= items.length) return next(); const it = items[i++];
        if (it.card) {
          show(`<div class="card1">${cardArt(it.card)}<h2>${esc(it.card.en)}</h2><p>${esc(it.card.ko)}</p><div class="row"><button class="b2" id="a">🔊 듣기</button><button class="btn good" id="n">다음 ▶</button></div><small>${n === 1 ? "단어 카드" : "오늘의 단어"}</small></div>`, { onBack: leave });
          $("#a").onclick = () => play(it.card.en, ""); $("#n").onclick = step; play(it.card.en, "");
        } else if (it.pic) {
          show(`<div class="card1">${art(it.pic, "wide")}<h2>${esc(it.pic.title)}</h2><p>${esc(it.pic.ko)}</p><button class="btn good" id="n">다음 ▶</button><small>이야기 그림 ${it.pic.n}/6</small></div>`, { onBack: leave }); $("#n").onclick = step;
        } else {
          turn({ sc: it.sum, who: "", ic: it.sum.emoji, iconMode: "full", en: it.sum.sum, ko: it.sum.sumKo, words: it.sum.sum.split(/\s+/).length, label: "이야기를 말해 봐요 📖", onBack: leave,
            hint: () => play(it.sum.sum, ""), model: (rate) => play(it.sum.sum, "", { rate }), done: () => step() });
        }
      };
      step();
    };
  }
  // 누적 복습
  function reviewList(n) {
    const pl = B.plan[n], fixed = [], seen = new Set();
    pl.rJ.concat(pl.rM).forEach((id) => { if (!seen.has(id)) { seen.add(id); fixed.push(LBY[id]); } });
    // 첫 줄은 막히지 않은 쉬운 줄, 막힌 줄은 뒤로
    const easy = fixed.filter((l) => !R(l.id).weak), hard = fixed.filter((l) => R(l.id).weak);
    const ex = []; S.skip.concat(S.pending).forEach((id) => { if (!seen.has(id) && ex.indexOf(id) < 0 && LBY[id] && LBY[id].s < Math.max(n, 2) + (n === 7 ? 1 : 0)) ex.push(id); });
    const extras = ex.slice(0, 2).map((id) => LBY[id]);
    return { fixed: easy.concat(hard), extras, rest: ex.slice(2) };
  }
  function stepR(n) {
    return (next) => {
      if (n < 2) return next();
      const { fixed, extras, rest } = reviewList(n), all = fixed.concat(extras);
      S.skip = []; S.pending = rest; save();
      const label = (l) => (fixed.indexOf(l) >= 0 ? `${NAME[l.who]} 줄` : `${NAME[l.who]} 줄 · 다시 한 번`);
      show(`<div class="card1"><h2>🔁 어제 이야기 복습</h2><p>줄 ${all.length}개를 다시 말해 봐요.<br>JJ 줄 → Mikey 줄을 번갈아 해요!</p><button class="btn good big" id="n">좋아요 ▶</button></div>`, { onBack: leave });
      $("#n").onclick = () => chain(all, (l, nx, rest2) => drill(l, startR(l), { ctx: "R", stop: () => { skipRest("R", [l].concat(rest2)); next(); }, onBack: leave }, nx), () => { D.rLines = all.length; next(); });
    };
  }
  // 새 장면 듣기
  function stepN1(n) {
    return (next) => {
      const sc = SC[n - 1]; let i = 0;
      const render = () => {
        const l = sc.lines[i];
        show(`<div class="turn">${art(sc)}<div class="top2">${avatar(l.who)}<b>${NAME[l.who]}</b></div><div class="ic full">${esc(l.ic)}</div><div class="dots">${dots(i)}</div>
          <div class="txt" ${S.set.showText ? "" : "hidden"}>${esc(l.en)}<small style="display:block">${esc(l.ko)}</small></div>
          <div class="row"><button class="b2" id="a">🔊 다시</button><button class="btn good" id="n">${i < 5 ? "다음 ▶" : "다 들었어요 ✔"}</button></div><small class="cnt">${i + 1}/6 · 장면 ${n}: ${esc(sc.ko)}</small></div>`, { onBack: leave });
        $("#a").onclick = () => play(l.en, l.who); $("#n").onclick = () => { if (++i < 6) render(); else sumIntro(); };
        play(l.en, l.who);
      };
      const sumIntro = () => turn({ sc, who: "", ic: sc.emoji, en: sc.sum, ko: sc.sumKo, words: sc.sum.split(/\s+/).length, label: "이 장면을 한마디로! 📖", onBack: leave,
        hint: () => play(sc.sum, ""), model: (rate) => play(sc.sum, "", { rate }), done: () => next() });
      render();
    };
  }
  // 새 장면 따라 말하기 (H1)
  function stepN2(n) {
    return (next) => {
      const sc = SC[n - 1];
      chain(sc.lines, (l, nx, rest) => {
        const stop = () => { skipRest("N2", [l].concat(rest)); next(); };
        if (B.listenOnly[l.id] && n >= 5) {   // 감탄 줄은 듣고 따라만
          return turn({ sc, who: l.who, ic: l.ic, dot: l.i, en: l.en, ko: l.ko, words: l.words, label: `${NAME[l.who]} · 🎧 듣고 따라 해요`, listenOnly: true, onBack: leave, stop,
            hint: () => play(l.en, l.who), model: (rate) => play(l.en, l.who, { rate }), done: () => { const r = R(l.id); r.best = Math.max(r.best, 1); r.star = Math.max(r.star, 0.5); D.touched.add(l.id); save(); nx(); } });
        }
        drill(l, 1, { ctx: "N2", stop, onBack: leave }, nx);
      }, next);
    };
  }
  // 17분 규칙: 사다리 앞에서 점검
  function stepGate(n) { return (next) => { const cap = n === 7 ? 22 : 17; D.trim = elapsedMin() + B.remain[n] > cap; if (D.trim) { D.trimNote = true; } next(); }; }

  // 문장 사다리
  function ladder(id, o, done) {
    const L = B.ladders[id], rec = (S.lad[id] = S.lad[id] || { top: 0, bonus: false });
    let i = 0, top = 0;
    const cell = (k) => L.cells[k];
    const run = () => {
      const c = cell(i), words = c.en.split(/\s+/).length;
      turn({ sc: null, who: "", ic: ["①", "②", "③"][i] + " " + L.ko, en: c.en, ko: "", words, label: `문장 늘리기 🪜 ${i + 1}/3${c.v ? " · 말하기 연습" : ""}`, onBack: leave,
        hint: () => play(c.en, ""), model: (rate) => play(c.en, "", { rate }),
        done: (res) => {
          if (res.r === "none") { return play(c.en, "").then(() => { if (D.ladTry === i) { D.ladTry = -1; return end(); } D.ladTry = i; run(); }); }
          top = i + 1; D.ladTry = -1; rec.top = Math.max(rec.top, top);
          if (i < 2) { i++; run(); } else end();
        } });
    };
    const end = () => {
      save();
      const canBonus = top >= 3 && !D.bonusDone[id];
      show(`<div class="card1"><h2>${top >= 3 ? "🎉 문장이 다 늘었어요!" : "👏 여기까지도 멋져요!"}</h2><p>${esc(cell(Math.max(0, top - 1)).en)}</p>
        <div class="row">${canBonus ? `<button class="btn" id="bn">⭐ 보너스 도전</button>` : ""}<button class="btn good" id="n">다음 ▶</button></div>${canBonus ? "<small>보너스는 안 해도 괜찮아요</small>" : ""}</div>`, { onBack: leave });
      play(cell(Math.max(0, top - 1)).en, "");
      $("#n").onclick = done;
      if ($("#bn")) $("#bn").onclick = () => {
        D.bonusDone[id] = true;
        const c = cell(3), words = c.en.split(/\s+/).length;
        turn({ sc: null, who: "", ic: "⭐ " + L.ko, en: c.en, words, label: "보너스 ⭐ 긴 문장", onBack: leave, hint: () => play(c.en, ""), model: (rate) => play(c.en, "", { rate }),
          done: (res) => { if (res.r === "full") { rec.bonus = true; D.bonusStars += 0.5; save(); } top = res.r === "full" ? 4 : 3; show(`<div class="card1"><h2>${res.r === "full" ? "🌟 보너스 성공!" : "👏 여기까지도 멋져요!"}</h2><p>${esc(cell(res.r === "full" ? 3 : 2).en)}</p><button class="btn good" id="n2">다음 ▶</button></div>`, { onBack: leave }); $("#n2").onclick = done; } });
      };
    };
    D.ladTry = -1; run();
  }
  function stepN3(n) {
    return (next) => {
      const pl = B.plan[n], ids = [pl.newLad].concat(pl.revLad && !D.trim ? [pl.revLad] : []);
      show(`<div class="card1"><h2>🪜 문장 늘리기</h2><p>짧은 말에서 시작해서 한 칸씩 길게!</p>${D.trim ? "<small>⏱️ 오늘은 짧게 해요</small>" : ""}<button class="btn good big" id="n">시작 ▶</button></div>`, { onBack: leave });
      $("#n").onclick = () => { let k = 0; const nx = () => { if (k >= ids.length) return next(); ladder(ids[k++], {}, nx); }; nx(); };
    };
  }

  // 고르는 순간
  function choice(ch, round, pushOpp, done) {
    const sc = SC[ch.s - 1], p = (S.pick[ch.id] = S.pick[ch.id] || { a: 0, b: 0 });
    const opp = pushOpp ? (p.a > p.b ? "b" : p.b > p.a ? "a" : null) : null;
    const me = show(`<div class="turn">${art(sc)}<div class="st">❓ ${esc(ch.q)}</div>
      <div class="row picks"><button class="pick ${opp === "a" ? "glow" : ""}" data-k="a"><span>${ch.ea}</span>${esc(ch.a[0])}</button><button class="pick ${opp === "b" ? "glow" : ""}" data-k="b"><span>${ch.eb}</span>${esc(ch.b[0])}</button></div>
      <p class="hintline" id="hl">${opp ? "이번엔 다른 쪽도 해 볼까요? ✨" : "하나를 골라서 크게 말해요!"}</p></div>`, { t: "고르는 순간 ✨", onBack: leave });
    play(ch.q, "");
    let chosen = null;
    app.querySelectorAll(".pick").forEach((b) => (b.onclick = () => {
      if (chosen) return; chosen = b.dataset.k; stopAudio(); b.classList.add("sel"); const text = chosen === "a" ? ch.a[0] : ch.b[0], react = chosen === "a" ? ch.a[1] : ch.b[1];
      p[chosen]++; if (opp && chosen === opp) D.bonusStars += 0.5; save();
      const react1 = () => { if (me !== scr) return; $("#hl").textContent = "👂 " + (S.set.showText ? react : "들어 봐요"); play(react, "").then(() => { if (me === scr) setTimeout(done, 500); }); };
      if (!(window.Talk && Talk.OK)) return react1();
      $("#hl").textContent = "🎤 말해 보세요: " + (S.set.showText ? text : "소리 내서!");
      play(text, "").then(() => { if (me !== scr) return; mic = Talk.listen({ timeout: 6000, onHeard: react1, onNone: react1, onFail: react1 }); });   // 말한 뒤에 반응 소리 (못 들어도 막지 않아요)
    }));
  }

  // 역할극 한 판
  function roleplay(sc, role, round, o, done) {
    let i = 0;
    const ch = B.choices.find((c) => c.s === sc.n), after = ch ? ch.after : -1;
    const nextLine = () => {
      if (i >= 6) return done();
      const l = sc.lines[i], prev = i > 0 ? sc.lines[i - 1] : null;
      const afterIdx = i;   // 이 줄을 하고 난 뒤 고르는 순간이 있는지
      const advance = () => { i++; if (ch && i === after && o.choices) { const push = round === 2; if (round === 2 && D.trim) return nextLine(); return choice(ch, round, push, nextLine); } nextLine(); };
      if (l.who !== role) {
        show(`<div class="turn">${art(sc)}<div class="top2">${avatar(l.who)}<b>${NAME[l.who]}</b></div><div class="ic full">${esc(l.ic)}</div><div class="dots">${dots(i)}</div>
          <div class="txt" ${S.set.showText ? "" : "hidden"}>${esc(l.en)}</div><div class="st">🎧 ${NAME[l.who]}가 말해요</div></div>`, { t: `${sc.title} · 나는 ${NAME[role]}`, onBack: leave });
        const my = scr; play(l.en, l.who).then(() => { if (my === scr) setTimeout(advance, 350); });
      } else {
        const st = o.test ? 4 : (D.trim && round === 2 ? 1 : startN4(l));
        drill(l, st, { ctx: "N4", flowPrev: !!(prev && prev.who !== l.who), test: o.test, testKey: o.testKey, role, maxTries: o.test ? 2 : (D.trim && round === 2 ? 1 : 3), onBack: leave }, advance);
      }
    };
    nextLine();
  }
  const switchScreen = (role, firstLine, art1, nextFn) => {
    show(`<div class="card1">${avatar(role, 1)}<h2>이제 나는 ${NAME[role]}!</h2><p>역할을 바꿔서 한 번 더 해요 🔁</p><button class="btn good big" id="n">시작 ▶</button></div>`, { onBack: leave });
    $("#n").onclick = nextFn;
  };
  function stepN4(n) {
    return (next) => {
      const sc = SC[n - 1], r1 = D.role, r2 = OTHER[r1];
      const roundDone = (round, cont) => () => { const got = sc.lines.filter((l) => l.who === (round === 1 ? r1 : r2)).reduce((a, l) => a + R(l.id).star, 0); show(`<div class="card1"><h2>🎬 ${round === 1 ? "한 판 끝!" : "두 판 모두 끝!"}</h2><p>${NAME[round === 1 ? r1 : r2]} 줄 별 ${stars(got) || "✨"}</p><button class="btn good" id="n">다음 ▶</button></div>`, { onBack: leave }); $("#n").onclick = cont; };
      show(`<div class="card1">${avatar(r1, 1)}<h2>역할극! 나는 ${NAME[r1]}</h2><p>${esc(sc.title)}</p><button class="btn good big" id="n">시작 ▶</button></div>`, { onBack: leave });
      $("#n").onclick = () => roleplay(sc, r1, 1, { choices: true }, roundDone(1, () => switchScreen(r2, null, null, () => roleplay(sc, r2, 2, { choices: true }, roundDone(2, next)))));
    };
  }

  // Day 7: 두 라운드 모두 H4 시작, 첫 시도만 기록
  function stepTest() {
    return (next) => {
      const r1 = D.role, r2 = OTHER[r1], order2 = [3, 4, 5, 0, 1, 2];
      const runRound = (role, order, round, cont) => { let k = 0; const nx = () => { if (k >= order.length) return cont(); const sc = SC[order[k++]]; roleplay(sc, role, round, { test: true, testKey: "r" + round }, nx); }; nx(); };
      show(`<div class="card1">${avatar(r1, 1)}<h2>🎬 처음부터 끝까지!</h2><p>나는 ${NAME[r1]}. 그림만 보고 말해 봐요.</p><button class="btn good big" id="n">시작 ▶</button></div>`, { onBack: leave });
      $("#n").onclick = () => runRound(r1, [0, 1, 2, 3, 4, 5], 1, () => {
        show(`<div class="card1">${avatar(r2, 1)}<h2>이제 나는 ${NAME[r2]}!</h2><p>이번엔 <b>4번 그림부터!</b> 같은 방법으로 해요.</p><button class="btn good big" id="n2">시작 ▶</button><button class="link" id="rest">쉬었다가 할래요</button></div>`, { onBack: leave });
        $("#n2").onclick = () => runRound(r2, order2, 2, next); $("#rest").onclick = () => { D.roundPaused = true; finishDay(); };
      });
    };
  }
  // 다시 말하기 (Day 7 시험)
  function stepRetell() {
    return (next) => {
      let i = 0, pts = 0; D.retell = [];
      const one = () => {
        if (i >= 6) return all();
        const sc = SC[i++];
        const me = show(`<div class="turn">${art(sc, "wide")}<div class="ic full">${esc(sc.emoji)}</div><div class="st">이 그림을 영어로 말해 봐요!</div><div class="dots">${[0, 1, 2, 3, 4, 5].map((k) => (k === sc.n - 1 ? "●" : "○")).join("")}</div>
          <div class="row"><button class="b2" id="h">🎵 첫 소리 듣기</button></div><div class="row check"><button class="btn good" data-p="2">📖 문장으로 말했어요 ⭐⭐</button><button class="btn" data-p="1">🙂 대사·단어로 말했어요 ⭐</button><button class="btn soft" data-p="0">🤔 못 했어요</button></div></div>`, { t: "다시 말하기", onBack: leave });
        $("#h").onclick = () => play(sc.sum, "", { until: sumUntil(sc) || 0.9 });
        app.querySelectorAll("[data-p]").forEach((b) => (b.onclick = () => { const p = +b.dataset.p; pts += p; D.retell.push(p); play(sc.sum, "").then(() => { if (me === scr) one(); }); }));
      };
      const all = () => {
        S.days[7] = S.days[7] || {}; S.days[7].retellPts = pts; save();
        show(`<div class="card1"><h2>🎉 이야기 점수 ${pts}/12</h2><p>마지막으로 6문장을 이어서 한 번 말해 봐요!</p><div class="sums">${SC.map((s) => `<div>${s.emoji} ${S.set.showText ? esc(s.sum) : ""}</div>`).join("")}</div><button class="btn good" id="n">👏 다 했어요</button></div>`, { onBack: leave });
        (async () => { const my = scr; for (const s of SC) { if (my !== scr) return; await play(s.sum, ""); await wait(300); } })();
        $("#n").onclick = next;
      };
      show(`<div class="card1"><h2>📖 이야기 들려주기</h2><p>그림을 하나씩 보고 영어로 말해 봐요.<br>틀려도 괜찮아요!</p><button class="btn good big" id="n">시작 ▶</button></div>`, { onBack: leave });
      $("#n").onclick = one;
    };
  }
  // 마무리
  function stepE(n) {
    return (next) => {
      if (n === 7) return next();
      const sc = SC[n - 1];
      turn({ sc, who: "", ic: sc.emoji, en: sc.sum, ko: sc.sumKo, words: sc.sum.split(/\s+/).length, label: "오늘 이야기를 한마디로! 📖", onBack: leave,
        hint: () => play(sc.sum, ""), model: (rate) => play(sc.sum, "", { rate }), done: () => next() });
    };
  }
  function finishDay() {
    const n = D.day, mins = Math.round(elapsedMin() * 10) / 10;
    // 하루 별: 오늘 한 줄의 별 + 보너스
    let st = D.bonusStars; D.touched.forEach((id) => { st += R(id).star; });
    // 의심스러운 줄: 점검에서 소리가 짧았거나 H3 이상으로 한 번에 오른 줄, 같은 줄이 연달아 못 한 줄
    const sus = Object.assign({}, D.sus); D.touched.forEach((id) => { const h = R(id).hist; if (!sus[id] && h.length >= 2 && h.slice(-2).every((x) => x !== "f")) sus[id] = "repeat"; });
    const weak = [...D.touched].filter((id) => R(id).weak), mean = [...D.touched].filter((id) => R(id).mean && R(id).last === n);
    // 밀린 줄: 오늘 막힌 줄 → 내일 복습에 추가(교체가 아니라 추가)
    weak.forEach((id) => { if (S.pending.indexOf(id) < 0 && S.skip.indexOf(id) < 0) S.pending.push(id); });
    S.pending = S.pending.filter((id) => R(id).weak || sus[id]); sus && Object.keys(sus).forEach((id) => { if (sus[id] === "repeat" && S.pending.indexOf(id) < 0) S.pending.push(id); });
    const prev = S.days[n] || {};
    S.days[n] = Object.assign(prev, { done: !D.roundPaused, date: iso(new Date()), minutes: mins, stars: Math.round(st * 2) / 2, role: D.role, sus, weak, mean, skipped: D.skipped.slice(), honest: D.honest, trim: !!D.trim, rLines: D.rLines || 0, newLines: n < 7 ? SC[n - 1].lines.map((l) => l.id) : [] });
    save();
    show(`<div class="card1 fin"><div class="big">${D.roundPaused ? "😴" : "🎉"}</div><h2>${D.roundPaused ? "쉬었다가 또 해요!" : `Day ${n} 끝!`}</h2><p>오늘 별 ${stars(st) || "✨"}</p>
      ${n < 7 && !D.roundPaused ? `<p class="goal">내일은 ${esc(SC[n].title)}!</p>` : ""}
      <div class="row"><button class="btn" id="par">👨‍👩‍👧 부모 확인</button><button class="btn good" id="hm">처음으로</button></div></div>`, { onBack: home });
    $("#hm").onclick = home; $("#par").onclick = () => parent(n);
  }
  function startDay(n) {
    D = { day: n, role: n === 1 ? null : OTHER[(S.days[n - 1] && S.days[n - 1].role) || "J"], start: Date.now(), touched: new Set(), sus: {}, skipped: [], honest: 0, bonusDone: {}, bonusStars: 0, trim: false };
    S.set.lastDay = n; save();
    const steps = n < 7
      ? [stepIntro(n), stepW(n), stepR(n), stepN1(n), stepN2(n), stepGate(n), stepN3(n), stepN4(n), stepE(n)]
      : [stepIntro(7), stepR(7), stepGate(7), stepN3(7), stepTest(), stepRetell()];
    if (n === 7) { steps[0] = (next) => { show(`<div class="intro"><h2>Day 7 · 처음부터 끝까지!</h2><p class="goal">${esc(B.days[7].goal)}</p><div class="rolepick"><b>먼저 할 캐릭터를 골라요</b><div class="row"><button class="char J" data-r="J">${avatar("J", 1)}<span>JJ</span></button><button class="char M" data-r="M">${avatar("M", 1)}<span>Mikey</span></button></div></div><button class="btn good big" id="go" disabled>시작! ▶</button></div>`, { onBack: leave }); app.querySelectorAll(".char").forEach((b) => (b.onclick = () => { D.role = b.dataset.r; app.querySelectorAll(".char").forEach((x) => x.classList.toggle("sel", x === b)); $("#go").disabled = false; })); $("#go").onclick = next; }; }
    steps.push((next) => finishDay());
    runSteps(steps);
  }

  // ---------- 처음 화면 ----------
  function home() {
    D = null; const done = doneDays(), next = Math.min(7, done + 1);
    show(`<div class="home"><div class="hero2"><div class="avs">${avatar("J", 1)}${avatar("M", 1)}</div><h2>JJ &amp; Mikey · BACKROOMS</h2><p>7일 동안 이야기 속 JJ와 Mikey가 되어 말해 봐요 🎬</p></div>
      <div class="days">${[1, 2, 3, 4, 5, 6, 7].map((d) => {
        const dd = S.days[d] || {}, ok = dd.done, lock = d > done + 1, sc = d < 7 ? SC[d - 1] : null;
        return `<button class="dcard ${ok ? "ok" : ""} ${d === next && !ok ? "now" : ""}" data-d="${d}" ${lock ? "disabled" : ""}><b>Day ${d}</b><span class="e">${sc ? sc.emoji : "🏁"}</span><span>${sc ? esc(sc.title) : "처음부터 끝까지"}</span><small>${ok ? stars(dd.stars || 0) || "✅" : lock ? "🔒" : "▶ 시작"}</small></button>`;
      }).join("")}</div>
      <div class="row"><button class="btn good big" id="go">${done >= 7 ? "다시 해 볼까요 ▶" : `Day ${next} 시작 ▶`}</button></div>
      <div class="row small"><button class="b2" id="par">👨‍👩‍👧 부모용</button><button class="b2" id="tx">📖 글자 ${S.set.showText ? "켬" : "끔"}</button></div></div>`, { onBack: () => { location.href = window.HOME_URL || "index.html"; } });
    app.querySelectorAll(".dcard").forEach((b) => (b.onclick = () => startDay(+b.dataset.d)));
    $("#go").onclick = () => startDay(done >= 7 ? 1 : next);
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
    const dd = S.days[n] || {}, pd = B.days[n], sc = n < 7 ? SC[n - 1] : null;
    const list = (ids, f) => ids && ids.length ? ids.map(f).join("") : "<li class='none'>없어요 👍</li>";
    const lineLi = (id, extra) => { const l = LBY[id]; return l ? `<li>${avatar(l.who)} <b>${esc(l.en)}</b> <small>${esc(l.ko)}</small>${extra || ""}</li>` : ""; };
    const susIds = Object.keys(dd.sus || {}).slice(0, 3);
    show(`<div class="parent"><h2>👨‍👩‍👧 Day ${n} 부모 요약</h2>
      <div class="tabs">${[1, 2, 3, 4, 5, 6, 7].map((d) => `<button class="b2 ${d === n ? "sel" : ""}" data-d="${d}">${d}</button>`).join("")}</div>
      <p>${sc ? `장면: <b>${esc(sc.title)}</b> — ${esc(sc.ko)}` : "처음부터 끝까지 이야기 들려주기"} ${dd.done ? `· 걸린 시간 ${dd.minutes || "?"}분 · 별 ${dd.stars || 0}` : "· 아직 안 했어요"}</p>
      ${sc ? `<p class="pt">🔊 소리 포인트: ${esc(sc.parent)}</p>` : ""}
      <h3>🔍 확인해 주세요 (의심스러운 줄 ${susIds.length})</h3><ul>${list(susIds, (id) => lineLi(id, ` <em>${esc(WHY[dd.sus[id]] || "")}</em> <button class="b2" data-ok="${id}">인정</button> <button class="b2 red" data-cancel="${id}">취소</button>`))}</ul>
      <h3>☆ 부분 성공·다시 연습할 줄</h3><ul>${list(dd.weak, (id) => lineLi(id))}</ul>
      <h3>🇰🇷 뜻 버튼을 쓴 줄</h3><ul>${list(dd.mean, (id) => lineLi(id))}</ul>
      ${dd.skipped && dd.skipped.length ? `<h3>⏭️ 오늘은 여기까지로 건너뛴 줄 (내일 복습 앞쪽)</h3><ul>${list(dd.skipped, (id) => lineLi(id))}</ul>` : ""}
      ${n === 7 ? parentTest(dd) : ""}
      <h3>🌟 부모가 칭찬할 줄 (최대 3개 · 별 +0.5)</h3><ul>${(sc ? sc.lines : []).map((l) => `<li>${avatar(l.who)} ${esc(l.en)} <button class="b2 ${((dd.pstars || []).indexOf(l.id) >= 0) ? "sel" : ""}" data-star="${l.id}">⭐</button></li>`).join("")}</ul>
      <p class="pt">오늘 부모가 할 한 가지: ${esc(pd.parent)}</p><p class="pt">전체 점검: 아이 점검 버튼 3종 + 소리 길이로만 판단해요. 음성 인식은 아직 없어요(2단계). 마이크가 없으면 아이 점검만 써요.</p>
      <div class="row"><button class="btn good" id="hm">처음으로</button></div></div>`, { t: "부모 요약", onBack: home });
    $("#hm").onclick = home;
    app.querySelectorAll(".tabs [data-d]").forEach((b) => (b.onclick = () => parent(+b.dataset.d)));
    app.querySelectorAll("[data-ok]").forEach((b) => (b.onclick = () => { delete S.days[n].sus[b.dataset.ok]; save(); parent(n); }));
    app.querySelectorAll("[data-cancel]").forEach((b) => (b.onclick = () => { const id = b.dataset.cancel, r = R(id); r.best = Math.max(0, r.best - 1); r.star = Math.min(r.star, 0.5); r.weak = true; delete S.days[n].sus[id]; if (S.pending.indexOf(id) < 0) S.pending.push(id); save(); parent(n); }));
    app.querySelectorAll("[data-star]").forEach((b) => (b.onclick = () => { const a = (S.days[n] = S.days[n] || {}).pstars = (S.days[n].pstars || []), id = b.dataset.star, k = a.indexOf(id); if (k >= 0) a.splice(k, 1); else if (a.length < 3) a.push(id); save(); parent(n); }));
  }
  function parentTest(dd) {
    const rows = { J: [0, 0, 0], M: [0, 0, 0] };
    Object.keys(S.test).forEach((k) => { const t = S.test[k]; if (t.day === 7 && rows[t.role]) rows[t.role][t.r === "full" ? 0 : t.r === "part" ? 1 : 2]++; });
    return `<h3>📊 Day 7 (그림만 H4, 첫 시도) · 두 라운드 같은 조건</h3><p>JJ 줄: 성공 ${rows.J[0]} · 부분 ${rows.J[1]} · 못함 ${rows.J[2]} / Mikey 줄: 성공 ${rows.M[0]} · 부분 ${rows.M[1]} · 못함 ${rows.M[2]}</p><p>이야기 점수: ${dd.retellPts != null ? dd.retellPts + "/12" : "아직"}</p>`;
  }

  home();
})();
