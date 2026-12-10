#!/usr/bin/env node
// 문장 은행(courses/jjmikey/episodes/backrooms/bank/)의 모든 줄 소리를 Kokoro 로 미리 녹음해요 → bank/audio/<slug>.m4a
//   기존 v31-audio/ · audio/ 에 같은 문장 소리가 있으면(bank 의 au 칸에 폴더가 적혀 있음) 새로 만들지 않고 그걸 써요.
//   목소리는 gen_audio_v31.js 의 기본 목소리와 같아요(af_heart, 속도 0.9). 없는 파일만 만들어요.
//   node tools/gen_audio_bank.js            준비는 tools/gen_audio.js 머리말과 같아요(KOKORO_VENV, ffmpeg).
const fs = require("fs"), cp = require("child_process"), os = require("os"), path = require("path");
const EP = "courses/jjmikey/episodes/backrooms", BK = `${EP}/bank`, OUT = `${BK}/audio`;
const G = {}; new Function("window", fs.readFileSync(`${BK}/index.js`, "utf8"))(G);
const lines = [];
for (const f of fs.readdirSync(BK).filter(f => /^c\d+\.js$/.test(f))) { const W = {}; new Function("window", fs.readFileSync(`${BK}/${f}`, "utf8"))(W); Object.values(W.BANK_CHUNKS).forEach(a => lines.push(...a)); }
const VENV = process.env.KOKORO_VENV || "/Volumes/T7/Build/claude-tmp/kokoro/.venv", V = { voice: "af_heart", speed: 0.9 };
fs.mkdirSync(OUT, { recursive: true });
const need = new Map();
for (const l of lines) if (!l.au.includes("/")) need.set(l.au, l.en);
const todo = [...need].filter(([k]) => !fs.existsSync(`${OUT}/${k}.m4a`));
let made = 0;
if (todo.length) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "oq-bank-"));
  fs.writeFileSync(`${tmp}/jobs.json`, JSON.stringify(todo.map(([k, t]) => ({ k, t, voice: V.voice, speed: V.speed, tok: false }))));
  cp.execFileSync(`${VENV}/bin/python`, [path.join(__dirname, "kokoro_tts.py"), `${tmp}/jobs.json`, tmp], { stdio: ["ignore", "ignore", "inherit"] });
  for (const [k] of todo) { cp.execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", `${tmp}/${k}.wav`, "-ac", "1", "-c:a", "aac", "-b:a", "48k", `${OUT}/${k}.m4a`]); made++; }
  fs.rmSync(tmp, { recursive: true, force: true });
}
for (const f of fs.readdirSync(OUT)) if (f.endsWith(".m4a") && !need.has(f.slice(0, -4))) fs.unlinkSync(`${OUT}/${f}`);   // 은행에 없는 소리는 지워요
const files = fs.readdirSync(OUT).filter(f => f.endsWith(".m4a")), bytes = files.reduce((a, f) => a + fs.statSync(`${OUT}/${f}`).size, 0);
console.log(`bank audio: ${need.size} needed (${lines.length - need.size} reused from v31-audio/audio), ${made} new, ${files.length} files, ${(bytes / 1048576).toFixed(1)} MB`);
