// 문법 친구들 — be · have · can: 주어에 따라 바뀌는 모양, 부정문(not·don't·doesn't·can't), 의문문(Is·Are·Do·Does·Can).
// 문장 소재는 리딩게이트(Lilly, Kevin, Mom, Lebron, Kitty, 호수, 버스, 도형)에서 가져왔어요.
//
// 새 문장 추가: ITEMS 에 한 줄 — [id, 동사("be"|"have"), 주어, 사람(p), 대답 대명사(pr), 나머지 말, 한국어(긍정), 한국어(부정), 한국어(의문), 이모지, (선택) scene]
//   p  : "I"(나) / "sg"(he·she·it·이름 하나) / "pl"(you·we·they·여럿)
//   pr : 질문에 대답할 때 쓰는 말 — he she it we they I  (You 로 물으면 I 로 대답!)
//   부정문·의문문·짧은 대답은 규칙으로 자동 생성되고, 소리는 node tools/gen_audio.js grammar-be-have 로 만들어요.
//   의문문 한국어를 "" 로 두면 그 문장은 의문문 연습에서 빠져요(예: Am I …? 는 어려워서 뺌).
//   그림: be·have 문장은 주어 카드(img/subj/<i|you|he|she|it|we|they>.jpg)를 자동으로 써요. 11번째 칸에 1 을 적은 문장(can, 물건이 여러 개인 have)은 전용 그림 img/story/<id>.jpg 를 써요(Codex 로 그려요).
const GRAM = (() => {
  const RAW = [
    // ----- be 동사 (주어 그림은 주어 카드 img/subj/<he|she|…>.jpg 를 자동으로 써요) -----
    ["b1", "be", "I", "I", "I", "happy", "나는 행복해요.", "나는 행복하지 않아요.", "", "😊"],
    ["b2", "be", "You", "pl", "I", "my friend", "너는 내 친구예요.", "너는 내 친구가 아니에요.", "너는 내 친구예요?", "🤝"],
    ["b3", "be", "He", "sg", "he", "at the lake", "그는 호수에 있어요.", "그는 호수에 없어요.", "그는 호수에 있어요?", "🏞️"],
    ["b4", "be", "She", "sg", "she", "on the bus", "그녀는 버스에 타고 있어요.", "그녀는 버스에 타고 있지 않아요.", "그녀는 버스에 타고 있어요?", "🚌"],
    ["b5", "be", "It", "sg", "it", "small", "그것은 작아요.", "그것은 작지 않아요.", "그것은 작아요?", "🐾"],
    ["b6", "be", "We", "pl", "we", "at the lake", "우리는 호수에 있어요.", "우리는 호수에 없어요.", "우리는 호수에 있어요?", "🏞️"],
    ["b7", "be", "They", "pl", "they", "friends", "그들은 친구예요.", "그들은 친구가 아니에요.", "그들은 친구예요?", "👫"],
    ["b8", "be", "They", "pl", "they", "on the bus", "그들은 버스에 타고 있어요.", "그들은 버스에 타고 있지 않아요.", "그들은 버스에 타고 있어요?", "🚌"],
    ["b9", "be", "Kevin", "sg", "he", "tall", "케빈은 키가 커요.", "케빈은 키가 크지 않아요.", "케빈은 키가 커요?", "📏"],
    ["b10", "be", "Lilly", "sg", "she", "happy", "릴리는 행복해요.", "릴리는 행복하지 않아요.", "릴리는 행복해요?", "😊"],
    // ----- have 동사 (h12~h18: 물건이 여러 개인 문장 · h10, h11: 복수 주어) -----
    ["h1", "have", "I", "I", "I", "a fishing rod", "나는 낚싯대가 있어요.", "나는 낚싯대가 없어요.", "", "🎣"],
    ["h2", "have", "You", "pl", "I", "a kitten", "너는 아기 고양이가 있어요.", "너는 아기 고양이가 없어요.", "너는 아기 고양이가 있어요?", "🐱"],
    ["h3", "have", "He", "sg", "he", "a fishing line", "그는 낚싯줄이 있어요.", "그는 낚싯줄이 없어요.", "그는 낚싯줄이 있어요?", "🎣"],
    ["h4", "have", "She", "sg", "she", "a pink hairclip", "그녀는 분홍 머리핀이 있어요.", "그녀는 분홍 머리핀이 없어요.", "그녀는 분홍 머리핀이 있어요?", "🎀"],
    ["h5", "have", "It", "sg", "it", "a long tail", "그것은 긴 꼬리가 있어요.", "그것은 긴 꼬리가 없어요.", "그것은 긴 꼬리가 있어요?", "🐾"],
    ["h6", "have", "We", "pl", "we", "small triangles", "우리는 작은 세모들이 있어요.", "우리는 작은 세모들이 없어요.", "우리는 작은 세모들이 있어요?", "🔺"],
    ["h7", "have", "They", "pl", "they", "a yellow bus", "그들은 노란 버스가 있어요.", "그들은 노란 버스가 없어요.", "그들은 노란 버스가 있어요?", "🚌"],
    ["h8", "have", "He", "sg", "he", "a big fish", "그는 큰 물고기가 있어요.", "그는 큰 물고기가 없어요.", "그는 큰 물고기가 있어요?", "🐟"],
    ["h9", "have", "She", "sg", "she", "a piece of fish", "그녀는 물고기 한 조각이 있어요.", "그녀는 물고기 한 조각이 없어요.", "그녀는 물고기 한 조각이 있어요?", "🐟"],
    ["h10", "have", "Lilly and Kevin", "pl", "they", "paper shapes", "릴리와 케빈은 종이 도형이 있어요.", "릴리와 케빈은 종이 도형이 없어요.", "릴리와 케빈은 종이 도형이 있어요?", "🟦"],
    ["h11", "have", "The kids", "pl", "they", "two fish", "아이들은 물고기가 두 마리 있어요.", "아이들은 물고기가 두 마리 없어요.", "아이들은 물고기가 두 마리 있어요?", "🐟"],
    // 물건이 여러 개인 문장 (has/have 는 주어를 보고 골라요 — 물건이 몇 개든 상관없어요)
    ["h12", "have", "I", "I", "I", "two pencils", "나는 연필이 두 자루 있어요.", "나는 연필이 두 자루 없어요.", "", "✏️✏️", 1],
    ["h13", "have", "You", "pl", "I", "two kittens", "너는 아기 고양이가 두 마리 있어요.", "너는 아기 고양이가 두 마리 없어요.", "너는 아기 고양이가 두 마리 있어요?", "🐱🐱", 1],
    ["h14", "have", "He", "sg", "he", "two fishing rods", "그는 낚싯대가 두 개 있어요.", "그는 낚싯대가 두 개 없어요.", "그는 낚싯대가 두 개 있어요?", "🎣🎣", 1],
    ["h15", "have", "She", "sg", "she", "three hairclips", "그녀는 머리핀이 세 개 있어요.", "그녀는 머리핀이 세 개 없어요.", "그녀는 머리핀이 세 개 있어요?", "🎀🎀🎀", 1],
    ["h16", "have", "It", "sg", "it", "four legs", "그것은 다리가 네 개 있어요.", "그것은 다리가 네 개 없어요.", "그것은 다리가 네 개 있어요?", "🐾🐾", 1],
    ["h17", "have", "We", "pl", "we", "three red circles", "우리는 빨간 동그라미가 세 개 있어요.", "우리는 빨간 동그라미가 세 개 없어요.", "우리는 빨간 동그라미가 세 개 있어요?", "⭕⭕⭕", 1],
    ["h18", "have", "They", "pl", "they", "two big fish", "그들은 큰 물고기가 두 마리 있어요.", "그들은 큰 물고기가 두 마리 없어요.", "그들은 큰 물고기가 두 마리 있어요?", "🐟🐟", 1],
    // ----- can 동사 (swim · climb · ride · walk · fly). 11번째 칸 1 = 이 문장 전용 그림 img/story/<id>.jpg 가 있음 -----
    ["c1", "can", "I", "I", "I", "swim in the lake", "나는 호수에서 수영할 수 있어요.", "나는 호수에서 수영할 수 없어요.", "", "🏊", 1],
    ["c2", "can", "You", "pl", "I", "ride a bike", "너는 자전거를 탈 수 있어요.", "너는 자전거를 탈 수 없어요.", "너는 자전거를 탈 수 있어요?", "🚲", 1],
    ["c3", "can", "He", "sg", "he", "climb a tree", "그는 나무에 오를 수 있어요.", "그는 나무에 오를 수 없어요.", "그는 나무에 오를 수 있어요?", "🌳", 1],
    ["c4", "can", "She", "sg", "she", "fly a kite", "그녀는 연을 날릴 수 있어요.", "그녀는 연을 날릴 수 없어요.", "그녀는 연을 날릴 수 있어요?", "🪁", 1],
    ["c5", "can", "It", "sg", "it", "fly", "그것은 날 수 있어요.", "그것은 날 수 없어요.", "그것은 날 수 있어요?", "🐦", 1],
    ["c6", "can", "We", "pl", "we", "walk to the lake", "우리는 호수까지 걸어갈 수 있어요.", "우리는 호수까지 걸어갈 수 없어요.", "우리는 호수까지 걸어갈 수 있어요?", "🚶", 1],
    ["c7", "can", "They", "pl", "they", "ride horses", "그들은 말을 탈 수 있어요.", "그들은 말을 탈 수 없어요.", "그들은 말을 탈 수 있어요?", "🐴", 1],
    ["c8", "can", "He", "sg", "he", "swim fast", "그는 빠르게 수영할 수 있어요.", "그는 빠르게 수영할 수 없어요.", "그는 빠르게 수영할 수 있어요?", "🏊", 1],
    ["c9", "can", "She", "sg", "she", "climb a rock", "그녀는 바위에 오를 수 있어요.", "그녀는 바위에 오를 수 없어요.", "그녀는 바위에 오를 수 있어요?", "🧗", 1],
    ["c10", "can", "It", "sg", "it", "climb a tree", "그것은 나무에 오를 수 있어요.", "그것은 나무에 오를 수 없어요.", "그것은 나무에 오를 수 있어요?", "🐱", 1],
    ["c11", "can", "We", "pl", "we", "fly a kite", "우리는 연을 날릴 수 있어요.", "우리는 연을 날릴 수 없어요.", "우리는 연을 날릴 수 있어요?", "🪁", 1],
    ["c12", "can", "They", "pl", "they", "walk to the bus", "그들은 버스까지 걸어갈 수 있어요.", "그들은 버스까지 걸어갈 수 없어요.", "그들은 버스까지 걸어갈 수 있어요?", "🚌", 1],
  ];
  const CARDKEY = { I: "i", You: "you", He: "he", She: "she", It: "it", We: "we", They: "they" };   // 주어 카드 그림 이름 (이름 주어는 대답 대명사 pr 로)
  const ITEMS = RAW.map(([id, verb, subj, p, pr, obj, k0, k1, k2, emoji, scene]) => ({ id, verb, subj, p, pr, obj, ko: [k0, k1, k2], emoji, scene, card: CARDKEY[subj] || pr, noq: !k2 }));
  const byId = Object.fromEntries(ITEMS.map((x) => [x.id, x]));
  const KIND = { form: 0, neg: 1, q: 2 };

  const lc = (s) => (/^(You|We|They|It|He|She|The)\b/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);   // 문장 중간에서는 소문자 (이름·I 는 그대로)
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const j = (...a) => a.filter(Boolean).join(" ");
  const BE = { I: "am", sg: "is", pl: "are" }, BEN = { I: "am not", sg: "isn't", pl: "aren't" };
  const third = (pr) => pr === "he" || pr === "she" || pr === "it";

  // 문장을 [앞 + 바뀌는 말 + 뒤] 로 나눠요: 빈칸 문제와 규칙 화면(색칠)에서 같이 써요
  const v3 = (vp) => { const [w, ...r] = vp.split(" "); return j(/[^aeiou]y$/.test(w) ? w.slice(0, -1) + "ies" : w + "s", ...r); };   // swim → swims, fly → flies
  function parts(it, kind) {
    const sg = it.p === "sg", L = lc(it.subj), o = it.obj;
    if (it.verb === "can") {
      if (kind === "form") return { pre: it.subj, ans: "can", post: o, opts: ["can", "can't"], end: "." };
      if (kind === "neg") return { pre: it.subj, ans: "can't", post: o, opts: ["can't", "can"], end: "." };
      return { pre: "", ans: "Can", post: j(L, o), opts: ["Can", "Does"], end: "?" };
    }
    if (it.verb === "be") {
      if (kind === "form") return { pre: it.subj, ans: BE[it.p], post: o, opts: ["am", "is", "are"], end: "." };
      if (kind === "neg") return { pre: it.subj, ans: BEN[it.p], post: o, opts: ["am not", "isn't", "aren't"], end: "." };
      return { pre: "", ans: cap(BE[it.p]), post: j(L, o), opts: ["Am", "Is", "Are"], end: "?" };
    }
    if (kind === "form") return { pre: it.subj, ans: sg ? "has" : "have", post: o, opts: ["have", "has"], end: "." };
    if (kind === "neg") return { pre: it.subj, ans: sg ? "doesn't" : "don't", post: j("have", o), opts: ["don't", "doesn't"], end: "." };
    return { pre: "", ans: sg ? "Does" : "Do", post: j(L, "have", o), opts: ["Do", "Does"], end: "?" };
  }
  const SA = {   // 짧은 대답
    yes: (it) => it.verb === "can" ? `Yes, ${it.pr} can.` : it.verb === "be" ? `Yes, ${it.pr} ${{ I: "am", you: "are", we: "are", they: "are" }[it.pr] || "is"}.` : `Yes, ${it.pr} ${third(it.pr) ? "does" : "do"}.`,
    no: (it) => it.verb === "can" ? `No, ${it.pr} can't.` : it.verb === "be" ? `No, ${it.pr === "I" ? "I'm not" : it.pr + " " + (third(it.pr) ? "isn't" : "aren't")}.` : `No, ${it.pr} ${third(it.pr) ? "doesn't" : "don't"}.`,
  };
  const en = (it, kind) => { if (SA[kind]) return SA[kind](it); const P = parts(it, kind); return j(P.pre, P.ans, P.post) + P.end; };
  const blank = (it, kind) => { const P = parts(it, kind); return j(P.pre, "___", P.post) + P.end; };
  const ko = (it, kind) => it.ko[KIND[kind]];
  // 틀리기 쉬운 보기(잘못된 문장)
  function wrong(it, kind) {
    const P = parts(it, kind), s = it.subj, L = lc(s), o = it.obj, sg = it.p === "sg", w = P.opts.filter((x) => x !== P.ans);
    if (it.verb === "can") {
      if (kind === "form") return [j(s, "can", v3(o)) + ".", j(s, "cans", o) + "."];                      // He can swims. / He cans swim.
      if (kind === "neg") return [j(s, "can", o) + ".", j(s, "can't", v3(o)) + "."];                      // 긍정으로 말함 / He can't swims.
      return [j(sg ? "Does" : "Do", L, "can", o) + "?", j(L[0].toUpperCase() + L.slice(1), "can", o) + "?"];   // Does he can swim? / He can swim?
    }
    if (it.verb === "be") {
      if (kind === "form") return w.map((a) => j(s, a, o) + ".");
      if (kind === "neg") return [j(s, w[0], o) + ".", j(s, sg ? "doesn't" : "don't", o) + "."];
      return [j(w[0], L, o) + "?", j(s, BE[it.p], o) + "?"];
    }
    if (kind === "form") return [j(s, sg ? "have" : "has", o) + "."];
    if (kind === "neg") return [j(s, sg ? "don't" : "doesn't", "have", o) + ".", j(s, P.ans, "has", o) + "."];
    return [j(w[0], L, "have", o) + "?", j(P.ans, L, "has", o) + "?"];
  }
  // 짧은 대답 문제의 틀린 보기: 반대 대답 + 다른 동사로 한 대답
  function wrongAns(it, truth) {
    const other = { ...it, verb: it.verb === "have" ? "be" : it.verb === "be" ? "have" : "have" };
    return [SA[truth === "yes" ? "no" : "yes"](it), SA[truth](other)];
  }
  const tokens = (s) => s.split(/\s+/).map((w) => w.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, "")).filter(Boolean);

  // ----- 주어 카드 (레슨 0 "주어 친구들") -----
  const SUBJECTS = [
    { k: "i", en: "I", ko: "나", hint: "말하는 나 자신", c: "#ffb86b" },
    { k: "you", en: "You", ko: "너", hint: "내가 말을 거는 사람", c: "#ffd54a" },
    { k: "he", en: "He", ko: "그", hint: "남자 한 명", c: "#6cc4f2" },
    { k: "she", en: "She", ko: "그녀", hint: "여자 한 명", c: "#ff8fa3" },
    { k: "it", en: "It", ko: "그것", hint: "동물이나 물건 하나", c: "#7bd88f" },
    { k: "we", en: "We", ko: "우리", hint: "나와 다른 사람들", c: "#b79cf5" },
    { k: "they", en: "They", ko: "그들", hint: "다른 여러 명(사람 · 동물 · 물건)", c: "#4cc9b0" },
  ];

  // ----- 레슨 -----
  const ids = (p, a) => a.map((n) => p + n);
  const rng = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const LESSONS = [
    { id: "who", title: "주어 친구들", ko: "I · You · He · She · It · We · They", emoji: "👋", color: "#ffb86b", kind: "subj", items: [],
      note: "문장에서 '누가'를 말하는 낱말이에요. 그림을 보고 누구인지 알아맞혀 봐요." },
    { id: "be-1", title: "be동사 ① 주어 따라 바뀌어요", ko: "am · is · are", emoji: "🟢", color: "#7bd88f", kind: "form", items: ids("b", rng(1, 10)),
      note: "주어에 따라 am · is · are 로 바뀌어요.",
      rows: [{ l: "I (나)", id: "b1", k: "form", c: 0 }, { l: "He · She · It · 이름 하나", id: "b3", k: "form", c: 1 }, { l: "You · We · They · 여럿", id: "b7", k: "form", c: 2 }] },
    { id: "be-2", title: "be동사 ② 아니에요", ko: "am not · isn't · aren't", emoji: "🚫", color: "#f28b82", kind: "neg", items: ids("b", rng(1, 10)),
      note: "be동사 뒤에 not! isn't · aren't 는 줄임말이에요.",
      rows: [{ l: "I (나)", id: "b1", k: "neg", c: 0 }, { l: "He · She · It · 이름 하나", id: "b3", k: "neg", c: 1 }, { l: "You · We · They · 여럿", id: "b7", k: "neg", c: 2 }] },
    { id: "be-3", title: "be동사 ③ ~예요? 물어봐요", ko: "Is · Are", emoji: "❓", color: "#6cc4f2", kind: "q", items: ids("b", rng(2, 10)),
      note: "be동사를 맨 앞으로 보내서 물어봐요.",
      rows: [{ l: "He · She · It · 이름 하나", id: "b3", k: "q", c: 1 }, { l: "You · We · They · 여럿", id: "b7", k: "q", c: 2 }, { l: "네", id: "b3", k: "yes", c: 1 }, { l: "아니요", id: "b3", k: "no", c: 1 }] },
    { id: "have-1", title: "have ① 주어 따라 바뀌어요", ko: "have · has", emoji: "🎒", color: "#ffb86b", kind: "form", items: ids("h", rng(1, 18)),
      note: "he · she · it 이면 has, 나머지는 have! 물건이 몇 개든 주어만 보면 돼요.",
      rows: [{ l: "I · You · We · They", id: "h6", k: "form", c: 0 }, { l: "I · You · We · They + 물건 여러 개", id: "h12", k: "form", c: 0 }, { l: "He · She · It + 물건 하나", id: "h3", k: "form", c: 1 }, { l: "He · She · It + 물건 여러 개 → 그래도 has!", id: "h14", k: "form", c: 1 }] },
    { id: "have-2", title: "have ② 없어요", ko: "don't · doesn't", emoji: "🙅", color: "#c58bf2", kind: "neg", items: ids("h", rng(1, 18)),
      note: "don't · doesn't 뒤에는 항상 have 예요.",
      rows: [{ l: "I · You · We · They", id: "h6", k: "neg", c: 0 }, { l: "I · You · We · They + 물건 여러 개", id: "h12", k: "neg", c: 0 }, { l: "He · She · It + 물건 하나", id: "h3", k: "neg", c: 1 }, { l: "He · She · It + 물건 여러 개", id: "h14", k: "neg", c: 1 }] },
    { id: "have-3", title: "have ③ 있어요? 물어봐요", ko: "Do · Does", emoji: "🔍", color: "#5eb0ef", kind: "q", items: ids("h", rng(2, 18)),
      note: "Do · Does 로 시작해요. he · she · it 은 Does!",
      rows: [{ l: "I · You · We · They", id: "h6", k: "q", c: 0 }, { l: "He · She · It + 물건 하나", id: "h3", k: "q", c: 1 }, { l: "He · She · It + 물건 여러 개", id: "h14", k: "q", c: 1 }, { l: "네 (you → I)", id: "h2", k: "yes", c: 0 }, { l: "아니요 (you → I)", id: "h2", k: "no", c: 0 }, { l: "네 (he)", id: "h3", k: "yes", c: 1 }, { l: "아니요 (he)", id: "h3", k: "no", c: 1 }] },
    { id: "can-1", title: "can ① 할 수 있어요", ko: "can + swim · climb · ride · walk · fly", emoji: "💪", color: "#4cc9b0", kind: "form", items: ids("c", rng(1, 12)),
      note: "can 뒤에는 동사 그대로! 주어가 누구든 같아요.",
      rows: [{ l: "I · You · We · They", id: "c7", k: "form", c: 0 }, { l: "He · She · It", id: "c3", k: "form", c: 1 }, { l: "동사는 그대로 (flies ❌ → fly ⭕)", id: "c5", k: "form", c: 2 }] },
    { id: "can-2", title: "can ② 할 수 없어요", ko: "can't", emoji: "🙈", color: "#f2a65e", kind: "neg", items: ids("c", rng(1, 12)),
      note: "can't 뒤에도 동사 그대로예요.",
      rows: [{ l: "I · You · We · They", id: "c7", k: "neg", c: 0 }, { l: "He · She · It", id: "c3", k: "neg", c: 1 }, { l: "동사는 그대로 (flies ❌ → fly ⭕)", id: "c5", k: "neg", c: 2 }] },
    { id: "can-3", title: "can ③ 할 수 있어요? 물어봐요", ko: "Can ~?", emoji: "🙋", color: "#5eb0ef", kind: "q", items: ids("c", rng(2, 12)),
      note: "Can 을 맨 앞에! Do · Does 는 필요 없어요.",
      rows: [{ l: "I · You · We · They", id: "c7", k: "q", c: 0 }, { l: "He · She · It", id: "c3", k: "q", c: 1 }, { l: "네", id: "c3", k: "yes", c: 1 }, { l: "아니요", id: "c3", k: "no", c: 1 }, { l: "you 로 물으면 I 로 대답", id: "c2", k: "yes", c: 0 }] },
    { id: "mix", title: "섞어서 도전!", ko: "be · have · can · 부정 · 질문", emoji: "🏆", color: "#ff8fa3", kind: "mix", items: ITEMS.map((x) => x.id),
      note: "지금까지 배운 것을 모두 섞었어요. 한국어 뜻을 보고 알맞은 영어 문장을 골라요.",
      rows: [{ l: "be동사", id: "b3", k: "form", c: 1 }, { l: "be동사 아니에요", id: "b3", k: "neg", c: 1 }, { l: "be동사 질문", id: "b3", k: "q", c: 1 }, { l: "have 동사", id: "h3", k: "form", c: 1 }, { l: "have 아니에요", id: "h3", k: "neg", c: 1 }, { l: "have 질문", id: "h3", k: "q", c: 1 }, { l: "can", id: "c3", k: "form", c: 1 }, { l: "can't", id: "c3", k: "neg", c: 1 }, { l: "Can ~?", id: "c3", k: "q", c: 1 }] },
  ];

  // ----- Mimi와 이야기해요 (평가 없는 말하기 연습): Mimi 가 아이에게 묻고, 아이가 소리 내어 대답해요 -----
  //  q: Mimi 의 질문 / yes · no: 아이가 말할 대답 / rYes · rNo · rAny: Mimi 의 맞장구(대답에 따라 · 아무 대답에나)
  const DIALOGS = [
    { id: "talk-be", title: "Mimi와 이야기해요 ① be", ko: "Are you ~?", emoji: "💬", color: "#7bd88f", turns: [
      { q: "Are you happy?", yes: "Yes, I am.", no: "No, I'm not.", rYes: "Me too! I am happy!", rNo: "That's okay. I am here!", rAny: "Thank you for telling me!" },
      { q: "Are you my friend?", yes: "Yes, I am.", no: "No, I'm not.", rYes: "Yay! We are friends!", rNo: "Oh! Let's play, then!", rAny: "I like you!" },
      { q: "Are you hungry?", yes: "Yes, I am.", no: "No, I'm not.", rYes: "Me too! Let's eat!", rNo: "OK! Let's play!", rAny: "Okay!" },
      { q: "Are you tired?", yes: "Yes, I am.", no: "No, I'm not.", rYes: "Let's rest, then!", rNo: "Great! You are strong!", rAny: "I see!" },
      { q: "Are you ready?", yes: "Yes, I am.", no: "No, I'm not.", rYes: "Great! Let's go!", rNo: "OK. Take your time.", rAny: "Good job!" },
    ] },
    { id: "talk-have", title: "Mimi와 이야기해요 ② have", ko: "Do you have ~?", emoji: "💬", color: "#ffb86b", turns: [
      { q: "Do you have a pencil?", yes: "Yes, I do.", no: "No, I don't.", rYes: "Great! I have a pencil, too!", rNo: "That's okay! I have two!", rAny: "Okay!" },
      { q: "Do you have a pet?", yes: "Yes, I do.", no: "No, I don't.", rYes: "Wow! I love pets!", rNo: "OK! Pets are fun!", rAny: "Pets are fun!" },
      { q: "Do you have a bike?", yes: "Yes, I do.", no: "No, I don't.", rYes: "Cool! Let's ride!", rNo: "OK! We can walk!", rAny: "Nice!" },
      { q: "Do you have a kite?", yes: "Yes, I do.", no: "No, I don't.", rYes: "Fun! Let's fly it!", rNo: "OK! I have a kite.", rAny: "Nice!" },
      { q: "Do you have two eyes?", yes: "Yes, I do.", no: "No, I don't.", rYes: "Me too! I have two eyes!", rNo: "Ha ha! You are funny!", rAny: "Ha ha!" },
    ] },
    { id: "talk-can", title: "Mimi와 이야기해요 ③ can", ko: "Can you ~?", emoji: "💬", color: "#4cc9b0", turns: [
      { q: "Can you swim?", yes: "Yes, I can.", no: "No, I can't.", rYes: "Wow! You can swim!", rNo: "That's okay. You can learn!", rAny: "Nice!" },
      { q: "Can you ride a bike?", yes: "Yes, I can.", no: "No, I can't.", rYes: "Cool! Let's ride!", rNo: "OK! You can learn!", rAny: "Nice!" },
      { q: "Can you climb a tree?", yes: "Yes, I can.", no: "No, I can't.", rYes: "Wow! You are strong!", rNo: "OK! Trees are tall!", rAny: "Nice!" },
      { q: "Can you fly?", yes: "Yes, I can.", no: "No, I can't.", rYes: "Wow! Fly with me!", rNo: "Me too! I can't fly!", rAny: "Ha ha!" },
      { q: "Can you walk to the lake?", yes: "Yes, I can.", no: "No, I can't.", rYes: "Great! Let's go!", rNo: "OK! Let's take the bus!", rAny: "Let's go!" },
    ] },
  ];
  // Mimi(아이 목소리)가 말하는 대사 전부 — tools/gen_audio.js 가 사용
  const mimiTexts = () => [...new Set(DIALOGS.flatMap((d) => d.turns.flatMap((t) => [t.q, t.rYes, t.rNo, t.rAny])))];

  // 소리를 만들어야 하는 모든 문장 + 낱말 (tools/gen_audio.js 가 사용)
  function texts() {
    const set = new Set();
    for (const it of ITEMS) for (const k of ["form", "neg", "q", "yes", "no"]) {
      if (it.noq && (k === "q" || k === "yes" || k === "no")) continue;
      const t = en(it, k); set.add(t); tokens(t).forEach((w) => set.add(w));
    }
    SUBJECTS.forEach((x) => set.add(x.en));
    DIALOGS.forEach((d) => d.turns.forEach((t) => [t.yes, t.no].forEach((x) => set.add(x))));   // 아이가 따라 말할 대답
    return [...set];
  }
  return { ITEMS, byId, LESSONS, SUBJECTS, DIALOGS, mimiTexts, parts, en, blank, ko, wrong, wrongAns, tokens, texts, KIND };
})();
