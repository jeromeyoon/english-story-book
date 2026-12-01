#!/usr/bin/env node
// 앱이 읽어 주는 모든 영어 문장을 Kokoro(로컬 AI 음성)로 미리 녹음해 courses/<id>/audio/*.m4a 로 만듭니다.
// 기기의 음성 기능에 의존하지 않아 iPad/휴대폰/오프라인에서도 소리가 납니다.
// 준비: brew install uv espeak-ng ffmpeg; uv venv --python 3.12 $KOKORO_VENV; uv pip install --python $KOKORO_VENV/bin/python kokoro soundfile
//   KOKORO_VENV 기본값: /Volumes/T7/Build/claude-tmp/kokoro/.venv
//   node tools/gen_audio.js <교재id>      → 없는 파일만 새로 만듭니다
const fs = require("fs"), cp = require("child_process"), os = require("os"), path = require("path");
const ID = process.argv[2] || "opposites-g1", C = `courses/${ID}`, OUT = `${C}/audio`;
const hasStory = fs.existsSync(`${C}/story.js`);   // 동화 교재(PAIRS/STORIES) 또는 날짜별 문장 교재(DAYS)
const src = fs.readFileSync(`${C}/data.js`, "utf8") + (hasStory ? fs.readFileSync(`${C}/story.js`, "utf8") : "") +
  ";module.exports={PAIRS:typeof PAIRS==='undefined'?[]:PAIRS,STORIES:typeof STORIES==='undefined'?[]:STORIES,DAYS:typeof DAYS==='undefined'?[]:DAYS,TEXTS:typeof GRAM==='undefined'?[]:GRAM.texts(),MIMI:typeof GRAM==='undefined'?[]:GRAM.mimiTexts()}";
const m = { exports: {} }; new Function("module", src)(m);
const { PAIRS, STORIES, DAYS, TEXTS, MIMI } = m.exports;
const slug = t => t.toLowerCase().replace(/___/g, " blank ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); // app.js 와 같은 규칙
const blank = side => side.s.replace(new RegExp(side.w[0], "i"), "___");
// 목소리: 엄마·진행(기본)=af_heart, 아이(Mimi)=af_heart 를 15% 높인 소리. 바꾸려면 아래를 고치고 audio/ 의 해당 파일을 지운 뒤 다시 실행
const VOICES = { default: { voice: "af_heart", pitch: 1, speed: 0.9 }, mimi: { voice: "af_heart", pitch: 1.15, speed: 0.9 } };
const VENV = process.env.KOKORO_VENV || "/Volumes/T7/Build/claude-tmp/kokoro/.venv";
const texts = new Set();           // 기본 목소리(엄마/진행)
const mimiTexts = new Set();       // 아이(Mimi) 목소리 — 파일명 앞에 mimi_ 가 붙음
for (const p of PAIRS) for (const side of [p.a, p.b]) { side.w.forEach(w => texts.add(w)); texts.add(side.s); texts.add(blank(side)); }
const byId = Object.fromEntries(PAIRS.map(p => [p.id, p]));
for (const S of STORIES) {
  texts.add(S.title);
  for (const pn of S.panels) {
    const p = byId[pn.pair];
    pn.lines.forEach(l => {
      const set = l[0] === "mimi" ? mimiTexts : texts;
      set.add(l[1]); if (l[1].includes("___")) set.add(l[1].replace("___", p.b.w[0]));
    });
  }
}
// 날짜별 문장 교재: 문장(보통 속도) + 천천히 읽기(slow_) + 낱말(순서 맞추기 때 누르면 읽어 줌)
const slowTexts = new Set();
for (const D of DAYS) for (const x of D.sentences) {
  texts.add(x.en); slowTexts.add(x.en);
  for (const sw of x.swap || []) for (const alt of sw.alts) texts.add(x.en.replace(new RegExp("\\b" + sw.w + "\\b", "i"), alt.w));   // 단어 바꿔 말하기 문장
  x.en.split(/\s+/).map(w => w.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, "")).filter(Boolean).forEach(w => texts.add(w));
}
TEXTS.forEach(t => texts.add(t)); MIMI.forEach(t => mimiTexts.add(t));   // 문법 교재: Mimi 대화 대사는 아이(Mimi) 목소리   // 문법 교재(GRAM): 문장 + 짧은 대답 + 낱말
// 문장의 공백 단위 낱말마다 Kokoro 토큰(단어 조각)을 이어 붙여 [시작, 끝] 을 구해요
function align(sentence, toks) {
  const T = toks.filter(t => /[A-Za-z0-9]/.test(t[0]) && t[1] != null && t[2] != null), out = []; let ti = 0;
  for (const w of sentence.split(/\s+/).filter(Boolean)) {
    const need = w.replace(/[^A-Za-z0-9]/g, "").length; let got = 0, first = null, last = null;
    while (ti < T.length && got < need) { got += T[ti][0].replace(/[^A-Za-z0-9]/g, "").length; if (first === null) first = T[ti][1]; last = T[ti][2]; ti++; }
    if (first === null) return null; out.push([+first.toFixed(2), +last.toFixed(2)]);
  }
  return out;
}
fs.mkdirSync(OUT, { recursive: true });
const keys = []; let made = 0;
const SLOW = { ...VOICES.default, speed: 0.65 };
const jobs = [...[...texts].map(t => ({ t, k: slug(t), v: VOICES.default })), ...[...mimiTexts].map(t => ({ t, k: "mimi_" + slug(t), v: VOICES.mimi })),
  ...[...slowTexts].map(t => ({ t, k: "slow_" + slug(t), v: SLOW }))];
// 날짜별 문장은 단어별 시간표(timings.js)도 만들어요: 앱의 '함께 읽기'에서 읽는 단어를 강조하는 데 써요
const TFILE = `${C}/timings.js`; let timings = {};
try { timings = new Function("window", fs.readFileSync(TFILE, "utf8") + ";return window.TIMINGS")({}) || {}; } catch (e) {}
const needTok = new Set(); for (const D of DAYS) for (const x of D.sentences) { needTok.add(slug(x.en)); needTok.add("slow_" + slug(x.en)); }
const todo = [];
for (const { t, k, v } of jobs) {
  if (!slug(t) || keys.includes(k)) continue; keys.push(k);
  const tok = needTok.has(k);
  if (!fs.existsSync(`${OUT}/${k}.m4a`) || (tok && !timings[k])) todo.push({ k, t: t.replace(/___/g, "..."), v, voice: v.voice, speed: v.speed, tok, sent: t });
}
if (todo.length) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "oq-kokoro-"));
  fs.writeFileSync(`${tmp}/jobs.json`, JSON.stringify(todo));
  cp.execFileSync(`${VENV}/bin/python`, [path.join(__dirname, "kokoro_tts.py"), `${tmp}/jobs.json`, tmp], { stdio: ["ignore", "ignore", "inherit"] });
  for (const j of todo) {
    if (j.tok && fs.existsSync(`${tmp}/${j.k}.tok.json`)) {
      const a = align(j.sent, JSON.parse(fs.readFileSync(`${tmp}/${j.k}.tok.json`, "utf8"))); if (a) timings[j.k] = a; else console.log("timing align failed:", j.sent);
    }
    const af = j.v.pitch === 1 ? "anull" : `asetrate=24000*${j.v.pitch},aresample=24000,atempo=${(1 / j.v.pitch).toFixed(5)}`;
    cp.execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", `${tmp}/${j.k}.wav`, "-af", af, "-ac", "1", "-c:a", "aac", "-b:a", "48k", `${OUT}/${j.k}.m4a`]);
    made++;
  }
  fs.rmSync(tmp, { recursive: true, force: true });
}
if (needTok.size) { for (const k of Object.keys(timings)) if (!keys.includes(k)) delete timings[k]; fs.writeFileSync(TFILE, `// 자동 생성 (node tools/gen_audio.js ${ID}) — 문장 속 단어별 [시작, 끝] 초. 함께 읽기에서 단어 강조에 사용\nwindow.TIMINGS = ${JSON.stringify(timings)};\n`); }
// 더 이상 쓰이지 않는 녹음 정리
for (const f of fs.readdirSync(OUT)) if (f.endsWith(".m4a") && !keys.includes(f.slice(0, -4))) fs.unlinkSync(`${OUT}/${f}`);
keys.sort();
fs.writeFileSync(`${C}/audio.js`, `// 자동 생성 (node tools/gen_audio.js ${ID}) — 미리 녹음된 음성 목록\nwindow.AUDIO_KEYS = ${JSON.stringify(keys)};\n`);
console.log(`audio: ${keys.length} total, ${made} new`);
