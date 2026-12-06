#!/usr/bin/env node
// 모든 교재 데이터에서 영어 단어 목록을 뽑아 JSON 배열로 출력합니다. (tools/gen_stress.py 가 사용)
const fs = require("fs");
const SKIP = new Set(["scene", "setting", "pic", "id", "ko", "color", "emoji", "e", "k", "hint", "unit", "note", "cover", "title_ko"]);
const words = new Set();
const walk = (v, key) => {
  if (typeof v === "string") { if (!SKIP.has(key)) (v.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || []).forEach(w => words.add(w.toLowerCase())); }
  else if (Array.isArray(v)) v.forEach(x => walk(x, key));
  else if (v && typeof v === "object") for (const k in v) walk(v[k], k);
};
for (const id of fs.readdirSync("courses")) {
  const d = `courses/${id}`; if (!fs.statSync(d).isDirectory()) continue;
  for (const f of ["data.js", "story.js"]) {
    if (!fs.existsSync(`${d}/${f}`)) continue;
    const src = fs.readFileSync(`${d}/${f}`, "utf8");
    const names = [...src.matchAll(/^(?:const|let|var)\s+([A-Z_]+)\s*=/gm)].map(m => m[1]);
    const m = { exports: {} };
    new Function("module", "window", src + `;module.exports={${names.join(",")}}`)(m, {});
    walk(m.exports, "");
  }
}
console.log(JSON.stringify([...words].sort()));
