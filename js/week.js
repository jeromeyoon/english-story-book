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
  const POOL = {}; B.pool.forEach((p) => { POOL[p.id] = p; });
  const LADCELL = {}; B.ladders.forEach((L) => L.cells.forEach((c, i) => { LADCELL[L.id + "#" + (i + 1)] = c.en; }));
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
  S.v = 3;   // v3: 성공 기록을 모방/도움/독립 회상/미확인으로 나눠요(예전 기록은 그대로 읽어요)
  const save = () => store.set(S);
  const R = (id) => { const r = (S.lines[id] = S.lines[id] || { best: 0, star: 0, weak: false, mean: false, again: false, hist: [], last: 0 }); ['ind', 'imi', 'help', 'unc'].forEach((k) => { r[k] = r[k] || 0; }); return r; };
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


  // ---------- 성공 기록: 도움 수준을 나눠 남겨요 ----------
  // ind=독립 회상(듣고 앞말만으로 말함) · imi=모방 완료(정답을 듣고 따라 함) · help=글자·정답 다시 듣기 도움 · unc=미확인(마이크 없음·소리 짧음·못 들음)
  const KIND = { ind: "독립 회상", imi: "모방 완료", help: "글자·정답 도움", unc: "미확인" };
  const STAR = { ind: 1, imi: 0.5, help: 0.5, unc: 0 };
  function record(l, kind, meaning) {
    const r = R(l.id); r[kind]++; r.hist.push(kind[0]); if (r.hist.length > 8) r.hist.shift(); r.last = D ? D.day : r.last;
    r.star = Math.max(r.star, STAR[kind]); r.weak = kind === "help" || kind === "unc" ? true : kind === "ind" ? false : r.weak; r.again = false;
    if (meaning) r.mean = true;
    if (kind === "ind") r.best = Math.max(r.best, 3);
    if (D) { D.kinds[l.id] = kind; if (!/#/.test(l.id) && !D.inRev) D.touched.add(l.id); }   // 복습으로 다시 말한 줄은 그날의 '새 줄' 목록에 넣지 않아요
    save();
  }
  const stageOf = (l) => { const r = R(l.id); return r.ind >= 1 && !r.weak ? 3 : 1; };   // 처음·막힌 줄은 정답을 먼저 들어요(1), 해 본 줄은 앞말만 듣고 말해요(3)
  const h2n = (l) => l.h2 || null;

  // ---------- 이어지는 대화 화면 ----------
  // 한 화면 안에서 말풍선이 하나씩 나타나요. 컴퓨터 줄은 자동으로 들리고 바로 아이 차례가 와요. 줄마다 점검 버튼은 없어요.
  function stage({ t, sc, head, sub, onBack, stop, cls }) {
    const me = show(`<div class="turn dlg ${cls || ""}">${sc ? art(sc) : ""}<div class="top2"><b>${esc(head || "")}</b></div>${sub ? `<p class="sub2">${esc(sub)}</p>` : ""}
      <div class="bubs" id="bubs"></div>
      <div class="st" id="st"></div><div class="meter"><i id="bar"></i></div>
      <div class="row tools" id="tools" hidden><button class="b2" id="again">🔊 다시</button><button class="b2" id="slow">🐢 천천히</button><button class="b2" id="hint">💡 첫 소리</button><button class="b2" id="tx">📖 글자</button><button class="b2" id="ko">🇰🇷 뜻</button></div>
      <div class="row" id="speakRow" hidden><button class="btn good" id="done">✋ 다 했어요</button></div>
      ${stop ? `<button class="link" id="stop">오늘은 여기까지</button>` : ""}</div>`, { t: t || window.COURSE.title, onBack });
    const alive = () => me === scr, bubs = $("#bubs"), st = $("#st"), bar = $("#bar"), tools = $("#tools"), sp = $("#speakRow");
    let stopped = false;
    if ($("#stop")) $("#stop").onclick = () => { stopped = true; stopAudio(); if (mic) { mic.cancel(); mic = null; } stop(); };
    const status = (x) => { st.textContent = x; };
    // 말풍선: who J|M|"" , text 보임 여부는 글자 설정을 따라요
    function bubble(l, o = {}) {
      const el = document.createElement("div"); el.className = "bub " + (l.who || "f") + (o.me ? " me" : "") + (o.cls ? " " + o.cls : "");
      el.innerHTML = `${l.who ? avatar(l.who) : `<span class="av f">🎬</span>`}<div><b class="en"></b><small class="ko" hidden></small></div>`;
      const en = el.querySelector(".en"), ko = el.querySelector(".ko");
      const setEn = (show) => { en.textContent = show ? l.en : "🔊 ···"; };
      setEn(!!S.set.showText && !o.hideEn); ko.textContent = l.ko || "";
      bubs.appendChild(el); el.scrollIntoView && el.scrollIntoView({ block: "nearest" });
      return { el, setEn, showKo: () => { if (l.ko) ko.hidden = false; }, active: (a) => el.classList.toggle("active", a) };
    }
    // 컴퓨터(또는 모델) 줄: 말풍선 + 자동 재생
    async function hearLine(l, o = {}) {
      const b = bubble(l, o); status(o.label || "🎧 잘 들어요"); await play(l.en, l.who, o.rate ? { rate: o.rate } : {}); if (!alive()) return null; b.showKo(); return b;
    }
    // 내 줄: o.stage 1=먼저 정답을 듣고 따라 말함, 3=앞말만 듣고 말함. 줄마다 점검 버튼 없이 소리 감지로 이어져요.
    async function say(l, o = {}) {
      if (!alive()) return null;
      const stg = o.stage || stageOf(l), b = bubble(l, { me: true, hideEn: stg === 1 && !S.set.showText }); b.active(true);
      const need = l.words, minMs = Math.min(need <= 1 ? 400 : Math.round(need * 350), 2400);   // 소리 감지는 3초에서 끝나서 상한 2.4초(9단어 이상도 정상 발화가 '짧음'이 되지 않게)
      let shown = !!S.set.showText, textUsed = shown, replayed = false, meaning = false;
      tools.hidden = false; $("#hint").hidden = !h2n(l) || stg === 1 && false;
      if (shown) b.setEn(true);
      if (stg === 1) { status("🎧 이렇게 말해요"); b.setEn(shown); await play(l.en, l.who); if (!alive()) return null; }
      else if (o.cue) { status("🎧 잘 들어요"); await o.cue(); if (!alive()) return null; }
      let manual = !(window.Talk && Talk.OK), micOk = !manual, s = null, outcome = null;
      const once = () => new Promise((resolve) => {
        let settled = false; const fin = (r) => { if (settled) return; settled = true; resolve(r); };
        const tool = (fn) => () => { if (mic) { mic.cancel(); mic = null; } fin({ type: "tool", fn }); };
        $("#again").onclick = tool(() => { replayed = true; return play(l.en, l.who); });
        $("#slow").onclick = tool(() => { replayed = true; return play(l.en, l.who, { rate: 0.7 }); });
        $("#hint").onclick = tool(() => play(l.en, l.who, { until: h2Until(l) || 0.8 }));
        $("#tx").onclick = () => { shown = !shown; if (shown) textUsed = true; b.setEn(shown); S.set.showText = shown; save(); };
        $("#ko").onclick = () => { meaning = true; b.showKo(); };
        sp.hidden = false; $("#done").onclick = () => { const st0 = mic && mic.stats ? mic.stats() : null; if (mic) { mic.cancel(); mic = null; } fin({ type: "done", s: st0 }); };
        if (manual) { status("✋ 말하고 눌러요"); return; }
        status("🎤 말해 보세요!");
        mic = Talk.listen({ timeout: 9000, onLevel: (v) => { bar.style.width = Math.round(v * 100) + "%"; }, onHeard: (x) => fin({ type: "heard", s: x }), onNone: (x) => fin({ type: "none", s: x }), onFail: () => fin({ type: "fail" }) });
      });
      for (let guard = 0; guard < 12; guard++) {
        const r = await once(); if (!alive()) return null; bar.style.width = "0";
        if (r.type === "tool") { status("🎧 잘 들어요"); await r.fn(); if (!alive()) return null; continue; }
        if (r.type === "fail") { manual = true; micOk = false; continue; }
        s = r.s; outcome = r.type; break;
      }
      mic = null; sp.hidden = true; tools.hidden = true; b.active(false); b.setEn(shown || false); b.showKo();
      // 성공의 종류: 마이크가 없거나 소리가 짧으면 '미확인'. 글자를 봤거나(1단계 제외) 정답을 다시 들으면 '도움'. 강제로 다시 시키지는 않아요.
      const heard = micOk && s && s.voiced >= minMs;
      const kind = !heard ? "unc" : textUsed ? "help" : stg === 1 ? "imi" : replayed ? "help" : "ind";
      record(l, kind, meaning); status(kind === "unc" ? "괜찮아요! 계속해요 🙂" : "👍"); b.el.classList.add("k-" + kind);
      return kind;
    }
    return { alive, bubble, hearLine, say, status, stopped: () => stopped, me, hear: (l) => play(l.en, l.who) };
  }

  // ---------- 하루 진행 ----------
  function runSteps(steps) { let i = 0; const next = () => { const f = steps[i++]; if (f) f(next); }; next(); }
  const leave = () => { if (confirm("오늘 하던 걸 멈출까요? (한 줄씩 한 건 저장돼요)")) home(); };
  const elapsedMin = () => (Date.now() - D.start) / 60000;
  function skipRest(rest) { rest.forEach((l) => { if (S.skip.indexOf(l.id) < 0) S.skip.push(l.id); R(l.id).weak = true; }); D.skipped.push.apply(D.skipped, rest.map((l) => l.id)); save(); }
  const LVTXT = { 1: "짧은 말 (한 줄 3~6단어)", 2: "조금 더 긴 말 (6~9단어)", 3: "긴 말 (9~12단어)", 4: "영상 속 진짜 문장 듣고 따라 말하기" };
  const studyDays = () => B.days.filter((d) => !d.check).map((d) => d.n);
  const prevStudy = (n) => { const a = studyDays().filter((x) => x < n); return a.length ? DAYS[a[a.length - 1]] : null; };   // n 은 날 번호(숫자)
  const dialogOf = (d) => (d && d.lv <= 3 ? B.dialogs[d.s + "-" + d.lv] : null);

  // 소개 + 역할 고르기 (한 화면, 눌러야 하는 건 시작 한 번)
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

  // 복습: 전날 2줄 + 3일 전 1줄 + 7일 전 1줄 (학습일 기준), 모자라면 막힌 줄로 채워 하루 최대 4줄
  const REV_PLAN = [[1, 2], [3, 1], [7, 1]];
  function pickFrom(dayN, k, seen) {
    const dd = S.days[dayN], pd = DAYS[dayN]; if (!pd) return [];
    let ids = dd && dd.touched ? dd.touched.slice() : (pd.lv <= 3 ? dialogOf(pd).lines.map((l) => l.id) : B.lv4[pd.s].map((l) => l.id));
    const sc = (id) => { const r = R(id); return (r.weak ? 100 : 0) + (r.unc ? 10 : 0) - r.ind; };
    ids = ids.filter((id) => LBY[id] && !seen.has(id)).sort((a, b) => sc(b) - sc(a));
    return ids.slice(0, k).map((id) => LBY[id]);
  }
  function reviewList(n) {
    const sd = studyDays(), idx = sd.indexOf(n), seen = new Set(), out = [];
    REV_PLAN.forEach(([back, k]) => { const dn = sd[idx - back]; if (dn == null) return; pickFrom(dn, k, seen).forEach((l) => { seen.add(l.id); out.push({ l, back }); }); });
    const fill = S.skip.concat(S.pending).filter((id, i, a) => LBY[id] && !seen.has(id) && a.indexOf(id) === i);
    for (const id of fill) { if (out.length >= 4) break; seen.add(id); out.push({ l: LBY[id], back: 0 }); }
    const used = new Set(out.map((x) => x.l.id)); S.skip = S.skip.filter((id) => !used.has(id)); S.pending = S.pending.filter((id) => !used.has(id)); save();
    return out.slice(0, 4);
  }
  const REVLBL = { 1: "어제 말", 3: "3일 전 말", 7: "7일 전 말", 0: "다시 해 볼 말" };
  function stepR(n) {
    return async (next) => {
      const all = reviewList(n); D.rev = all.map((x) => ({ id: x.l.id, back: x.back }));
      if (!all.length) return next();
      D.inRev = true;
      const st = stage({ t: "지난 말 다시", sc: SIT[all[0].l.s] || null, head: "🔁 지난 말을 다시 해 봐요", onBack: leave, stop: () => { skipRest(all.map((x) => x.l)); next(); } });
      for (const x of all) {
        const l = x.l, dl = B.dialogs[l.d], prev = dl && l.i > 0 && dl.lines[l.i - 1].who !== l.who ? dl.lines[l.i - 1] : null;
        st.status(REVLBL[x.back]); const k = await st.say(l, { cue: () => (prev ? st.hear(prev) : ding()) }); if (k == null || st.stopped()) return;
      }
      D.inRev = false; next();
    };
  }

  // 대화 한 판 (2번 주고받기): 한 화면에서 이어져요
  async function roleplay(dlg, role, onStop) {
    const st = stage({ t: `${dlg.k} · 나는 ${NAME[role]}`, sc: SIT[dlg.s], head: `나는 ${NAME[role]}`, onBack: leave, stop: () => onStop(dlg.lines.filter((l) => l.who === role)) });
    for (let i = 0; i < dlg.lines.length; i++) {
      const l = dlg.lines[i], prev = i > 0 ? dlg.lines[i - 1] : null;
      if (l.who !== role) { if (!(await st.hearLine(l)) ) return false; await wait(120); }
      else { const k = await st.say(l, { cue: prev && prev.who !== role ? null : () => ding() }); if (k == null || st.stopped()) return false; await wait(120); }
    }
    return true;
  }
  // 한 판이 끝나면 점검은 한 번만: 막힌 줄만 눌러 표시해요
  function recap(dlg, role, btn, cont) {
    const mine = dlg.lines.filter((l) => l.who === role);
    show(`<div class="card1"><h2>🎬 한 판 끝!</h2><p>${esc(NAME[role])} 줄 중에 막힌 줄이 있으면 눌러요 (없으면 그냥 다음!)</p>
      <div class="chips">${mine.map((l) => `<button class="chip" data-id="${l.id}"><b>${esc(l.ko)}</b></button>`).join("")}</div>
      <button class="btn good big" id="n">${esc(btn)}</button></div>`, { onBack: leave });
    app.querySelectorAll(".chip").forEach((c) => (c.onclick = () => { const on = c.classList.toggle("sel"), r = R(c.dataset.id); if (on) { r.weak = true; r.hard = (r.hard || 0) + 1; D.hard.add(c.dataset.id); } else { D.hard.delete(c.dataset.id); } save(); }));
    $("#n").onclick = cont;
  }
  function stepRP(n) {
    return (next) => {
      const d = DAYS[n], dlg = B.dialogs[d.s + "-" + d.lv], r1 = D.role, r2 = OTHER[r1];
      const stopAll = (rest) => { skipRest(rest); next(); };
      (async () => {
        if (!(await roleplay(dlg, r1, stopAll))) return;
        recap(dlg, r1, `이제 나는 ${NAME[r2]}! ▶`, async () => {
          if (!(await roleplay(dlg, r2, stopAll))) return;
          recap(dlg, r2, "🪜 방금 한 말, 더 길게 ▶", next);
        });
      })();
    };
  }
  // Lv4: 영상 속 진짜 문장 4줄 듣고 따라 말하기
  function stepL4(n) {
    return async (next) => {
      const d = DAYS[n], ls = B.lv4[d.s], st = stage({ t: "영상 속 문장", sc: SIT[d.s], head: "🎬 영상 속 진짜 문장", sub: "영상에 나온 말이에요. 듣고 따라 해요!", onBack: leave, stop: () => { skipRest(ls); next(); } });
      for (const l of ls) { const k = await st.say(l, { cue: () => play(l.en, "", { until: h2Until(l) || 0.8 }) }); if (k == null || st.stopped()) return; await wait(120); }
      next();
    };
  }
  // 문장 사다리: 방금 한 말을 그 자리에서 한 칸 더 길게
  function ladderLine(L, step) { const c = L.cells[step - 1]; return { id: L.id + "#" + step, who: "", en: c.en, ko: c.ko, words: c.words, h2: c.words <= 3 ? null : c.words >= 7 ? 3 : 2, d: "LAD", s: L.s }; }
  function stepLad(n) {
    return async (next) => {
      const d = DAYS[n], [, hi] = B.ladRange[d.lv], ls = B.ladders.filter((x) => x.s === d.s), todayDlg = d.lv <= 3 ? d.s + "-" + d.lv : null;
      const st = stage({ t: "말 늘리기", sc: SIT[d.s], head: "🪜 방금 한 말, 한 칸 더 길게!", sub: d.lv === 1 ? "대화에서 한 말을 크게 한 번 더!" : "아까 말한 문장에 말을 조금 더 붙여요", onBack: leave, stop: () => next(), cls: "lad" });
      for (const L of ls) {
        const cell = L.cells[hi - 1], line = ladderLine(L, hi), rec = (S.lad[L.id] = S.lad[L.id] || { top: 0 });
        if (hi > 2) { const a = ladderLine(L, hi - 1); a.who = ""; if (!(await st.hearLine(a, { label: "🎧 아까 말한 문장" }))) return; await wait(100); }
        else if (cell.link && todayDlg && cell.link.indexOf(todayDlg + " ") === 0) st.status("💬 방금 대화에 나온 말이에요");
        const k = await st.say(line, { cue: hi > 2 ? null : () => ding() }); if (k == null || st.stopped()) return;
        rec.top = Math.max(rec.top, hi); save(); await wait(150);
      }
      next();
    };
  }

  // ---------- 점검일 (7·14·21·28일): 겹치지 않는 20줄 소리 듣고 뜻 말하기 ----------
  const toks = (s) => (s.toLowerCase().replace(/[’]/g, "'").match(/[a-z]+(?:'[a-z]+)?/g) || []);
  function exposedWords() {
    const w = new Set(); Object.keys(S.lines).forEach((id) => { const r = S.lines[id]; if (!(r.ind || r.imi || r.help || r.unc)) return; const t = LBY[id] ? LBY[id].en : LADCELL[id]; if (t) toks(t).forEach((x) => w.add(x)); }); return w;
  }
  const seenInChecks = () => { const s = new Set(); Object.keys(S.check).forEach((k) => (S.check[k].res || []).forEach((r) => s.add(r.id))); return s; };
  function pickCheck(n) {
    const sd = B.days.filter((d) => d.check).map((d) => d.n), c = sd.indexOf(n) + 1, seen = seenInChecks(), ex = exposedWords();
    const cov = (p) => { const t = toks(p.en); return t.length ? t.filter((x) => ex.has(x)).length / t.length : 0; };
    const fresh = B.pool.filter((p) => !seen.has(p.id)), mine = fresh.filter((p) => p.pref === c), rest = fresh.filter((p) => p.pref !== c);
    const chosen = mine.concat(rest).slice(0, 20); let again = 0;
    if (chosen.length < 20) { B.pool.filter((p) => seen.has(p.id)).slice(0, 20 - chosen.length).forEach((p) => { chosen.push(p); again++; }); }
    return chosen.map((p) => ({ p, group: cov(p) >= 0.8 ? "learned" : "new", repeat: seen.has(p.id) })).sort(() => Math.random() - 0.5);
  }
  const pct = (a, b) => (b ? Math.round((a / b) * 1000) / 10 : 0);
  function summarize(res) {
    const base = res.filter((r) => !r.repeat).length ? res.filter((r) => !r.repeat) : res, N = base.length;
    const first = (arr) => pct(arr.reduce((a, r) => a + (r.help ? 0 : r.g), 0), arr.length), all = (arr) => pct(arr.reduce((a, r) => a + r.g, 0), arr.length);
    const L = base.filter((r) => r.group === "learned"), W = base.filter((r) => r.group === "new");
    return { first: first(base), help: all(base), learned: first(L), nLearned: L.length, fresh: first(W), nFresh: W.length, n: N, repeat: res.length - N, margin: 20 };
  }
  function stepCheck(n) {
    return (next) => {
      const items = pickCheck(n); let i = 0; const res = [];
      show(`<div class="card1"><h2>📋 Day ${n} 점검</h2><p>영상에 나온 문장 ${items.length}개를 소리로만 들려줘요. 글자는 보이지 않아요.<br>아이가 뜻을 한국어로 말하면 부모님이 눌러 주세요. 틀려도 괜찮아요!</p><p class="note">처음 들려준 소리로 알았는지, 다시 듣고 알았는지를 따로 기록해요. 20줄이라 결과는 ±약 20%p 흔들려요.</p><button class="btn good big" id="n">시작 ▶</button></div>`, { onBack: leave });
      const one = () => {
        if (i >= items.length) return end(); const it = items[i++], p = it.p; let replays = 0;
        show(`<div class="turn"><div class="st">🎧 ${i}/${items.length} · 잘 들어요</div><div class="ic full">🔊</div>
          <div class="row"><button class="b2" id="a">🔊 다시</button><button class="b2" id="s">🐢 천천히</button></div>
          <div class="row"><button class="b2" id="mn">👨‍👩‍👧 정답 뜻 보기</button></div><p class="pt" id="mean" hidden>${esc(p.ko)}</p>
          <p class="pt">👨‍👩‍👧 부모님이 눌러요</p><div class="row check"><button class="btn good" data-g="1">⭕ 뜻을 말했어요</button><button class="btn" data-g="0.5">🔺 조금 알아요</button><button class="btn soft" data-g="0">✖️ 몰라요</button></div></div>`, { t: "점검", onBack: leave });
        play(p.en, ""); $("#a").onclick = () => { replays++; play(p.en, ""); }; $("#s").onclick = () => { replays++; play(p.en, "", { rate: 0.7 }); };
        $("#mn").onclick = () => { $("#mean").hidden = !$("#mean").hidden; };
        app.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => { res.push({ id: p.id, g: +b.dataset.g, help: replays > 0, group: it.group, repeat: it.repeat }); one(); }));
      };
      const end = () => {
        const sm = summarize(res); S.check[n] = Object.assign({ date: iso(new Date()), res }, sm); D.checkRate = sm.first; save();
        show(`<div class="card1"><h2>🎉 점검 끝!</h2><p>처음 들은 소리로 알아들은 줄 <b>${sm.first}%</b> <small>(±약 ${sm.margin}%p)</small></p><p>다시 듣고 알아들은 것까지 <b>${sm.help}%</b></p><p class="note">배운 말로 된 줄 ${sm.learned}% (${sm.nLearned}줄) · 새 줄 ${sm.fresh}% (${sm.nFresh}줄)${sm.repeat ? ` · 다시 나온 줄 ${sm.repeat}개는 뺐어요` : ""}<br>20줄 점검이라 작은 차이는 의미가 없어요. 영상 전체를 이해한 정도가 아니라, 이 줄들을 소리로 알아들은 정도예요.</p><button class="btn good" id="n">다음 ▶</button></div>`, { onBack: leave });
        $("#n").onclick = next;
      };
      $("#n").onclick = one;
    };
  }
  // 점검일: 막힌 줄 복습 (최대 6줄, 점검 문항만 빼고 모든 대화 포함)
  function stepWeak(n) {
    return async (next) => {
      const cand = Object.keys(S.lines).filter((id) => LBY[id] && (S.lines[id].weak || S.lines[id].again)).sort((a, b) => R(a).ind - R(b).ind), by = {}, ids = [];
      cand.forEach((id) => { (by[LBY[id].s] = by[LBY[id].s] || []).push(id); });   // 상황 A~F 에서 골고루 (상황 C 대화도 포함)
      for (let r = 0; ids.length < 6 && r < 6; r++) Object.keys(by).forEach((k) => { if (ids.length < 6 && by[k][r]) ids.push(by[k][r]); });
      if (!ids.length) return next();
      D.inRev = true;
      const st = stage({ t: "막혔던 줄", sc: SIT[LBY[ids[0]].s] || null, head: "🔁 막혔던 줄 다시", onBack: leave, stop: () => next() });
      for (const id of ids) { const l = LBY[id], k = await st.say(l, { stage: 1 }); if (k == null || st.stopped()) return; await wait(100); }
      D.inRev = false; next();
    };
  }

  function finishDay() {
    const n = D.day, mins = Math.round(elapsedMin() * 10) / 10;
    const kinds = { ind: 0, imi: 0, help: 0, unc: 0 }, kmap = {}; Object.keys(D.kinds).forEach((id) => { kinds[D.kinds[id]]++; kmap[id] = D.kinds[id]; });
    let st = 0; Object.keys(D.kinds).forEach((id) => { st += STAR[D.kinds[id]]; });
    const sus = {}; Object.keys(D.kinds).forEach((id) => { if (D.kinds[id] === "unc" && LBY[id]) sus[id] = "unc"; });
    const weak = Object.keys(D.kinds).filter((id) => LBY[id] && (R(id).weak)).concat([...D.hard]).filter((id, i, a) => a.indexOf(id) === i), mean = [...D.touched].filter((id) => R(id).mean && R(id).last === n);
    weak.forEach((id) => { if (S.pending.indexOf(id) < 0 && S.skip.indexOf(id) < 0) S.pending.push(id); });
    S.pending = S.pending.filter((id) => LBY[id] && R(id).weak);
    const d = DAYS[n], prev = S.days[n] || {};
    S.days[n] = Object.assign(prev, { done: true, date: iso(new Date()), minutes: mins, stars: Math.round(st * 2) / 2, role: D.role, sus, weak, mean, skipped: D.skipped.slice(), kinds, kmap, touched: [...D.touched], rev: D.rev || [], checkRate: D.checkRate != null ? D.checkRate : undefined });
    save();
    const nx = DAYS[n + 1];
    show(`<div class="card1 fin"><div class="big">🎉</div><h2>Day ${n} 끝!</h2><p>${d.check ? `점검 ${D.checkRate != null ? D.checkRate + "%" : ""}` : `오늘 별 ${stars(st) || "✨"}`}</p>
      ${nx ? `<p class="goal">내일은 ${nx.check ? "점검 📋" : esc(SIT[nx.s].ko)}!</p>` : `<p class="goal">28일 끝! 정말 잘했어요 🏆</p>`}
      <div class="row"><button class="btn" id="par">👨‍👩‍👧 부모 확인</button><button class="btn good" id="hm">처음으로</button></div></div>`, { onBack: home });
    $("#hm").onclick = home; $("#par").onclick = () => parent(n);
  }
  function startDay(n) {
    const d = DAYS[n], pr = prevStudy(n), pdd = pr && S.days[pr.n];
    D = { day: n, role: n === 1 || d.check || d.lv > 3 ? (n === 1 ? null : "J") : OTHER[(pdd && pdd.role) || "M"], start: Date.now(), touched: new Set(), kinds: {}, hard: new Set(), skipped: [], rev: [] };
    S.set.lastDay = n; save();
    const steps = d.check ? [stepCheck(n), stepWeak(n)]
      : d.lv <= 3 ? [stepIntro(n), stepR(n), stepRP(n), stepLad(n)] : [stepIntro(n), stepR(n), stepL4(n), stepLad(n)];   // 대화(문장)로 바로 시작, 사다리는 대화 뒤에
    steps.push(() => finishDay());
    runSteps(steps);
  }

  // ---------- 처음 화면 ----------
  function home() {
    D = null; const done = doneDays(), next = Math.min(28, done + 1);
    show(`<div class="home"><div class="hero2"><div class="avs">${avatar("J", 1)}${avatar("M", 1)}</div><h2>JJ &amp; Mikey · BACKROOMS</h2><p>4주 동안 영상에서 자주 나오는 줄을 알아듣고 따라 말해 봐요 🎬<br><small>Lv1 → Lv4 · 7일마다 점검 📋</small></p></div>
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
  const WHY = { unc: "소리를 확인하지 못했어요(마이크 없음·짧음)", short: "소리가 짧았는데 '다 말했어요'를 눌렀어요", jump: "한 번에 높은 단계로 올랐어요", repeat: "두 번 연속 막혔어요" };
  const sumKinds = (arr) => { const t = { ind: 0, imi: 0, help: 0, unc: 0 }; arr.forEach((k) => { if (k) ["ind", "imi", "help", "unc"].forEach((x) => { t[x] += k[x] || 0; }); }); return t; };
  const kindLine = (k) => { const n = k.ind + k.imi + k.help + k.unc; return n ? `독립 회상 ${pct(k.ind, n)}% · 모방 ${pct(k.imi, n)}% · 도움 ${pct(k.help, n)}% · 미확인 ${pct(k.unc, n)}% (${n}줄)` : "기록 없음"; };
  function parent(n) {
    const dd = S.days[n] || {}, d = DAYS[n], sc = d.s ? SIT[d.s] : null, ck = S.check[n];
    const list = (ids, f) => ids && ids.length ? ids.map(f).join("") : "<li class='none'>없어요 👍</li>";
    const lineLi = (id, extra) => { const l = LBY[id]; return l ? `<li>${l.who ? avatar(l.who) : "🎬"} <b>${esc(l.en)}</b> <small>${esc(l.ko || "")}</small>${extra || ""}</li>` : ""; };
    const susIds = Object.keys(dd.sus || {}).filter((id) => LBY[id]).slice(0, 3), pdlg = dialogOf(d);
    const ckRows = Object.keys(S.check).map(Number).sort((a, b) => a - b).map((k) => `<li>Day ${k}: 처음 들은 소리로 <b>${S.check[k].first != null ? S.check[k].first : S.check[k].rate}%</b>${S.check[k].help != null ? ` · 다시 듣고 ${S.check[k].help}%` : ""} (±약 20%p)</li>`).join("");
    const all = sumKinds(Object.keys(S.days).map((k) => S.days[k].kinds)), day = dd.kinds ? kindLine(dd.kinds) : "";
    const items = ck && ck.res ? `<h3>📋 문항별 결과</h3><ul>${ck.res.map((r) => { const p = POOL[r.id]; return p ? `<li><b>${esc(p.en)}</b> <small>${esc(p.ko)}</small> ${r.g === 1 ? "⭕" : r.g === 0.5 ? "🔺" : "✖️"}${r.help ? " (다시 듣고)" : ""}${r.repeat ? " (다시 나온 줄)" : ""}</li>` : ""; }).join("")}</ul>` : "";
    show(`<div class="parent"><h2>👨‍👩‍👧 Day ${n} 부모 요약</h2>
      <div class="tabs">${B.days.map((x) => `<button class="b2 ${x.n === n ? "sel" : ""}" data-d="${x.n}">${x.n}</button>`).join("")}</div>
      <p>${sc ? `상황: <b>${esc(sc.ko)}</b> · Lv${d.lv}` : "점검일 (겹치지 않는 20줄 소리 듣고 뜻 말하기)"} ${dd.done ? `· 걸린 시간 ${dd.minutes || "?"}분 · 별 ${dd.stars || 0}` : "· 아직 안 했어요"}</p>
      ${day ? `<p class="pt">오늘 말한 줄: ${esc(day)}</p>` : ""}
      <p class="pt">지금까지 전체: ${esc(kindLine(all))}<br>독립 회상은 앞말만 듣고 소리 내어 말한 줄이에요. 미확인은 마이크가 없거나 소리가 짧아서 확인하지 못한 줄이고, 내일 이후 복습에 들어가요.</p>
      ${sc ? `<p class="pt">오늘 말: ${esc(sc.goal)}. 사다리는 방금 한 말을 한 칸씩 길게 하는 연습이에요.</p>` : ""}
      ${ck ? `<h3>📋 점검 결과</h3><ul><li>처음 들은 소리로 <b>${ck.first != null ? ck.first : ck.rate}%</b> (±약 20%p)${ck.help != null ? ` · 다시 듣고 ${ck.help}%` : ""}</li>${ck.nLearned != null ? `<li>배운 말로 된 줄 ${ck.learned}% (${ck.nLearned}줄) · 새 줄 ${ck.fresh}% (${ck.nFresh}줄)</li>` : ""}</ul>${items}` : ""}
      <h3>🔍 확인해 주세요 (미확인 줄 ${susIds.length})</h3><ul>${list(susIds, (id) => lineLi(id, ` <em>${esc(WHY[dd.sus[id]] || "")}</em> <button class="b2" data-ok="${id}">말했어요</button> <button class="b2 red" data-cancel="${id}">다시 연습</button>`))}</ul>
      <h3>☆ 막혀서 다시 연습할 줄</h3><ul>${list(dd.weak, (id) => lineLi(id))}</ul>
      <h3>🇰🇷 뜻 버튼을 쓴 줄</h3><ul>${list(dd.mean, (id) => lineLi(id))}</ul>
      ${dd.skipped && dd.skipped.length ? `<h3>⏭️ 오늘은 여기까지로 건너뛴 줄 (복습 앞쪽)</h3><ul>${list(dd.skipped, (id) => lineLi(id))}</ul>` : ""}
      ${ckRows ? `<h3>📊 점검 기록</h3><ul>${ckRows}</ul><p class="pt">점검 20줄은 오차가 커서 작은 차이는 의미가 없어요. 영상 전체를 이해한 정도가 아니라 이 줄들을 알아들은 정도예요.</p>` : ""}
      <p class="pt">참고: 4주 뒤(Day 24) 자막 줄 중 ‘단어를 거의 아는 줄’의 <b>단어 지식 상한 추정</b>은 약 45%(줄 단어의 80% 이상 아는 줄) / 33%(90% 이상)예요. 영상 50% 이해를 약속하지 않아요.</p>
      ${pdlg ? `<h3>🌟 부모가 칭찬할 줄 (최대 3개 · 별 +0.5)</h3><ul>${pdlg.lines.map((l) => `<li>${avatar(l.who)} ${esc(l.en)} <button class="b2 ${((dd.pstars || []).indexOf(l.id) >= 0) ? "sel" : ""}" data-star="${l.id}">⭐</button></li>`).join("")}</ul>` : ""}
      <p class="pt">판단 기준: 소리 길이만 봐요. 음성 인식은 아직 없어요(2단계). 아무 소리나 내도 통과할 수 있으니 부모 확인이 필요해요.</p>
      <div class="row"><button class="btn good" id="hm">처음으로</button></div></div>`, { t: "부모 요약", onBack: home });
    $("#hm").onclick = home;
    app.querySelectorAll(".tabs [data-d]").forEach((b) => (b.onclick = () => parent(+b.dataset.d)));
    app.querySelectorAll("[data-ok]").forEach((b) => (b.onclick = () => { const id = b.dataset.ok, r = R(id); r.ind++; r.weak = false; r.best = Math.max(r.best, 3); if (S.days[n].kmap) S.days[n].kmap[id] = "ind"; if (S.days[n].kinds) { S.days[n].kinds.unc = Math.max(0, S.days[n].kinds.unc - 1); S.days[n].kinds.ind++; } delete S.days[n].sus[id]; save(); parent(n); }));
    app.querySelectorAll("[data-cancel]").forEach((b) => (b.onclick = () => { const id = b.dataset.cancel, r = R(id); r.weak = true; delete S.days[n].sus[id]; if (S.pending.indexOf(id) < 0) S.pending.push(id); save(); parent(n); }));
    app.querySelectorAll("[data-star]").forEach((b) => (b.onclick = () => { const a = (S.days[n] = S.days[n] || {}).pstars = (S.days[n].pstars || []), id = b.dataset.star, k = a.indexOf(id); if (k >= 0) a.splice(k, 1); else if (a.length < 3) a.push(id); save(); parent(n); }));
  }

  home();
})();
