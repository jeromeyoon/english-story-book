#!/usr/bin/env node
// 빠른 이해 모드 시뮬레이션 (헤드리스 Chrome + CDP, 날짜를 옮겨 가며 며칠치를 돌려요). 사용: node tools/sim_fast.js [일수=14] [--offline-orig]
//   정적 서버(python3 -m http.server)와 Chrome 을 직접 띄우고, 콘솔 오류·404·간격 계산을 검사해 JSON 보고서를 출력해요.
const cp = require("child_process"), fs = require("fs"), os = require("os"), path = require("path");
const REAL = process.argv.includes("--real-yt"), DAYS = +process.argv[2] || 14, OFFLINE = process.argv.includes("--offline-orig"), ROOT = path.resolve(__dirname, ".."), PORT = 8700 + Math.floor(Math.random() * 90), CDP = 9300 + Math.floor(Math.random() * 90);
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const srv = cp.spawn("python3", ["-m", "http.server", String(PORT), "--bind", "127.0.0.1"], { cwd: ROOT, stdio: "ignore" });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), "fastsim-"));
  const ch = cp.spawn(CHROME, ["--headless=new", "--no-first-run", `--remote-debugging-port=${CDP}`, `--user-data-dir=${prof}`, "--autoplay-policy=no-user-gesture-required", "about:blank"], { stdio: "ignore" });
  let tabs; for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${CDP}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(200); }
  const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = {}, errors = [], bad = [];
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } else if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails.text + " " + ((d.params.exceptionDetails.exception || {}).description || "")); else if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") errors.push("console.error " + d.params.args.map((a) => a.value || a.description).join(" ")); else if (d.method === "Network.responseReceived" && d.params.response.status >= 400) bad.push(d.params.response.status + " " + d.params.response.url); else if (d.method === "Network.loadingFailed" && !/youtube|ytimg|google/.test(d.params.errorText + (d.params.requestId))) bad.push("failed " + d.params.errorText + " " + d.params.requestId); };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 600)); return r.result.result.value; };
  await send("Runtime.enable"); await send("Network.enable"); await send("Page.enable");
  const reqUrls = {}; ws.addEventListener("message", (m) => { const d = JSON.parse(m.data); if (d.method === "Network.requestWillBeSent") reqUrls[d.params.requestId] = d.params.request.url; });
  const origBad = bad.push.bind(bad); bad.push = (s) => origBad(s.replace(/failed (\S+) (\S+)/, (a, e, rid) => "failed " + e + " " + (reqUrls[rid] || rid)));
  await send("Page.navigate", { url: `http://127.0.0.1:${PORT}/play.html?c=jjmikey&e=backrooms&m=fast&test=1&now=2026-12-14T19:00` });
  for (let i = 0; i < 40 && !(await ev(`typeof window.__fast`) === "object"); i++) await sleep(250);
  await ev(`window.__FAST_TEST.offline = ${OFFLINE}; window.__FAST_TEST.yt = ${OFFLINE || REAL ? "null" : "{ play: () => true }"}; 0`);
  // 아이 역할: 블록 하나를 끝까지 풀어요
  await ev(`window.__drive = async function (k, pOK, helpP) {
    const sl = (ms) => new Promise((r) => setTimeout(r, ms)); const app = document.getElementById("app"); let n = 0, guard = 0, started = false, clicked = {};
    __fast.startBlock(k);
    while (guard++ < 6000) {
      await sl(8);
      if (app.querySelector(".card1.fin")) return { fin: true, n };
      if (app.querySelector(".scene")) { const go = app.querySelector("#go"), nx = app.querySelector("#next"); if (nx && !nx.disabled) { nx.click(); await sl(30); continue; } if (go && (!clicked.t || Date.now() - clicked.t > 500)) { go.click(); clicked.t = Date.now(); } await sl(40); continue; }
      if (app.querySelector(".q.speak")) { const d = app.querySelector("#done"); if (d) { d.click(); await sl(20); } continue; }
      const opts = [...app.querySelectorAll(".fopt")];
      if (opts.length && !opts.some((o) => o.classList.contains("good") || o.classList.contains("bad"))) {
        if (Math.random() < helpP) { const h = app.querySelector("#h" + (1 + Math.floor(Math.random() * 3))); if (h) h.click(); }
        const ok = opts.find((o) => o.dataset.ok === "1"), no = opts.filter((o) => o.dataset.ok === "0");
        (Math.random() < pOK ? ok : no[0]).click(); n++; await sl(20);
      }
    }
    return { fin: false, n };
  }; 0`);
  const rep = { days: [], problems: [] }; const today = new Date("2026-12-14T19:00:00");
  for (let d = 0; d < DAYS; d++) {
    const dt = new Date(today.getTime() + d * 864e5), iso = dt.toISOString().slice(0, 10) + "T" + (d % 3 === 0 ? "08:30" : "19:00");
    await ev(`__fast.setNow("${iso}"); __fast.home(); 0`);
    const flow0 = await ev(`(__fast.adjustFlow(), JSON.parse(JSON.stringify({ n: __fast.S.flow.n, r: __fast.S.flow.reason, due: __fast.dueLines().length, today: __fast.today() })))`);
    // 5~6일차는 힘든 날(정답률 낮음) → 새 줄이 줄어야 해요, 그 뒤 좋은 날 이어지면 다시 늘어요
    const pNew = d >= 4 && d <= 5 ? 0.45 : 0.62, pRev = d >= 4 && d <= 5 ? 0.45 : d >= 9 ? 0.92 : 0.86;
    const order = await ev(`new Date(__fast.nowMs()).getHours() < 12 ? ["rev","new","scene","speak"] : ["new","rev","scene","speak"]`);
    const r = {};
    if (await ev(`__fast.checkDue()`)) r.chk = await ev(`__drive("chk", 0.7, 0.05)`);
    for (const k of order) { if (k === "scene" && d % 2) continue; if (k === "speak" && d % 3) continue; r[k] = await ev(`__drive("${k}", ${k === "new" ? pNew : pRev}, 0.08)`); }
    const m = await ev(`JSON.parse(JSON.stringify((() => { const m = __fast.metrics(); const S = __fast.S; return { day: m.day, total: m.total, due: m.due, debt: m.debt, flow: m.flow.n, reason: m.flow.reason, h24: m.ds.h24, d7: m.ds.d7, minToday: m.minToday, tts: m.tts, orig: m.orig, fbN: m.fbN }; })()))`);
    rep.days.push({ day: d + 1, date: flow0.today, startFlow: flow0.n, startDue: flow0.due, why: flow0.r, res: Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v && v.n])), new: m.day.new, rev: m.day.rev, scn: m.day.scn, spk: m.day.spk, chk: m.day.chk, min: m.minToday, total: m.total, dueAfter: m.due, h24: m.h24.n ? `${m.h24.k}/${m.h24.n}` : "-", d7: m.d7.n ? `${m.d7.k}/${m.d7.n}` : "-", orig: m.orig.n ? `${m.orig.k}/${m.orig.n}` : "-", fb: m.fbN });
  }
  // 간격 계산 검증: 모든 줄에서 (st 에 따라) due 와 마지막 날짜의 차이가 LAD 와 맞는지, 복습은 항상 due 이후였는지
  const chk = await ev(`(() => { const S = __fast.S, LAD = [1,3,7,14,30,60,120], bad = [], stats = { lines: 0, byGap: {} };
    Object.keys(S.L).forEach((id) => { const r = S.L[id]; stats.lines++; if (!r.due || !r.lastD) { bad.push("no due " + id); return; } const g = __fast.diff(r.due, r.lastD); const okG = r.st === 0 ? g === 1 || g === 0 : (r.h.slice(-1) === "x" || r.h.slice(-1) === "h" || r.h.slice(-1) === "r") ? g === 1 : g === LAD[Math.min(r.st, 7) - 1]; if (!okG) bad.push(id + " st=" + r.st + " h=" + r.h + " gap=" + g); });
    const revs = S.log.filter((e) => e.k === "rev"); revs.forEach((e) => { stats.byGap[e.gap] = (stats.byGap[e.gap] || 0) + 1; if (e.gap < 0) bad.push("neg gap " + e.id); });
    const rc = S.log.filter((e) => e.k === "rc").length, newN = S.log.filter((e) => e.k === "new").length;
    const dupNew = S.log.filter((e) => e.k === "new").map((e) => e.id).filter((x, i, a) => a.indexOf(x) !== i).length;
    return { bad: bad.slice(0, 12), nbad: bad.length, stats, rc, newN, dupNew, played: window.__FAST_TEST.played.length, au: S.log.reduce((a, e) => { if (e.au) a[e.au + (e.fb ? "-fb" : "")] = (a[e.au + (e.fb ? "-fb" : "")] || 0) + 1; return a; }, {}), scn: S.log.filter((e) => e.k === "scn").map((e) => e.au + ":" + e.fb + ":" + (e.why || "")), logN: S.log.length, hasKey: !!localStorage.getItem("oq:jjmikey-backrooms-fast"), v31Key: localStorage.getItem("oq:jjmikey-backrooms-v31") }; })()`);
  rep.check = chk; rep.errors = [...new Set(errors)].slice(0, 20); rep.bad = [...new Set(bad)].slice(0, 30);
  // 부모 화면 · 처음 화면이 오류 없이 그려지는지
  await ev(`__fast.home(); document.getElementById("par").click(); 0`); await sleep(100);
  const pg = await ev(`(function () { const b = [...document.querySelectorAll("[data-v]")]; return b.length; })()`);
  await ev(`(function () { const t = document.querySelector(".card1 p").textContent.match(/(\\d+) \\+ (\\d+)/); const s = +t[1] + +t[2]; [...document.querySelectorAll("[data-v]")].find((x) => +x.dataset.v === s).click(); })()`); await sleep(300);
  rep.parentText = (await ev(`document.getElementById("app").innerText`)).slice(0, 1400);
  console.log(JSON.stringify(rep, null, 1));
  ws.close(); ch.kill(); srv.kill(); fs.rmSync(prof, { recursive: true, force: true }); process.exit(0);
})().catch((e) => { console.error("SIM FAIL", e); process.exit(1); });
