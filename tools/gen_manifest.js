#!/usr/bin/env node
// 단어/동화 데이터(js/data.js, js/story.js)에서 그림 목록을 만들고, 아직 없는 그림만 art/BRIEF.md 로 정리합니다.
//   node tools/gen_manifest.js <교재id>   예) node tools/gen_manifest.js opposites-g1
//   → courses/<id>/manifest.json(전체 목록) + art/BRIEF.md(없는 그림만)
const fs = require("fs");
const ID = process.argv[2] || "opposites-g1", C = `courses/${ID}`;
const hasStory = fs.existsSync(`${C}/story.js`);
const src = fs.readFileSync(`${C}/data.js`, "utf8") + (hasStory ? fs.readFileSync(`${C}/story.js`, "utf8") : "") +
  ";module.exports={PAIRS:typeof PAIRS==='undefined'?[]:PAIRS,STORIES:typeof STORIES==='undefined'?[]:STORIES,DAYS:typeof DAYS==='undefined'?[]:DAYS,EPART:typeof EPART==='undefined'?'':EPART}";
const m = { exports: {} }; new Function("module", src)(m);
const { PAIRS, STORIES, DAYS, EPART } = m.exports;
const byId = Object.fromEntries(PAIRS.map(p => [p.id, p]));
const items = [];
const char = (file, desc) => items.push({ kind: "character", file, size: "512x512", desc });
const BLOCK = ID.startsWith("jjmikey");   // 게임 교재: Mimi/Mom 대신 일반적인 블록형 게임 캐릭터(특정 유튜버 캐릭터 금지)
if (!BLOCK) {
char("mimi.png", "Mimi, white child bunny, pink inner ears, blue overalls, waving, friendly smile");
char("mimi-happy.png", "Mimi jumping with joy (correct answer)");
char("mimi-oops.png", "Mimi tilting head, small sweat drop, encouraging (wrong answer)");
char("mom.png", "Mimi's mom: adult white bunny, pink inner ears, yellow apron, warm kind smile");
}
for (const S of STORIES) {
  items.push({ kind: "story", file: `story/${S.unit}-cover.png`, size: "1024x768", desc: `Book cover: "${S.title}". Mom bunny and Mimi (child bunny) in ${S.setting}. No text.` });
  S.panels.forEach((pn, i) => {
    const p = byId[pn.pair];
    items.push({ kind: "story", file: `story/${S.unit}-${i + 1}.png`, size: "1024x768", pair: pn.pair,
      desc: `Comic panel (4:3, full background, no text, keep top 35% calm for speech bubbles) in ${S.setting}. Mom bunny and Mimi (child bunny) are in the scene. The two opposite words must be visible in the SAME scene (follow the dialogue): ${p.a.w[0]} vs ${p.b.w[0]}`,
      dialogue: pn.lines.map(l => l[0] + ": " + l[1]), placeholder: pn.scene });
  });
}
// 날짜별 문장 교재: 문장마다 장면 1장 (story/d<Day>-<번호>.png)
// 상황 카드 교재: 그림 파일 이름은 문장의 img 필드(예전 문장 d<옛Day>-<번호>, 새 문장 n01~), 장면 설명은 brief(없으면 scene)
// 씬 교재(D.scenes): 그림은 문장별이 아니라 씬(이어지는 약 4문장)마다 1장 — story/<씬 id>.png
for (const D of DAYS) for (const sc of D.scenes || []) if (!sc.img) items.push({ kind: "story", file: `story/${sc.id}.png`, size: "1024x768", scene: sc.title, situation: `${D.title} (${D.ko})`,
  desc: `Block-game style illustration (4:3, full background, no text, keep top 30% calm) set in ${D.setting}. One picture for the whole scene "${sc.title}": ${sc.brief}`,
  dialogue: sc.sentences.map((x) => x[1] + " (" + x[2] + ")" + (x[4] ? " [" + x[4] + "]" : "")), placeholder: D.emoji });
for (const D of DAYS) if (!D.scenes) D.sentences.forEach((x, i) => (x.brief || x.scene) && items.push({ kind: "story", file: `story/${x.img || `d${D.day}-${i + 1}`}.png`, size: "1024x768",
  desc: BLOCK ? `Block-game style illustration (4:3, full background, no text, keep top 30% calm) set in ${D.setting}. Show this sentence clearly: ${x.brief || x.scene}`
    : `Comic panel (4:3, full background, no text, keep top 30% calm) set in ${D.setting}. Mimi (child bunny) and, if natural, Mom bunny. Show this sentence clearly: ${x.brief || x.scene}`,
  dialogue: [x.en + " (" + x.ko + ")"], placeholder: x.emoji }));
for (const p of PAIRS) for (const s of ["a", "b"]) {
  const x = p[s];
  items.push({ kind: "word", file: `${p.id}-${s}.png`, size: "512x512", word: x.w.join("/"),
    desc: x.s.replace(/\.$/, "") + " — single object scene that makes '" + x.w[0] + "' obvious", placeholder: x.e });
}
// 이미 있는 그림인지 확인 (동화 장면은 앱에 JPEG, 원본은 art/originals)
const exists = (it) => {
  if (it.kind === "story") {
    const base = it.file.replace(/\.png$/, "");
    return fs.existsSync(`${C}/img/${base}.jpg`) || fs.existsSync(`art/originals/${ID}/${it.file}`) || fs.existsSync(`${C}/img/${it.file}`);
  }
  return fs.existsSync(`${C}/img/${it.file}`);
};
items.forEach(it => it.done = exists(it));
const counts = {}; items.forEach(i => { counts[i.kind] = counts[i.kind] || { total: 0, missing: 0 }; counts[i.kind].total++; if (!i.done) counts[i.kind].missing++; });
fs.writeFileSync(`${C}/manifest.json`, JSON.stringify({ dir: `${C}/img/`, style: "see art/STYLE.md", priority: ["character", "story", "word"], counts, items }, null, 1));

const missing = items.filter(i => !i.done);
let md = `# Codex 작업 지시서 (자동 생성: node tools/gen_manifest.js)\n\n` +
  `먼저 \`art/STYLE.md\`를 읽고 스타일을 정확히 따르세요. 캐릭터 기준 그림은 \`${C}/img/mimi.png\`, \`${C}/img/mom.png\`입니다.\n\n` +
  `## 규칙\n- 아래 **없는 그림만** 만듭니다. 이미 있는 파일은 건드리지 마세요.\n- 단어 그림: 512×512 투명 PNG → \`${C}/img/<file>\`\n` +
  `- 동화 장면: 1024×768 PNG → \`${C}/img/<file>\` 로 저장(앱 쪽에서 JPEG로 변환하니 PNG로 두면 됨). 글자 금지, 위쪽 35%는 단순하게. 아래 dialogue(말하거나 읽는 문장)에 맞게 인물의 행동/표정이 보이게. 반대말 교재는 반대 개념 두 가지가 한 장면에 함께 보이게.\n` +
  `- 코드(js/css/html)는 수정 금지. 끝나면 만든 파일 목록과 크기를 보고하세요.\n\n` +
  `## 만들어야 할 그림 (${missing.length}개)\n`;
if (!missing.length) md += "\n없음 — 모든 그림이 준비되었습니다.\n";
for (const k of ["character", "story", "word"]) {
  const g = missing.filter(i => i.kind === k); if (!g.length) continue;
  md += `\n### ${k} (${g.length})\n`;
  for (const i of g) md += `- \`${i.file}\` (${i.size}) — ${i.desc}${i.dialogue ? `\n  - dialogue: ${i.dialogue.join(" / ")}` : ""}\n`;
}
if (BLOCK) md = md.replace(/먼저 `art\/STYLE\.md`[^\n]*\n/, `## 이 교재의 그림 기준 (art/STYLE.md의 토끼 캐릭터 대신 이 기준을 따르세요)
- 스타일: 마인크래프트·로블록스 느낌의 **아이용 블록(큐브) 게임 일러스트**. 밝고 선명한 색, 네모난 픽셀 질감, 부드러운 그림자, 무섭지 않게(몹도 귀엽게). 4:3 가로, 글자·로고·UI 금지, 위쪽 30%는 단순하게.
- 주인공은 **일반적인 블록형 게임 캐릭터 2명**입니다. 둘은 모든 그림에서 똑같이 보여야 해요: ① 청록색 셔츠에 파란 바지 ② 주황색 후드티에 갈색 바지. 얼굴은 네모난 머리에 단순한 눈·입(스티브 같은 일반 블록형 캐릭터).
- 몹(괴물)은 **일반적인 블록형 몹**: 초록 네모 몸의 크리퍼 같은 몹, 초록 피부 좀비 같은 몹, 블록형 소·돼지·늑대. 특정 영상·채널·유튜버(JJ, Mikey, Maizen 등)의 캐릭터나 로고, 공식 스킨을 그대로 그리지 마세요. 마인크래프트·로블록스의 로고·상표도 넣지 마세요.
- 첫 그림(sc01)을 기준 그림으로 만들고, 이후 모든 그림에서 두 캐릭터의 옷 색과 생김새를 같게 유지하세요.
`);
// 씬 교재(jjmikey 에피소드): art/BRIEF-jjmikey.md 에 공통 기준 + 에피소드별 구역(<!-- ep:id -->)을 두고, 이번 에피소드 구역만 다시 씁니다
if (BLOCK && DAYS.some((D) => D.scenes)) {
  const EID = ID.split("/").pop(), BF = "art/BRIEF-jjmikey.md";
  const miss = items.filter((i) => i.kind === "story" && !i.done), all = items.filter((i) => i.kind === "story");
  const scn = {}; for (const D of DAYS) for (const sc of D.scenes || []) scn[sc.id] = { D, sc };
  const reuse = DAYS.flatMap((D) => (D.scenes || []).filter((sc) => sc.img).map((sc) => `${sc.id}→${sc.img}`));
  const head = `# 그림 지시서 — jjmikey 에피소드 (자동 생성: node tools/gen_manifest.js jjmikey/episodes/<에피소드 id>)

그림은 **문장마다가 아니라 씬(장면)마다 1장**입니다. 한 씬은 같은 상황에서 이어지는 4문장이고, 앱은 그림 1장을 화면 위에 두고 그 씬의 문장들을 이어서 읽어요. 그림은 직접 그려서 \`courses/jjmikey/episodes/<에피소드 id>/img/story/<씬 id>.png\` 로 저장합니다 (앱용 JPEG는 변환 도구가 만듭니다).

## 공통 기준 (모든 에피소드)
- 그림체: **마인크래프트를 따라 한 그림체**. 정육면체 블록으로 만든 복셀 지형과 건물, 픽셀 질감(16×16 느낌)의 블록 텍스처(풀·흙·돌·나무·벽돌), 각진 블록형 캐릭터와 몹, 네모난 해와 구름, 마인크래프트 같은 게임 장면 느낌(블록 조명, 부드러운 그림자). 선명한 색, 아이가 봐도 무섭지 않게(몹도 귀엽고 우스꽝스럽게).
- 규격: 4:3 가로 1024×768, **글자·로고·UI(체력바·핫바·조준점 포함) 금지**, 위쪽 30%는 단순하게(제목/말풍선 자리).
- 주인공 블록 캐릭터 2명 — **모든 에피소드·모든 씬에서 똑같이**: A = 청록색 셔츠·파란 바지, B = 주황색 후드티·갈색 바지. 각진 큰 머리에 단순한 눈·입.
- 저작권: 공식 캐릭터 이름·로고·공식 스킨(스티브, 알렉스, 크리퍼, 좀비, 주민 등 공식 모습 그대로)은 복제하지 말고 같은 그림체의 **독자 디자인**으로 그리세요. 영상·채널·유튜버의 캐릭터와 다른 게임·애니메이션 캐릭터도 따라 그리지 마세요.
- 에피소드마다 첫 그림(sc01)을 기준으로 두 캐릭터와 몹의 생김새·옷 색을 이후 씬에서 같게 유지하세요.
- 코드(js/css/html)는 수정 금지. 끝나면 만든 파일 목록과 크기를 보고하세요.
`;
  let sec = `<!-- ep:${EID} -->\n\n## 에피소드 \`${EID}\` — 필요한 그림 ${miss.length}개 / 전체 ${all.length}개\n\n` +
    (EPART ? `**에피소드 설정**: ${EPART}\n` : "") + (reuse.length ? `\n**기존 그림 재사용(새로 그릴 필요 없음)**: ${reuse.join(", ")} (씬 id→그림 파일 id)\n` : "") + `\n저장 위치: \`${C}/img/story/<씬 id>.png\`\n`;
  if (!miss.length) sec += "\n없음 — 모든 그림이 준비되었습니다.\n";
  for (const it of miss) { const { D, sc } = scn[it.file.replace(/^story\/|\.png$/g, "")];
    sec += `\n### ${EID}/${sc.id} — ${sc.title} (${sc.ko})\n- 파일: \`${C}/img/${it.file}\` (1024×768) · 상황 카드 ${D.day}: ${D.title} (${D.ko})\n- 포함 문장 (영상 시간):\n` +
      sc.sentences.map((x) => `  - ${x[1]} — ${x[2]} [${x[4]}]`).join("\n") + `\n- 장면 묘사: ${sc.brief}\n`; }
  sec += `\n<!-- /ep:${EID} -->\n`;
  let old = ""; try { old = fs.readFileSync(BF, "utf8"); } catch (e) {}
  const secs = {}; old.replace(/<!-- ep:([\w-]+) -->[\s\S]*?<!-- \/ep:\1 -->\n?/g, (x, id) => { secs[id] = x; return x; });
  secs[EID] = sec;
  md = head + "\n" + Object.keys(secs).map((k) => secs[k]).join("\n");
}
fs.writeFileSync(`art/BRIEF-${ID.startsWith("jjmikey") ? "jjmikey" : ID}.md`, md);
console.log(JSON.stringify(counts), "missing:", missing.length);
