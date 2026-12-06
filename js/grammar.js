/* 문법 레슨 — 규칙 보기 → 듣기 → 빈칸 → (문장 바꾸기) → (짧은 대답) → 순서 맞추기. 레슨 데이터는 courses/<id>/data.js 의 GRAM */
(() => {
  const BASE = window.COURSE_BASE, KEY = "oq:" + window.COURSE_ID;
  const { speak, beep } = window.Sound;
  const app = document.getElementById("app"); app.classList.add("daily", "gram");
  const back = document.getElementById("back"), title = document.getElementById("title");
  const { LESSONS, SUBJECTS, byId, parts, en, blank, ko, wrong, wrongAns, tokens } = GRAM;
  const SUBJ = Object.fromEntries(SUBJECTS.map((s) => [s.k, s]));

  const store = {
    get() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } },
    set(o) { try { if (window.OQ) window.OQ.save(KEY, o); else localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} },
  };
  const iso = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const today = () => iso(new Date());
  const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
  const INTERVALS = [1, 3, 7, 14, 30];   // 틀린 문장 다시 보기 간격(일)
  const state = () => { const s = store.get(); s.lessons = s.lessons || {}; s.rev = s.rev || {}; s.talk = s.talk || {}; return s; };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const stars = (n, max = 3) => "⭐".repeat(n) + "<span class='dim'>" + "☆".repeat(max - n) + "</span>";
  const LABEL = { form: "문장", neg: "~이 아니에요 (부정문)", q: "~예요? (의문문)" };

  // 그림: 이 문장 전용 그림(it.scene)이 있으면 그것, 없으면 주어 카드(he · she · they …) + 작은 이모지
  const FB = `onerror="this.parentNode.classList.add('fb');this.remove()"`;
  const scene = (it, kind = "form") => {
    const c = (SUBJ[it.card] || {}).c || "#6cc4f2", mk = kind === "neg" ? '<i class="mk no">🚫</i>' : kind === "q" ? '<i class="mk qm">❓</i>' : "";   // 부정문: 🚫 · 의문문: ❓ 표시를 그림 위에
    
    return it.scene
      ? `<div class="scene big" style="--c:${c}"><span class="emo">${it.emoji}</span><img alt="" src="${BASE}img/story/${it.id}.jpg" ${FB}>${mk}</div>`
      : `<div class="scene big" style="--c:${c}"><span class="emo">${it.emoji}</span><img alt="" src="${BASE}img/subj/${it.card}.jpg" ${FB}><b class="badge">${it.emoji}</b>${mk}</div>`;
  };
  const mimi = (mood = "") => `<span class="pic mimi ${mood}"><span class="emo">🐰</span><img alt="" src="${BASE}img/mimi${mood ? "-" + mood : ""}.png" onerror="this.parentNode.classList.add('fb');this.remove()"></span>`;
  // 바뀌는 말(am/is/are, has/have, Do/Does …)에 색을 칠한 문장
  const marked = (it, kind) => { const P = parts(it, kind); return [esc(P.pre), `<mark>${esc(P.ans)}</mark>`, esc(P.post)].filter(Boolean).join(" ") + P.end; };

  let backFn = null, timers = [], cleanup = null;
  const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
  const show = (html, { t = window.COURSE.title, onBack = null } = {}) => {
    timers.forEach(clearTimeout); timers = []; if (cleanup) { cleanup(); cleanup = null; }
    app.innerHTML = html; title.textContent = t; backFn = onBack;
    back.style.visibility = onBack ? "visible" : "hidden"; app.scrollTop = 0;
  };
  back.addEventListener("click", () => backFn && backFn());
  const on = (sel, fn) => app.querySelectorAll(sel).forEach((el) => el.addEventListener("click", () => fn(el)));
  // 한국어 뜻은 처음에는 숨기고 "뜻 보기"를 누르면 보여요 (영어를 먼저 보게)
  const koHide = (t) => `<p class="ko kohide"><button class="koreveal" type="button">🇰🇷 뜻 보기</button><span class="kotext" hidden>${esc(t)}</span></p>`;
  app.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest(".koreveal"); if (!b) return; b.parentNode.querySelector(".kotext").hidden = false; b.hidden = true; });
  const bar = (i, n) => `<div class="progress"><i style="width:${Math.round(i / n * 100)}%"></i></div>`;

  function home() {
    const s = state(), next = LESSONS.find((L) => !s.lessons[L.id]);
    show(`
      <section class="hero">${mimi()}<div class="hello"><h2>Grammar Friends</h2><p>be 와 have 를 놀이처럼 익혀요 🎈</p></div></section>
      ${grewBox(Object.values(s.grew || {}).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 4), "💪 내가 늘었어요! (전에는 어려웠던 문장)")}
      ${dueList().length ? `<button class="btn good big" id="retry" style="width:100%;margin-bottom:18px">🔁 틀렸던 문장 다시 해 보기 <small>${dueList().length}개</small></button>` : ""}
      <div class="grid units">${LESSONS.map((L, n) => `
        <button class="card unit" data-l="${L.id}" style="--c:${L.color}">
          ${next && next.id === L.id ? '<em class="today">다음 차례</em>' : ""}
          <span class="big-emoji">${L.emoji}</span>
          <b>${n}. ${esc(L.title)}</b><span>${esc(L.ko)}</span>
          <span class="stars">${stars((s.lessons[L.id] || {}).stars || 0)}</span>
        </button>`).join("")}</div>
      <h3 class="sec">💬 Mimi와 이야기해요 <small>말하기 연습 · 틀림 없음</small></h3>
      <div class="grid units">${GRAM.DIALOGS.map((d) => `
        <button class="card unit" data-t="${d.id}" style="--c:${d.color}"><span class="big-emoji">💬</span><b>${esc(d.title)}</b><span>${esc(d.ko)}</span>
          <span class="stars">${s.talk[d.id] ? "🗣️".repeat(s.talk[d.id].stage) : "<span class='dim'>🗣️</span>"}</span></button>`).join("")}</div>`, { onBack: () => { location.href = "index.html"; } });
    bindGrew(Object.values(s.grew || {}).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 4));
    on("[data-l]", (el) => startLesson(el.dataset.l)); on("#retry", startRetry); on("[data-t]", (el) => talkHome(el.dataset.t));
  }

  // ---------- 내가 늘었어요: 전에 틀렸던 것을 나중에 한 번에 맞히면 기록해 줘요 ----------
  const keyOf = (x) => x && x.it && x.it.id && x.kind ? x.it.id + ":" + x.kind : null, textOf = (x) => ({ en: en(x.it, x.kind), ko: ko(x.it, x.kind) });
  const noteMiss = (x, sid) => { const k = keyOf(x); if (!k) return; const s = state(); s.struggle = s.struggle || {}; s.struggle[k] = { sid, ...textOf(x) }; store.set(s); };
  const noteClean = (x, sid) => {
    const k = keyOf(x), s = state(); if (!k || !s.struggle || !s.struggle[k] || s.struggle[k].sid === sid) return null;
    const g = { ...textOf(x), date: new Date().toISOString().slice(0, 10) }; s.grew = s.grew || {}; s.grew[k] = g; delete s.struggle[k]; store.set(s); return g;
  };
  const grewBox = (list, head) => list.length ? `<div class="grew"><h3>${head}</h3>${list.map((g, n) => `<button class="listen" data-g="${n}">🔊 ${esc(g.en)} <small>${esc(g.ko)}</small></button>`).join("")}</div>` : "";
  const bindGrew = (list) => on("[data-g]", (el) => speak([list[+el.dataset.g].en]));

  function run(steps, onDone, hook) {
    let i = 0, mist = 0, stepMiss = 0; const sid = Date.now(), grew = [], missed = new Set();
    const ctx = { miss() { mist++; stepMiss++; noteMiss(steps[i].x, sid); missed.add(keyOf(steps[i].x)); },
      next() { if (steps[i].f !== sListen && steps[i].f !== sRule) { if (!stepMiss) { const g = noteClean(steps[i].x, sid); if (g) grew.push(g); } if (hook) hook(steps[i].x, !stepMiss); } stepMiss = 0; i++; go(); },
      pos: () => [i, steps.length], back: () => home() };
    function go() { if (i >= steps.length) return onDone(mist, grew, missed); steps[i].f(steps[i].x, ctx); }
    go();
  }
  const name0 = () => title.textContent;
  const feedback = (ctx, el, ok, okFn) => { if (ok) { el.classList.add("good"); beep(true); okFn(); } else { ctx.miss(); el.classList.add("bad"); beep(false); } };

  // 레슨 0: 주어 카드 — 그림을 누르면 낱말을 읽어 줘요 / 그림 보고 누구인지 맞히기
  const subjImg = (s) => `<span class="sc" style="--c:${s.c}"><span class="emo">🙂</span><img alt="" src="${BASE}img/subj/${s.k}.jpg" ${FB}></span>`;
  function sSubj(L, ctx) {
    show(`<div class="book"><div class="step">👋 누가 말하고, 누구 이야기일까요?</div><h2 class="gh">${esc(L.title)}</h2><p class="gnote">${esc(L.note)}</p>
      <div class="subjgrid">${SUBJECTS.map((s) => `<button class="subjcard" data-k="${s.k}" style="--c:${s.c}">${subjImg(s)}<b>${esc(s.en)}</b><span>${esc(s.ko)}</span><small>${esc(s.hint)}</small></button>`).join("")}</div>
      <div class="opts"><button class="btn good big" id="go">알았어요! ▶</button></div></div>`, { t: name0(), onBack: ctx.back });
    on("[data-k]", (el) => speak([SUBJ[el.dataset.k].en])); on("#go", () => ctx.next());
  }
  function sSubjQ(x, ctx) {
    const [i, tot] = ctx.pos(), opts = shuffle([x, ...shuffle(SUBJECTS.filter((s) => s.k !== x.k)).slice(0, 2)]);
    show(`${bar(i, tot)}<div class="book"><div class="scene big" style="--c:${x.c}"><span class="emo">🙂</span><img alt="" src="${BASE}img/subj/${x.k}.jpg" ${FB}></div>
      <div class="step">🔎 이 그림은 누구 이야기일까요?</div>
      <div class="opts">${opts.map((o) => `<button class="opt" data-k="${o.k}">${esc(o.en)}<small class="ko">${esc(o.ko)}</small></button>`).join("")}</div>
      <div class="opts"><button class="btn big" id="nx" hidden>다음 ▶</button></div></div>`, { t: name0(), onBack: ctx.back });
    let solved = false;
    on(".opt", (el) => { if (solved) return; feedback(ctx, el, el.dataset.k === x.k, () => { solved = true; speak([x.en]); app.querySelector("#nx").hidden = false; }); });
    on("#nx", () => ctx.next());
  }

  // 규칙 보기: 줄을 누르면 예문을 읽어 줘요
  function sRule(L, ctx) {
    show(`<div class="book"><div class="step">📘 규칙 보기</div>
      <h2 class="gh">${esc(L.title)}</h2><p class="gnote">${esc(L.note)}</p>
      <div class="grows">${L.rows.map((r, n) => { const it = byId[r.id], short = r.k === "yes" || r.k === "no";
        return `<button class="grow c${r.c}" data-r="${n}"><span class="gl">${esc(r.l)}</span>
          <span class="gf">${short ? esc(en(it, r.k)) : esc(parts(it, r.k).ans) + (r.k === "q" ? " … ?" : "")}</span>
          ${short ? "" : `<span class="gex">${marked(it, r.k)}</span><small>${esc(ko(it, r.k))}</small>`}</button>`; }).join("")}</div>
      <div class="opts"><button class="btn good big" id="go">알았어요! ▶</button></div></div>`, { t: name0(), onBack: ctx.back });
    on("[data-r]", (el) => { const r = L.rows[+el.dataset.r]; speak([en(byId[r.id], r.k)]); });
    on("#go", () => ctx.next());
  }

  // 듣고 따라 말하기
  function sListen({ it, kind, color }, ctx) {
    const [i, tot] = ctx.pos(); let heard = 0;
    show(`${bar(i, tot)}<div class="book">${scene(it, kind)}<div class="step">🎧 듣고 따라 말해요</div>
      <p class="sent">${marked(it, kind)}</p>${koHide(ko(it, kind))}
      <div class="opts"><button class="btn" id="p1">🔊 듣기</button></div>
      <div class="opts"><button class="btn good big" id="said">따라 말했어요</button></div></div>`, { t: name0(), onBack: ctx.back });
    const hear = () => speak([en(it, kind)]);
    on("#p1", hear); on("#said", () => { beep(true); heard++; ctx.next(); }); later(hear, 250);
  }

  // 빈칸 고르기
  function sPick({ it, kind, color }, ctx) {
    const [i, tot] = ctx.pos(), P = parts(it, kind);
    show(`${bar(i, tot)}<div class="book">${scene(it, kind)}<div class="step">✏️ 빈칸에 알맞은 말은?</div>
      <p class="sent">${esc(blank(it, kind)).replace("___", '<mark id="m">____</mark>')}</p>${koHide(ko(it, kind))}
      <div class="opts">${shuffle(P.opts).map((o) => `<button class="opt" data-w="${esc(o)}">${esc(o)}</button>`).join("")}</div>
      <div class="opts"><button class="btn big" id="nx" hidden>다음 ▶</button></div></div>`, { t: name0(), onBack: ctx.back });
    let solved = false;
    on(".opt", (el) => {
      if (solved) return;
      feedback(ctx, el, el.dataset.w === P.ans, () => {
        solved = true; const m = app.querySelector("#m"); m.textContent = P.ans; m.className = "right-ans";
        speak([en(it, kind)]); app.querySelector("#nx").hidden = false;
      });
    });
    on("#nx", () => ctx.next());
  }

  // 문장 고르기: from 이 있으면 '이 문장을 바꾸면?', 없으면 한국어 뜻에 맞는 문장 찾기
  function sConv({ it, kind, color, from }, ctx) {
    const [i, tot] = ctx.pos(), good = en(it, kind), opts = shuffle([good, wrong(it, kind)[0]]);   // 틀린 문장은 하나만 보여요
    const ask = from ? (kind === "neg" ? "🚫 부정문으로 바꾸면?" : kind === "q" ? "❓ 질문으로 바꾸면?" : "✏️ 바르게 바꾸면?") : `🔎 알맞은 영어 문장은? <b class="tag">${LABEL[kind]}</b>`;
    show(`${bar(i, tot)}<div class="book">${scene(it, kind)}<div class="step">${ask}</div>
      ${from ? `<p class="sent">${esc(en(it, "form"))}</p>${koHide(ko(it, kind))}` : `<p class="ko">${esc(ko(it, kind))}</p>`}
      <div class="sopts">${opts.map((o) => `<button class="opt wide" data-w="${esc(o)}">${esc(o)}</button>`).join("")}</div>
      <div class="opts"><button class="btn big" id="nx" hidden>다음 ▶</button></div></div>`, { t: name0(), onBack: ctx.back });
    let solved = false;
    on(".opt", (el) => {
      if (solved) return;
      feedback(ctx, el, el.dataset.w === good, () => { solved = true; speak([good]); app.querySelector("#nx").hidden = false; });
    });
    on("#nx", () => ctx.next());
  }

  // 짧은 대답 고르기 (Yes, he is. / No, he doesn't.)
  function sAns({ it, color }, ctx) {
    const [i, tot] = ctx.pos(), truth = Math.random() < 0.5 ? "yes" : "no", good = en(it, truth), opts = shuffle([good, wrongAns(it, truth)[0]]);
    show(`${bar(i, tot)}<div class="book">${scene(it, "q")}<div class="step">💬 알맞은 대답은?</div>
      <p class="sent">${esc(en(it, "q"))}</p>
      <p class="ko">👀 사실: ${esc(ko(it, truth === "yes" ? "form" : "neg"))}</p>
      <div class="sopts">${opts.map((o) => `<button class="opt wide" data-w="${esc(o)}">${esc(o)}</button>`).join("")}</div>
      <div class="opts"><button class="btn big" id="nx" hidden>다음 ▶</button></div></div>`, { t: name0(), onBack: ctx.back });
    let solved = false; speak([en(it, "q")]);
    on(".opt", (el) => {
      if (solved) return;
      feedback(ctx, el, el.dataset.w === good, () => { solved = true; speak([good]); app.querySelector("#nx").hidden = false; });
    });
    on("#nx", () => ctx.next());
  }

  // 낱말 순서 맞추기
  function sOrder({ it, kind, color }, ctx) {
    const [i, tot] = ctx.pos(), words = tokens(en(it, kind));
    let bank = words.map((w, k) => ({ w, k })), put = [], wrongN = 0, over = false;
    for (let t = 0; t < 8; t++) { bank = shuffle(bank); if (bank.map((o) => o.w).join() !== words.join()) break; }
    show(`${bar(i, tot)}<div class="book">${scene(it, kind)}<div class="step">🧩 순서대로 말을 눌러요</div>
      ${koHide(ko(it, kind))}
      <div class="slots" id="slots"></div><div class="bank" id="bank"></div>
      <div class="opts"><button class="btn big" id="nx" hidden>다음 ▶</button></div></div>`, { t: name0(), onBack: ctx.back });
    const draw = () => {
      app.querySelector("#slots").innerHTML = put.map((o, j) => `<button class="chip" data-j="${j}">${esc(o.w)}</button>`).join("") || `<span class="ph">여기에 순서대로</span>`;
      app.querySelector("#bank").innerHTML = bank.map((o, j) => `<button class="chip bk" data-b="${j}">${esc(o.w)}</button>`).join("");
      on("[data-b]", (el) => { if (over) return; const o = bank.splice(+el.dataset.b, 1)[0]; put.push(o); speak([o.w]); draw(); if (!bank.length) check(); });
      on("[data-j]", (el) => { if (over) return; bank.push(put.splice(+el.dataset.j, 1)[0]); draw(); });
    };
    const finish = () => { over = true; app.querySelector("#slots").classList.add("ok"); beep(true); speak([en(it, kind)]); app.querySelector("#nx").hidden = false; };
    const check = () => {
      if (put.every((o, j) => o.w === words[j])) return finish();
      ctx.miss(); wrongN++; beep(false); app.querySelector("#slots").classList.add("shake");
      later(() => {
        if (wrongN >= 3) { put = words.map((w, k) => ({ w, k })); bank = []; draw(); finish(); }
        else { bank = put.concat(bank); put = []; draw(); }
      }, 600);
    };
    draw(); on("#nx", () => ctx.next());
  }

  // ---------- Mimi와 이야기해요: 평가 없이 소리 내어 말해 보기 ----------
  //  1단계 Mimi 를 따라 말해요 → 2단계 대답을 골라서 말해요 → 3단계 보기 없이 내 말로 (마이크는 "말했는지"만 확인, 내용은 평가하지 않아요)
  const STAGES = [["1", "따라 말해요", "Mimi가 알려 주는 대답을 따라 해요"], ["2", "골라서 말해요", "대답을 골라서 말해요"], ["3", "내 말로 해요", "보기 없이 내 말로 해요"]];
  function talkHome(id) {
    const d = GRAM.DIALOGS.find((t) => t.id === id), done = (state().talk[id] || {}).stage || 0, rec = Math.min(done + 1, 3);
    show(`<div class="result">${mimi()}<h2>${esc(d.title)}</h2><p>Mimi가 물어보면 소리 내어 대답해 봐요.<br>틀려도 괜찮아요. 말하는 것만으로 충분해요! 🐰</p>
      <div class="stages">${STAGES.map(([n, t, h]) => `<button class="stage ${+n === rec ? "rec" : ""}" data-st="${n}"><b>${n}단계 · ${esc(t)}</b><small>${esc(h)}</small>${done >= +n ? "<i>✅</i>" : +n === rec ? "<i>👉 추천</i>" : ""}</button>`).join("")}</div>
      <div class="opts"><button class="btn" id="h">◀ 돌아가기</button></div></div>`, { t: d.title, onBack: home });
    on("[data-st]", (el) => startTalk(d, +el.dataset.st)); on("#h", home);
  }
  function startTalk(d, stage) {
    let spoke = 0; const steps = d.turns.map((t) => ({ f: sTurn, x: { d, t, stage, said: () => spoke++ } }));
    run(steps, () => {
      const s = state(); if (spoke >= 3) s.talk[d.id] = { stage: Math.max(stage, (s.talk[d.id] || {}).stage || 0), date: today() }; store.set(s);
      show(`<div class="result">${mimi("happy")}<h2>Great talking!</h2>
        <p>${spoke ? `Mimi와 ${spoke}번 말했어요 🎉` : "다음에 또 같이 말해 봐요 🐰"}</p>
        <div class="opts"><button class="btn big" id="h">🏠 처음으로</button><button class="btn big" id="again">🔁 한 번 더</button>${stage < 3 && spoke >= 3 ? `<button class="btn good big" id="nx">${stage + 1}단계 ▶</button>` : ""}</div></div>`, { t: d.title, onBack: home });
      on("#h", home); on("#again", () => startTalk(d, stage)); on("#nx", () => startTalk(d, stage + 1));
    });
  }
  function sTurn({ d, t, stage, said }, ctx) {
    const [i, tot] = ctx.pos(); let choice = null, ctl = null, busy = false;
    const chips = (a) => a.map((x) => `<button class="opt" data-a="${esc(x)}">${esc(x)}</button>`).join("");
    show(`${bar(i, tot)}<div class="book talk">
      <div class="mimisay">${mimi()}<div class="bubble"><p class="sent">${esc(t.q)}</p><button class="btn" id="rq">🔊</button></div></div>
      <div class="step">${stage === 1 ? "🎧 Mimi를 따라 말해요" : stage === 2 ? "👆 대답을 골라서 말해요" : "💬 내 말로 대답해요"}</div>
      ${stage === 1 ? `<p class="sent ans">${esc(t.yes)}</p><div class="opts"><button class="btn" id="ra">🔊 대답 듣기</button></div>` : ""}
      ${stage === 2 ? `<div class="opts" id="ch">${chips([t.yes, t.no])}</div>` : ""}
      ${stage === 3 ? `<div class="opts"><button class="btn" id="hint">💡 힌트</button></div><div class="opts" id="ch" hidden>${chips([t.yes, t.no])}</div>` : ""}
      <div id="micbox" ${stage === 2 ? "hidden" : ""}>
        <div class="opts">${Talk.OK ? '<button class="btn big" id="mic">🎙️ 말해 보세요</button>' : ""}<button class="btn good big" id="manual" ${Talk.OK ? "hidden" : ""}>말했어요</button></div>
        <div class="meter"><i id="lvl"></i></div><p class="hint" id="mmsg" style="text-align:center"></p></div>
      <p class="mreact" id="react"></p>
      <div class="opts"><button class="btn good big" id="nx" hidden>다음 ▶</button><button class="btn" id="skip">다음에 할래요 ▶</button></div></div>`, { t: d.title, onBack: home });
    cleanup = () => ctl && ctl.cancel();
    const $ = (s) => app.querySelector(s), msg = (m) => { $("#mmsg").textContent = m; };
    const finishTurn = () => {   // 말한 뒤: Mimi 가 맞장구
      const r = stage === 2 ? (choice === t.yes ? t.rYes : t.rNo) : t.rAny; said(); beep(true);
      $("#react").textContent = "🐰 " + r; speak([[r, "mimi"]]); $("#nx").hidden = false; $("#skip").hidden = true; $("#micbox").hidden = true;
    };
    const ask = () => speak(stage === 1 ? [[t.q, "mimi"], t.yes] : [[t.q, "mimi"]]);
    on("#rq", () => speak([[t.q, "mimi"]])); if ($("#ra")) on("#ra", () => speak([t.yes]));
    on("[data-a]", (el) => {
      const a = el.dataset.a; speak([a]);
      if (stage === 2) { choice = a; app.querySelectorAll("[data-a]").forEach((b) => b.classList.toggle("good", b === el)); $("#micbox").hidden = false; msg("이제 소리 내어 말해 봐요 🎙️"); }
    });
    if ($("#hint")) on("#hint", (b) => { $("#ch").hidden = false; b.hidden = true; });
    if ($("#mic")) on("#mic", (b) => {
      if (busy) return; busy = true; Sound.stop(); b.textContent = "🎙️ 듣고 있어요…"; msg("말해 보세요 🐰");
      ctl = Talk.listen({
        onLevel: (v) => { $("#lvl").style.width = Math.round(v * 100) + "%"; },
        onHeard: () => { busy = false; finishTurn(); },
        onNone: () => { busy = false; b.textContent = "🎙️ 다시 말해 보세요"; $("#lvl").style.width = "0"; msg("잘 안 들렸어요. 조금 더 크게 말해 볼까요?"); },
        onFail: () => { busy = false; b.hidden = true; $("#manual").hidden = false; msg("마이크를 쓸 수 없어요. 소리 내어 말한 뒤 눌러 주세요."); },
      });
    });
    on("#manual", finishTurn); on("#skip", () => ctx.next()); on("#nx", () => ctx.next());
    later(ask, 300);
  }

  function startLesson(id) {
    const L = LESSONS.find((l) => l.id === id), color = L.color, mix = L.kind === "mix";
    const pool = shuffle(L.items.map((x) => byId[x])), kq = (it) => (it.noq ? ["form", "neg"] : ["form", "neg", "q"]);
    const mk = (f, arr, kind, extra = {}) => arr.map((it) => ({ f, x: { it, kind, color, ...extra } }));
    let steps = [{ f: sRule, x: L }];
    if (L.kind === "subj") steps = [{ f: sSubj, x: L }, ...shuffle(SUBJECTS).map((x) => ({ f: sSubjQ, x }))];
    else if (!mix) {
      const kind = L.kind, q = pool.filter((x) => !(kind === "q" && x.noq));
      // 듣기는 같은 덩어리(has · has · have · have …)끼리 묶어서: 같은 틀을 반복해서 듣게
      const grp = {}; q.forEach((it) => (grp[parts(it, kind).ans] = grp[parts(it, kind).ans] || []).push(it));
      let heard = Object.values(grp).sort((a, b) => b.length - a.length).slice(0, 2).flatMap((g) => g.slice(0, 2)); if (heard.length < 3) heard = q.slice(0, 3);
      steps.push(...mk(sListen, heard, kind), ...mk(sPick, q.slice(0, 5), kind));
      if (kind !== "form") steps.push(...mk(sConv, q.slice(3, 6), kind, { from: true }));
      if (kind === "q") steps.push(...mk(sAns, q.slice(5, 8), kind));
      steps.push(...mk(sOrder, q.slice(2, kind === "form" ? 5 : 4), kind));
    } else {
      const picks = pool.slice(0, 8).map((it) => ({ it, kind: shuffle(kq(it))[0] }));
      steps.push(...picks.map((p) => ({ f: sConv, x: { ...p, color } })), ...pool.slice(8, 11).map((it) => ({ f: sOrder, x: { it, kind: shuffle(kq(it))[0], color } })),
        ...pool.filter((x) => !x.noq).slice(0, 2).map((it) => ({ f: sAns, x: { it, kind: "q", color } })));
    }
    title.textContent = L.title;
    run(steps, (mist, grew, missed) => {
      const s = state(), st = 3;
      missed.forEach((k) => { if (k) s.rev[k] = { box: 1, next: addDays(INTERVALS[0]) }; });   // 틀린 문장은 내일 다시 나와요   // 틀린 횟수로 별을 깎지 않아요: 끝까지 하면 별 3개
      s.lessons[id] = { stars: Math.max((s.lessons[id] || {}).stars || 0, st), date: new Date().toISOString().slice(0, 10) };
      if (s.part) delete s.part[id]; store.set(s); finish(L, pool, st, grew);
    }, (x, clean) => {   // 문제를 하나 풀 때마다 바로 저장 (틀린 문장은 복습 목록에 먼저 올려요)
      const s = state(), k = keyOf(x); s.part = s.part || {}; s.part[id] = { date: today() };
      if (k && !clean && !s.rev[k]) s.rev[k] = { box: 1, next: addDays(INTERVALS[0]) };
      store.set(s);
    });
  }

  // 틀렸던 문장 다시 해 보기: 내일 · 3일 · 7일 · 14일 · 30일 뒤에 한 번씩 다시 나와요 (맞히면 간격이 길어져요)
  const dueList = () => Object.entries(state().rev).filter(([, r]) => r.next <= today()).map(([k]) => k);
  function startRetry() {
    const xs = shuffle(dueList()).slice(0, 6).map((k) => { const [id, kind] = k.split(":"); return byId[id] && { it: byId[id], kind, from: false, color: "#6cc4f2" }; }).filter(Boolean);
    run(xs.map((x) => ({ f: sConv, x })), (mist, grew) => {
      show(`<div class="result">${mimi("happy")}<h2>Great job!</h2><p>틀렸던 문장을 다시 봤어요 👏</p>${grewBox(grew, "💪 전에는 헷갈렸는데 이번엔 해냈어요!")}
        <div class="opts"><button class="btn good big" id="h">🏠 처음으로</button></div></div>`, { t: "다시 해 보기", onBack: home });
      bindGrew(grew); on("#h", home);
    }, (x, clean) => {
      const s = state(), k = keyOf(x), r = s.rev[k]; if (!r) return;
      if (!clean) { r.box = 1; r.next = addDays(INTERVALS[0]); }
      else { r.box++; if (r.box > INTERVALS.length) delete s.rev[k]; else r.next = addDays(INTERVALS[r.box - 1]); }
      store.set(s);
    });
  }

  function finish(L, pool, st, grew = []) {
    if (L.kind === "subj") {
      const nx0 = LESSONS[LESSONS.indexOf(L) + 1];
      show(`<div class="result">${mimi("happy")}<h2>Great job!</h2><div class="bigstars">${stars(st)}</div><p>이제 누구 이야기인지 알아요! 👏</p>
        <div class="review">${SUBJECTS.map((s) => `<button class="listen" data-s="${s.k}">🔊 ${esc(s.en)} <small>${esc(s.ko)} · ${esc(s.hint)}</small></button>`).join("")}</div>
        <div class="opts"><button class="btn big" id="h">🏠 처음으로</button>${nx0 ? `<button class="btn good big" id="n">다음 레슨 ▶</button>` : ""}</div></div>`, { t: L.title, onBack: home });
      on("[data-s]", (el) => speak([SUBJ[el.dataset.s].en])); on("#h", home); const b0 = app.querySelector("#n"); if (b0) b0.addEventListener("click", () => startLesson(nx0.id));
      return;
    }
    const i = LESSONS.indexOf(L), nx = LESSONS[i + 1], kind = L.kind === "mix" ? "form" : L.kind, ex = pool.filter((x) => !(kind === "q" && x.noq)).slice(0, 4);
    show(`<div class="result">${mimi("happy")}<h2>Great job!</h2><div class="bigstars">${stars(st)}</div>
      <p>${esc(L.title)} 끝! 👏</p>
      ${grewBox(grew, "💪 전에는 헷갈렸는데 이번엔 해냈어요!")}
      <div class="review">${ex.map((x, n) => `<button class="listen" data-n="${n}">🔊 ${esc(en(x, kind))} <small>${esc(ko(x, kind))}</small></button>`).join("")}</div>
      <div class="opts"><button class="btn big" id="h">🏠 처음으로</button>${nx ? `<button class="btn good big" id="n">다음 레슨 ▶</button>` : ""}</div></div>`, { t: L.title, onBack: home });
    bindGrew(grew); on("[data-n]", (el) => speak([en(ex[+el.dataset.n], kind)]));
    on("#h", home); const nb = app.querySelector("#n"); if (nb) nb.addEventListener("click", () => startLesson(nx.id));
  }

  home();
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
