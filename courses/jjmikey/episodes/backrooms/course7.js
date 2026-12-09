// JJ and Mikey · BACKROOMS 1주일 코스 데이터 (설계: docs/jjmikey-course7.md v2.1)
// 문장은 모두 영상 자막(en-orig)에서 찾은 실제 문장이에요. 예외 = 말하기 변형(ladder 칸 v:1)과 다시 말하기 요약문(sum)뿐.
// time(m:ss)은 자막에서 그 줄이 시작하는 시간으로 데이터에만 남기고 화면에는 보이지 않아요.
// 소리: node tools/gen_audio_week.js  (줄은 말하는 사람 목소리 jj_/mikey_, 나머지는 기본 목소리)
(function (G) {
  // 줄: [화자 J|M, 영어, 한국어, 아이콘, 자막 시간(데이터 전용), H2 소리로 들려줄 앞 단어 수(null=2단어 이하라 건너뜀)]
  var S = [
    { n: 1, title: "A new place", ko: "던전에 도착했어요. 괴물 포스터를 보고 길을 찾기 시작해요.", art: "sc09", emoji: "🏰",
      sum: "We are in a dungeon.", sumKo: "우리는 던전에 있어.", parent: "던전에 도착해서 괴물 포스터를 봤어요. monster는 '몬스터', huge는 '휴즈'(h를 숨소리로 — 휴지 아님), Should we…?는 끝을 올려 물어요.",
      lines: [
        ["J", "What's this?", "이게 뭐야?", "❓📜", "0:33", null],
        ["M", "A monster?", "괴물이야?", "👹", "0:44", null],
        ["M", "Let's get out of here.", "여기서 나가자!", "🏃💨", "0:51", 2],
        ["J", "Let's start searching.", "찾아보자.", "🔍", "0:53", 2],
        ["J", "This place looks huge.", "이곳 엄청 커 보여.", "🏰↔️", "0:56", 2],
        ["M", "Should we go that way?", "저쪽으로 갈까?", "➡️❓", "1:09", 2]] },
    { n: 2, title: "Chased!", ko: "괴물이 쫓아와요! 둘이 달려요.", art: "sc01", emoji: "👹",
      sum: "A monster chases us.", sumKo: "괴물이 우리를 쫓아와.", parent: "괴물이 쫓아와요! Hurry는 '허리'(아이가 '헐리'로 해도 괜찮아요), chasing은 '체이싱'.",
      lines: [
        ["M", "There's something there.", "저기 뭔가 있어.", "👀❗", "1:45", 2],
        ["J", "That's the monster.", "저게 괴물이야.", "👹👉", "1:47", 2],
        ["M", "Oh, no.", "오, 안 돼.", "😱", "1:48", null],
        ["J", "It's chasing us.", "우리를 쫓아와.", "👹🏃", "1:51", 2],
        ["J", "Hurry.", "서둘러.", "⏩", "1:53", null],
        ["M", "Where do we go?", "어디로 가?", "❓🧭", "1:56", 2]] },
    { n: 3, title: "Be quiet!", ko: "마이키가 괴물에게 잡혀요(I died). JJ가 쪼그려 걷는 법을 보여 줘요.", art: "sc02", emoji: "🤫",
      sum: "We have to be quiet.", sumKo: "우리는 조용히 해야 해.", parent: "마이키가 게임에서 잡혀요(I died = 졌어). JJ가 쪼그려서 살금살금 걷는 걸 보여 줘요. 같이 쪼그려 걸어 보세요(소리 안 나게 = quiet). don't는 '돈트'(t는 약하게).",
      lines: [
        ["J", "Oh no, Mikey, don't move.", "오 안 돼, 마이키, 움직이지 마.", "✋🛑", "10:06", 3],
        ["M", "What do you mean?", "무슨 말이야?", "🤔", "10:08", 3],
        ["J", "No, Mikey, stop.", "안 돼, 마이키, 멈춰.", "🙅", "10:10", 2],
        ["M", "I died.", "나 죽었어.", "💀", "10:20", null],
        ["J", "Let's keep crouching.", "계속 쪼그려 걷자.", "🧎🤫", "10:31", 2],
        ["M", "Woah, it really works.", "우와, 진짜 되네.", "😮✨", "10:36", 2]] },
    { n: 4, title: "Find the keys", ko: "사물함에서 열쇠를 찾아요. 두 번째, 마지막까지!", art: "sc05", emoji: "🔑",
      sum: "We find three keys.", sumKo: "우리는 열쇠 세 개를 찾아.", parent: "열쇠를 찾아요. 손가락으로 1·2·마지막을 같이 세 주세요. second는 '세컨드'(d는 약하게), Oh, sweet는 '오 좋다!'(달콤 아님).",
      lines: [
        ["J", "Okay, it's safe.", "좋아, 안전해.", "✅🗄️", "11:56", 2],
        ["M", "Oh, sweet. That's great.", "오 좋아. 멋지다.", "🥇🔑", "12:02", 2],
        ["J", "Let's try the next one.", "다음 거 해 보자.", "🗄️➡️", "12:22", 2],
        ["M", "We got the second key.", "두 번째 열쇠를 얻었어.", "2️⃣🔑", "12:28", 2],
        ["J", "Now let's open these.", "이제 이것들을 열어 보자.", "🗄️🔓", "12:49", 2],
        ["M", "That's the final key.", "저게 마지막 열쇠야.", "🏁🔑", "12:53", 3]] },
    { n: 5, title: "The locked door", ko: "문이 있는데 잠겼어요. 다른 열쇠로 \"제발 열려라!\" 열렸어요!", art: "sc07", emoji: "🚪",
      sum: "We open the door.", sumKo: "우리는 문을 열어.", parent: "문이 있는데 잠겼어요(locked는 '락트' — rock 아님). 다른 열쇠(another one)로 다시 해요. Please work는 '제발 열려라' 기도예요. open은 손으로 문을 여는 동작을 같이.",
      lines: [
        ["J", "Oh, there's a door here.", "오, 여기 문이 있어.", "🚪", "30:04", 2],
        ["M", "But it's locked.", "그런데 잠겼어.", "🔒", "30:04", 2],
        ["J", "There it is!", "저기 있다!", "🔑✨", "30:24", 2],
        ["M", "I found another one.", "다른 걸 찾았어.", "🔑➕", "31:26", 2],
        ["J", "Please work.", "제발 열려라.", "🙏🔑", "31:36", null],
        ["M", "Oh, we got it.", "오, 해냈다.", "🎉🚪", "31:41", 3]] },
    { n: 6, title: "Trap and escape", ko: "덫을 놓고 괴물을 유인해요. 이제 탈출할 수 있어요!", art: "s6-trap", emoji: "🪤", pending: true,
      sum: "We make a trap and we escape.", sumKo: "우리는 덫을 만들고 탈출해.", parent: "덫(trap은 '트랩', r 소리)을 놓고 괴물을 유인해요. escape는 '이스케이프'(첫 소리는 '이').",
      lines: [
        ["J", "Let's set up a trap.", "덫을 놓자.", "🪤", "58:17", 2],
        ["M", "Got it.", "알겠어.", "👌", "58:23", null],
        ["J", "The trap is set.", "덫이 설치됐어.", "🪤✅", "58:25", 2],
        ["M", "It's coming.", "온다.", "🟩👹➡️", "58:36", null],
        ["J", "Wow.", "우와.", "🤩", "59:04", null],
        ["M", "Awesome. Now we can escape.", "멋지다. 이제 탈출할 수 있어.", "🚪🌟", "59:09", 2]] },
  ];
  S.forEach(function (sc) {
    sc.id = "S" + sc.n;
    sc.lines = sc.lines.map(function (l, i) { return { id: "S" + sc.n + "-" + (i + 1), s: sc.n, i: i, who: l[0], en: l[1], ko: l[2], ic: l[3], time: l[4], h2: l[5], words: l[1].split(/\s+/).length }; });
  });

  // 사다리: 칸 [영어, 변형 여부(1=말하기 변형)]. ④는 보너스.
  var LAD = {
    "1-a": ["나가자", ["Let's go."], ["Let's get out.", 1], ["Let's get out of here."], ["A monster? Let's get out of here."]],
    "1-b": ["여기 커", ["Huge!", 1], ["This place is so huge."], ["This place looks huge."], ["Let's start searching. This place looks huge."]],
    "2-a": ["달려", ["Run!"], ["We got to run."], ["We got to run. Hurry."], ["We got to run. It's chasing us. Hurry."]],
    "2-b": ["쫓아와", ["Hurry."], ["It's chasing us."], ["That's the monster. It's chasing us."], ["That's the monster. Oh, no. It's chasing us."]],
    "2-c": ["어디로?", ["Where?"], ["Where do we go?"], ["Oh, no. Where do we go?"], ["It's chasing us. Where do we go?"]],
    "3-a": ["움직이지 마", ["Stop."], ["Don't move."], ["Mikey, don't move."], ["Don't move. Let's keep crouching."]],
    "3-b": ["잡혔어", ["I died."], ["It got me."], ["The monster got Mikey."], ["The monster got Mikey. I died."]],
    "4-a": ["열쇠", ["A key.", 1], ["We got the key."], ["We got the second key."], ["We got the second key. Now let's open these."]],
    "4-b": ["다음 거", ["Next one.", 1], ["Try the next one."], ["Let's try the next one."], ["It's not here. Let's try the next one."]],
    "5-a": ["문이 있어", ["A door.", 1], ["There's a door."], ["There's a door here."], ["Oh, there's a door here, but it's locked."]],
    "5-b": ["열어 보자", ["Try.", 1], ["Let's try."], ["Let's try. Please work."], ["Let's try. Please work. Oh, we got it."]],
    "6-a": ["덫 놓자", ["Set it up."], ["Let's set it up here."], ["Let's set up a trap."], ["Let's set up a trap and find out."]],
    "6-b": ["탈출", ["We did it."], ["Now we can escape."], ["Awesome. Now we can escape."], ["Wow. Awesome. Now we can escape."]],
  };
  var LADDERS = {};
  Object.keys(LAD).forEach(function (k) {
    var r = LAD[k];
    LADDERS[k] = { id: k, ko: r[0], cells: r.slice(1).map(function (c) { return { en: c[0], v: c[1] ? 1 : 0 }; }) };
  });

  // 고르는 순간: after = 줄 번호(그 줄 다음에 나옴, 6=장면 끝)
  var CH = [
    { id: "D1", s: 1, after: 6, q: "Which way?", qKo: "어느 쪽?", a: ["This way.", "Okay, let's go.", "이쪽.", "좋아, 가자."], b: ["Over here.", "Sounds good.", "여기야.", "좋아."], ea: "➡️", eb: "👇" },
    { id: "D2", s: 2, after: 6, q: "Behind you.", qKo: "네 뒤야.", a: ["Run!", "Come on.", "달려!", "어서."], b: ["Hide!", "I can barely see.", "숨어!", "거의 안 보여."], ea: "🏃", eb: "🙈" },
    { id: "D3", s: 3, after: 6, q: "It's getting closer.", qKo: "점점 가까워져.", a: ["Hang on.", "We're safe.", "기다려.", "우리 안전해."], b: ["Watch out.", "That was close.", "조심해.", "아슬아슬했어."], ea: "✋", eb: "⚠️" },
    { id: "D4", s: 4, after: 6, q: "There are more lockers here.", qKo: "여기 사물함이 더 있어.", a: ["Look.", "Oh, here it is.", "봐.", "오, 여기 있네."], b: ["Careful.", "I'm scared.", "조심.", "무서워."], ea: "👀", eb: "🤫" },
    { id: "D5", s: 5, after: 6, q: "Maybe this is the exit.", qKo: "어쩌면 여기가 출구야.", a: ["Let's go.", "Yay.", "가자.", "야호."], b: ["Oh, wait.", "Huh?", "아, 잠깐.", "응?"], ea: "🏃", eb: "✋" },
    { id: "D6", s: 6, after: 4, q: "What do we do?", qKo: "어떡하지?", a: ["Over here!", "Okay.", "여기야!", "좋아."], b: ["This way!", "All right.", "이쪽이야!", "좋아."], ea: "👇", eb: "➡️" },
  ];

  // 하루 구성: 새 사다리 / 복습 사다리 / 고정 복습 4줄(JJ 2 + Mikey 2) / W 대표 줄
  var PLAN = {
    1: { newLad: "1-a", revLad: null, rJ: [], rM: [] },
    2: { newLad: "2-a", revLad: "1-b", rJ: ["S1-1", "S1-4"], rM: ["S1-3", "S1-6"] },
    3: { newLad: "3-a", revLad: "2-b", rJ: ["S2-5", "S1-4"], rM: ["S2-1", "S2-6"] },
    4: { newLad: "4-a", revLad: "3-b", rJ: ["S3-1", "S3-5"], rM: ["S3-2", "S3-6"] },
    5: { newLad: "5-a", revLad: "4-b", rJ: ["S4-1", "S4-5"], rM: ["S4-2", "S4-4"] },
    6: { newLad: "6-a", revLad: "5-b", rJ: ["S5-1", "S5-3"], rM: ["S5-2", "S5-4"] },
    7: { newLad: "6-b", revLad: "2-c", rJ: ["S6-1", "S6-3"], rM: ["S6-4", "S6-2"] },
  };
  // 하루 남은 예상 분(N3~E) — 17분 규칙 점검에 써요(§E-1)
  var REMAIN = { 1: 7.5, 2: 8.5, 3: 8.5, 4: 8.5, 5: 8.5, 6: 8.5, 7: 14.5 };
  // Day 5·6: 감탄 줄은 듣고 따라만 하는 줄(말하기 연습 5줄)
  var LISTEN_ONLY = { "S5-5": 1, "S6-5": 1 };
  // 단어 카드 (자막 출처는 데이터에만)
  var CARDS = {
    dungeon: { en: "dungeon", ko: "던전(미로 같은 지하 감옥)", emoji: "🏰", art: "sc03", note: "자막 0:08 \"escape a dungeon\"" },
    monster: { en: "monster", ko: "괴물", emoji: "👹", art: "sc01" },
    quiet: { en: "quiet", ko: "조용한", emoji: "🤫", art: "sc02", note: "자막 9:53 \"be as quiet as possible\"" },
    open: { en: "open", ko: "열다", emoji: "🚪", art: "sc07", note: "자막 30:35 \"Open up.\"" },
  };
  var CARD_DAYS = { 1: ["dungeon", "monster"], 3: ["quiet"], 5: ["open"], 6: ["open"] };
  // 일별 부모 한 가지 / 목표(아이에게)
  var DAYS = {
    1: { goal: "이야기 그림 6장을 보고, 던전에 도착한 장면을 말해요", parent: "그림 6장을 같이 보면서 한국어로 이야기해 주세요. dungeon 카드는 \"던전!\"이라고 한국어로 같이 말해도 돼요." },
    2: { goal: "괴물이 쫓아와요! 소리 지르기", parent: "아이가 Hurry.를 신나게 외치면 크게 칭찬해 주세요. 어제 줄이 가물가물해도 \"괜찮아, 다시 들어 보자\"로 넘어가요." },
    3: { goal: "움직이지 마! 쪼그려 걷기", parent: "I died가 무섭다면 \"게임에서 잡혔어\"라고 설명하고, 같이 쪼그려 걸어 보세요(quiet 카드, 손가락 쉿)." },
    4: { goal: "열쇠를 찾아요", parent: "second/final을 손가락(2·마지막)으로 같이 세 보세요." },
    5: { goal: "잠긴 문을 열어요", parent: "아이가 locked를 rock으로 말하면 한 번만 알려 주고 넘어가요. But it's locked.가 어려우면 Oh, there's a door here.만 해도 성공이에요." },
    6: { goal: "덫을 놓고 탈출!", parent: "덫 놓는 장면을 같이 몸으로 해 보세요(\"여기 놓자\"). Let's set up a trap.이 어려우면 사다리 ②에서 멈춰도 성공이에요." },
    7: { goal: "처음부터 끝까지, 두 역할 다!", parent: "시험이 아니라 \"이야기 들려주기\"로 하고, 틀려도 별 1개 이상을 꼭 주세요." },
  };
  G.BK7 = { scenes: S, ladders: LADDERS, choices: CH, plan: PLAN, remain: REMAIN, listenOnly: LISTEN_ONLY, cards: CARDS, cardDays: CARD_DAYS, days: DAYS, artDir: "img/story/" };
})(typeof window !== "undefined" ? window : globalThis);
