// 문법 친구들 — be동사 / have 동사: 주어에 따라 바뀌는 모양, 부정문, 의문문(Is·Are·Do·Does).
// 문장 소재는 리딩게이트(Lilly, Kevin, Mom, Lebron, Kitty, 호수, 버스, 도형)에서 가져왔어요.
//
// 새 문장 추가: ITEMS 에 한 줄 — [id, 동사("be"|"have"), 주어, 사람(p), 대답 대명사(pr), 나머지 말, 한국어(긍정), 한국어(부정), 한국어(의문), 이모지, (선택) scene]
//   p  : "I"(나) / "sg"(he·she·it·이름 하나) / "pl"(you·we·they·여럿)
//   pr : 질문에 대답할 때 쓰는 말 — he she it we they I  (You 로 물으면 I 로 대답!)
//   부정문·의문문·짧은 대답은 규칙으로 자동 생성되고, 소리는 node tools/gen_audio.js grammar-be-have 로 만들어요.
//   의문문 한국어를 "" 로 두면 그 문장은 의문문 연습에서 빠져요(예: Am I …? 는 어려워서 뺌).
//   그림이 꼭 필요한 문장만 scene(영어 장면 설명)을 적고 Codex 로 courses/grammar-be-have/img/story/<id>.jpg 를 그려요. 없으면 이모지 카드.
const GRAM = (() => {
  const RAW = [
    // ----- be 동사 -----
    ["b1", "be", "I", "I", "I", "on the bus", "나는 버스에 타고 있어요.", "나는 버스에 타고 있지 않아요.", "", "🚌"],
    ["b2", "be", "You", "pl", "I", "my friend", "너는 내 친구예요.", "너는 내 친구가 아니에요.", "너는 내 친구예요?", "🤝"],
    ["b3", "be", "Kevin", "sg", "he", "at the lake", "케빈은 호수에 있어요.", "케빈은 호수에 없어요.", "케빈은 호수에 있어요?", "🏞️"],
    ["b4", "be", "Lilly", "sg", "she", "happy", "릴리는 행복해요.", "릴리는 행복하지 않아요.", "릴리는 행복해요?", "😊"],
    ["b5", "be", "Mom", "sg", "she", "by the fire", "엄마는 불 옆에 있어요.", "엄마는 불 옆에 없어요.", "엄마는 불 옆에 있어요?", "🔥"],
    ["b6", "be", "Kitty", "sg", "it", "small", "키티는 작아요.", "키티는 작지 않아요.", "키티는 작아요?", "🐱"],
    ["b7", "be", "Lilly and Kevin", "pl", "they", "friends", "릴리와 케빈은 친구예요.", "릴리와 케빈은 친구가 아니에요.", "릴리와 케빈은 친구예요?", "👫"],
    ["b8", "be", "The animals", "pl", "they", "in a line", "동물들이 줄을 서 있어요.", "동물들이 줄을 서 있지 않아요.", "동물들이 줄을 서 있어요?", "🦆"],
    ["b9", "be", "We", "pl", "we", "at the lake", "우리는 호수에 있어요.", "우리는 호수에 없어요.", "우리는 호수에 있어요?", "🏞️"],
    ["b10", "be", "It", "sg", "it", "a circle", "그것은 동그라미예요.", "그것은 동그라미가 아니에요.", "그것은 동그라미예요?", "⭕"],
    ["b11", "be", "The fish", "sg", "it", "big", "그 물고기는 커요.", "그 물고기는 크지 않아요.", "그 물고기는 커요?", "🐟"],
    ["b12", "be", "They", "pl", "they", "on the bus", "그들은 버스에 타고 있어요.", "그들은 버스에 타고 있지 않아요.", "그들은 버스에 타고 있어요?", "🚌"],
    // ----- have 동사 -----
    ["h1", "have", "I", "I", "I", "a fishing rod", "나는 낚싯대가 있어요.", "나는 낚싯대가 없어요.", "", "🎣"],
    ["h2", "have", "You", "pl", "I", "a kitten", "너는 아기 고양이가 있어요.", "너는 아기 고양이가 없어요.", "너는 아기 고양이가 있어요?", "🐱"],
    ["h3", "have", "Kevin", "sg", "he", "a fishing line", "케빈은 낚싯줄이 있어요.", "케빈은 낚싯줄이 없어요.", "케빈은 낚싯줄이 있어요?", "🎣"],
    ["h4", "have", "Lilly", "sg", "she", "a pink hairclip", "릴리는 분홍 머리핀이 있어요.", "릴리는 분홍 머리핀이 없어요.", "릴리는 분홍 머리핀이 있어요?", "🎀"],
    ["h5", "have", "Mom", "sg", "she", "a big fish", "엄마는 큰 물고기가 있어요.", "엄마는 큰 물고기가 없어요.", "엄마는 큰 물고기가 있어요?", "🐟"],
    ["h6", "have", "Lebron", "sg", "he", "an orange shirt", "르브론은 주황색 셔츠가 있어요.", "르브론은 주황색 셔츠가 없어요.", "르브론은 주황색 셔츠가 있어요?", "👕"],
    ["h7", "have", "We", "pl", "we", "small triangles", "우리는 작은 세모들이 있어요.", "우리는 작은 세모들이 없어요.", "우리는 작은 세모들이 있어요?", "🔺"],
    ["h8", "have", "They", "pl", "they", "a yellow bus", "그들은 노란 버스가 있어요.", "그들은 노란 버스가 없어요.", "그들은 노란 버스가 있어요?", "🚌"],
    ["h9", "have", "Kitty", "sg", "it", "a piece of fish", "키티는 물고기 한 조각이 있어요.", "키티는 물고기 한 조각이 없어요.", "키티는 물고기 한 조각이 있어요?", "🐟"],
    ["h10", "have", "Lilly and Kevin", "pl", "they", "paper shapes", "릴리와 케빈은 종이 도형이 있어요.", "릴리와 케빈은 종이 도형이 없어요.", "릴리와 케빈은 종이 도형이 있어요?", "🟦"],
    ["h11", "have", "The lake", "sg", "it", "many fish", "그 호수에는 물고기가 많아요.", "그 호수에는 물고기가 많지 않아요.", "그 호수에는 물고기가 많아요?", "🏞️"],
    ["h12", "have", "Mimi", "sg", "she", "long ears", "미미는 긴 귀가 있어요.", "미미는 긴 귀가 없어요.", "미미는 긴 귀가 있어요?", "🐰"],
  ];
  const ITEMS = RAW.map(([id, verb, subj, p, pr, obj, k0, k1, k2, emoji, scene]) => ({ id, verb, subj, p, pr, obj, ko: [k0, k1, k2], emoji, scene, noq: !k2 }));
  const byId = Object.fromEntries(ITEMS.map((x) => [x.id, x]));
  const KIND = { form: 0, neg: 1, q: 2 };

  const lc = (s) => (/^(You|We|They|It|The)\b/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);   // 문장 중간에서는 소문자 (이름·I 는 그대로)
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const j = (...a) => a.filter(Boolean).join(" ");
  const BE = { I: "am", sg: "is", pl: "are" }, BEN = { I: "am not", sg: "isn't", pl: "aren't" };
  const third = (pr) => pr === "he" || pr === "she" || pr === "it";

  // 문장을 [앞 + 바뀌는 말 + 뒤] 로 나눠요: 빈칸 문제와 규칙 화면(색칠)에서 같이 써요
  function parts(it, kind) {
    const sg = it.p === "sg", L = lc(it.subj), o = it.obj;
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
    yes: (it) => it.verb === "be" ? `Yes, ${it.pr} ${{ I: "am", you: "are", we: "are", they: "are" }[it.pr] || "is"}.` : `Yes, ${it.pr} ${third(it.pr) ? "does" : "do"}.`,
    no: (it) => it.verb === "be" ? `No, ${it.pr === "I" ? "I'm not" : it.pr + " " + (third(it.pr) ? "isn't" : "aren't")}.` : `No, ${it.pr} ${third(it.pr) ? "doesn't" : "don't"}.`,
  };
  const en = (it, kind) => { if (SA[kind]) return SA[kind](it); const P = parts(it, kind); return j(P.pre, P.ans, P.post) + P.end; };
  const blank = (it, kind) => { const P = parts(it, kind); return j(P.pre, "___", P.post) + P.end; };
  const ko = (it, kind) => it.ko[KIND[kind]];
  // 틀리기 쉬운 보기(잘못된 문장)
  function wrong(it, kind) {
    const P = parts(it, kind), s = it.subj, L = lc(s), o = it.obj, sg = it.p === "sg", w = P.opts.filter((x) => x !== P.ans);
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
    const other = { ...it, verb: it.verb === "be" ? "have" : "be" };
    return [SA[truth === "yes" ? "no" : "yes"](it), SA[truth](other)];
  }
  const tokens = (s) => s.split(/\s+/).map((w) => w.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, "")).filter(Boolean);

  // ----- 레슨 -----
  const ids = (p, a) => a.map((n) => p + n);
  const LESSONS = [
    { id: "be-1", title: "be동사 ① 주어 따라 바뀌어요", ko: "am · is · are", emoji: "🟢", color: "#7bd88f", kind: "form", items: ids("b", [1, 2, 3, 4, 5, 7, 8, 9, 10, 12]),
      note: "be동사는 '~이에요 / ~에 있어요'라는 뜻이에요. 주어를 보고 am · is · are 중에 골라요.",
      rows: [{ l: "I (나)", id: "b1", k: "form", c: 0 }, { l: "He · She · It · 이름 하나", id: "b3", k: "form", c: 1 }, { l: "You · We · They · 여럿", id: "b7", k: "form", c: 2 }] },
    { id: "be-2", title: "be동사 ② 아니에요", ko: "am not · isn't · aren't", emoji: "🚫", color: "#f28b82", kind: "neg", items: ids("b", [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12]),
      note: "be동사 뒤에 not 을 붙이면 '~이 아니에요 / ~에 없어요'가 돼요. isn't = is not, aren't = are not 이에요.",
      rows: [{ l: "I (나)", id: "b1", k: "neg", c: 0 }, { l: "He · She · It · 이름 하나", id: "b3", k: "neg", c: 1 }, { l: "You · We · They · 여럿", id: "b7", k: "neg", c: 2 }] },
    { id: "be-3", title: "be동사 ③ ~예요? 물어봐요", ko: "Is · Are", emoji: "❓", color: "#6cc4f2", kind: "q", items: ids("b", [2, 3, 4, 5, 6, 7, 9, 10, 11, 12]),
      note: "물어볼 때는 be동사를 맨 앞으로! 대답도 be동사로 해요. (You 로 물으면 I 로 대답해요)",
      rows: [{ l: "He · She · It · 이름 하나", id: "b3", k: "q", c: 1 }, { l: "You · We · They · 여럿", id: "b7", k: "q", c: 2 }, { l: "네", id: "b3", k: "yes", c: 1 }, { l: "아니요", id: "b3", k: "no", c: 1 }] },
    { id: "have-1", title: "have ① 주어 따라 바뀌어요", ko: "have · has", emoji: "🎒", color: "#ffb86b", kind: "form", items: ids("h", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
      note: "have 는 '가지고 있어요 / 있어요'라는 뜻이에요. he · she · it (하나) 이 주어일 때만 has 로 바뀌어요.",
      rows: [{ l: "I · You · We · They · 여럿", id: "h7", k: "form", c: 0 }, { l: "He · She · It · 이름 하나", id: "h3", k: "form", c: 1 }] },
    { id: "have-2", title: "have ② 없어요", ko: "don't · doesn't", emoji: "🙅", color: "#c58bf2", kind: "neg", items: ids("h", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
      note: "have 앞에 don't / doesn't 를 붙여요. doesn't 뒤에는 has 가 아니라 have! (doesn't have ⭕ / doesn't has ❌)",
      rows: [{ l: "I · You · We · They · 여럿", id: "h7", k: "neg", c: 0 }, { l: "He · She · It · 이름 하나", id: "h3", k: "neg", c: 1 }] },
    { id: "have-3", title: "have ③ 있어요? 물어봐요", ko: "Do · Does", emoji: "🔍", color: "#5eb0ef", kind: "q", items: ids("h", [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
      note: "Do / Does 로 시작해서 물어요. he · she · it 이 주어이면 Does, 나머지는 Do. 질문 속 동사는 has 가 아니라 have 예요. 대답도 do / does 로 해요.",
      rows: [{ l: "I · You · We · They · 여럿", id: "h7", k: "q", c: 0 }, { l: "He · She · It · 이름 하나", id: "h3", k: "q", c: 1 }, { l: "네 (you → I)", id: "h2", k: "yes", c: 0 }, { l: "아니요 (you → I)", id: "h2", k: "no", c: 0 }, { l: "네 (he)", id: "h3", k: "yes", c: 1 }, { l: "아니요 (he)", id: "h3", k: "no", c: 1 }] },
    { id: "mix", title: "섞어서 도전!", ko: "be · have · 부정 · 질문", emoji: "🏆", color: "#ff8fa3", kind: "mix", items: ITEMS.map((x) => x.id),
      note: "지금까지 배운 것을 모두 섞었어요. 한국어 뜻을 보고 알맞은 영어 문장을 골라요.",
      rows: [{ l: "be동사", id: "b3", k: "form", c: 1 }, { l: "be동사 아니에요", id: "b3", k: "neg", c: 1 }, { l: "be동사 질문", id: "b3", k: "q", c: 1 }, { l: "have 동사", id: "h3", k: "form", c: 1 }, { l: "have 아니에요", id: "h3", k: "neg", c: 1 }, { l: "have 질문", id: "h3", k: "q", c: 1 }] },
  ];

  // 소리를 만들어야 하는 모든 문장 + 낱말 (tools/gen_audio.js 가 사용)
  function texts() {
    const set = new Set();
    for (const it of ITEMS) for (const k of ["form", "neg", "q", "yes", "no"]) {
      if (it.noq && (k === "q" || k === "yes" || k === "no")) continue;
      const t = en(it, k); set.add(t); tokens(t).forEach((w) => set.add(w));
    }
    return [...set];
  }
  return { ITEMS, byId, LESSONS, parts, en, blank, ko, wrong, wrongAns, tokens, texts, KIND };
})();
