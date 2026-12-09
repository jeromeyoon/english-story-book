#!/usr/bin/env node
// BACKROOMS 1주일 코스(courses/jjmikey/episodes/backrooms/course7.js)의 소리를 Kokoro 로 미리 녹음해요.
//   줄(36)        → week-audio/jj_<slug>.m4a / mikey_<slug>.m4a  (말하는 사람 목소리, 단어별 시간표 포함 → '앞 2~3단어 힌트(H2)'에 써요)
//   그 외 문장    → 기존 backrooms/audio/<slug>.m4a 에 이미 있으면 그걸 쓰고, 없을 때만 week-audio/<slug>.m4a 를 새로 만들어요
//   node tools/gen_audio_week.js         → 없는 파일만 만듭니다. 목소리 바꾸기: 아래 VOICES 를 고치고 week-audio/ 의 해당 파일을 지운 뒤 다시 실행
// 준비는 tools/gen_audio.js 머리말과 같아요(KOKORO_VENV, ffmpeg).
const fs = require("fs"), cp = require("child_process"), os = require("os"), path = require("path");
const EP = "courses/jjmikey/episodes/backrooms", OUT = `${EP}/week-audio`;
const G = {}; new Function("window", fs.readFileSync(`${EP}/course7.js`, "utf8"))(G); const B = G.BK7;
const old = new Set(new Function("window", fs.readFileSync(`${EP}/audio.js`, "utf8") + ";return window.AUDIO_KEYS")({}));
const slug = t => t.toLowerCase().replace(/___/g, " blank ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const VOICES = { default: { voice: "af_heart", pitch: 1, speed: 0.9 }, J: { voice: "af_nicole", pitch: 0.92, speed: 0.9 }, M: { voice: "af_heart", pitch: 1.15, speed: 0.9 } };
const VENV = process.env.KOKORO_VENV || "/Volumes/T7/Build/claude-tmp/kokoro/.venv";
const jobs = new Map();   // key → {t, v, tok}
const add = (key, t, v, tok) => { if (!jobs.has(key)) jobs.set(key, { k: key, t, v, tok }); };
const dflt = t => { const k = slug(t); if (k && !old.has(k)) add(k, t, VOICES.default, false); };
B.scenes.forEach(sc => sc.lines.forEach(l => add((l.who === "J" ? "jj_" : "mikey_") + slug(l.en), l.en, VOICES[l.who], true)));
Object.values(B.ladders).forEach(l => l.cells.forEach(c => dflt(c.en)));
B.choices.forEach(c => { dflt(c.q); dflt(c.a[0]); dflt(c.a[1]); dflt(c.b[0]); dflt(c.b[1]); });
B.scenes.forEach(sc => add(slug(sc.sum), sc.sum, VOICES.default, true));   // 요약문은 앞 2~3단어 힌트용 시간표도 만들어요
Object.values(B.cards).forEach(c => dflt(c.en));
fs.mkdirSync(OUT, { recursive: true });
function align(sentence, toks) {   // gen_audio.js 와 같은 규칙: 공백 단위 낱말마다 [시작, 끝] 초
  const T = toks.filter(t => /[A-Za-z0-9]/.test(t[0]) && t[1] != null && t[2] != null), out = []; let ti = 0;
  for (const w of sentence.split(/\s+/).filter(Boolean)) {
    const need = w.replace(/[^A-Za-z0-9]/g, "").length; let got = 0, first = null, last = null;
    while (ti < T.length && got < need) { got += T[ti][0].replace(/[^A-Za-z0-9]/g, "").length; if (first === null) first = T[ti][1]; last = T[ti][2]; ti++; }
    if (first === null) return null; out.push([+first.toFixed(2), +last.toFixed(2)]);
  }
  return out;
}
const TF = `${EP}/week-audio.js`; let T = {};
try { const g = {}; new Function("window", fs.readFileSync(TF, "utf8"))(g); T = g.WEEK_TIMINGS || {}; } catch (e) {}
const todo = [...jobs.values()].filter(j => !fs.existsSync(`${OUT}/${j.k}.m4a`) || (j.tok && !T[j.k]));
let made = 0;
if (todo.length) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "oq-week-"));
  fs.writeFileSync(`${tmp}/jobs.json`, JSON.stringify(todo.map(j => ({ k: j.k, t: j.t, voice: j.v.voice, speed: j.v.speed, tok: j.tok }))));
  cp.execFileSync(`${VENV}/bin/python`, [path.join(__dirname, "kokoro_tts.py"), `${tmp}/jobs.json`, tmp], { stdio: ["ignore", "ignore", "inherit"] });
  for (const j of todo) {
    if (j.tok && fs.existsSync(`${tmp}/${j.k}.tok.json`)) { const a = align(j.t, JSON.parse(fs.readFileSync(`${tmp}/${j.k}.tok.json`, "utf8"))); if (a) T[j.k] = a; else console.log("timing align failed:", j.t); }
    const af = j.v.pitch === 1 ? "anull" : `asetrate=24000*${j.v.pitch},aresample=24000,atempo=${(1 / j.v.pitch).toFixed(5)}`;
    cp.execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", `${tmp}/${j.k}.wav`, "-af", af, "-ac", "1", "-c:a", "aac", "-b:a", "48k", `${OUT}/${j.k}.m4a`]); made++;
  }
  fs.rmSync(tmp, { recursive: true, force: true });
}
const keys = [...jobs.keys()].sort();
for (const k of Object.keys(T)) if (!jobs.has(k)) delete T[k];
for (const f of fs.readdirSync(OUT)) if (f.endsWith(".m4a") && !jobs.has(f.slice(0, -4))) fs.unlinkSync(`${OUT}/${f}`);
fs.writeFileSync(TF, `// 자동 생성 (node tools/gen_audio_week.js) — 1주일 코스 소리 목록과 줄의 단어별 [시작, 끝] 초\nwindow.WEEK_AUDIO_KEYS = ${JSON.stringify(keys)};\nwindow.WEEK_TIMINGS = ${JSON.stringify(T)};\n`);
console.log(`week-audio: ${keys.length} total, ${made} new (lines ${B.scenes.length * 6}, others ${keys.length - B.scenes.length * 6}; reused from existing audio: see old keys)`);
