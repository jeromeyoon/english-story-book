// JJ and Mikey · BACKROOMS (https://youtu.be/Zi7_j7uCtHE, 약 59분) — 영어 자동 자막을 시간 순으로 읽고, 영상에서 실제로 많이 나오는 상황 7개로 묶었어요.
// 자동 자막이라 오인식이 있어 문맥으로 고쳐 쓰고, 문장은 짧고 쉬운 말로 줄였어요(자막을 길게 옮기지 않음).
// 형식: 상황 카드 1장 = DAYS 한 칸(day = 카드 번호).
//   씬 = 같은 상황에서 이어지는 약 4문장 + 그림 1장(img/story/<씬 id>.jpg). 한 상황 카드(day)에 씬 1~2개.
//   문장 = [id, en, ko, emoji, time, focus]: id 는 학습 기록 키(고정, 바꾸지 마세요) · time 은 영상에서 대략 나오는 시간(예: "12:30") · focus 는 핵심 패턴
//   씬 그림이 없으면 이모지 카드로 보여요
// 소리: node tools/gen_audio.js jjmikey/episodes/backrooms / 그림 지시서: node tools/gen_manifest.js jjmikey/episodes/backrooms
const READY = new Set(["sc01", "sc02", "sc03", "sc04", "sc05", "sc06", "sc07", "sc08", "sc09", "sc10", "sc11", "sc12", "sc13", "sc14"]);   // 그림 파일(img/story/<씬 id>.jpg)을 넣은 씬 id(sc01~)를 여기에 추가하면 앱이 그림을 불러와요
const setting0 = "a dim blocky maze of narrow yellowish hallways with humming ceiling lights and damp carpet-like floors; two generic blocky game adventurers (A in a teal shirt, B in an orange hoodie) and one generic green blocky mob look the same in every picture";
const EPART = "마인크래프트를 따라 한 그림체의 \"백룸\" — 노란 벽지 같은 좁은 복도, 윙윙거리는 형광등, 눅눅한 바닥, 문·사물함·포스터·화살표, 큰 창고. 몹은 **독자적인 초록 블록 몹** 1종(초록 네모 몸, 단순한 얼굴, 모든 씬에서 같은 모습 — 공식 크리퍼를 그대로 복제하지 말 것). 기존 14장이 이미 완성돼 있으니 새로 그릴 필요는 없고, 캐릭터 일관성의 기준으로 참고하세요.";
const DAYS = [
  { day: 1, unit: "상황 카드", title: "Monster!", ko: "몬스터가 나타났을 때", emoji: "👾", color: "#8bc34a", setting: setting0, scenes: [
    { id: "sc01", title: "Chased!", ko: "몬스터가 쫓아와요", brief: "Both adventurers notice the green blocky mob racing toward them down a long yellow hallway; A points back and shouts, B looks around for a place to hide behind boxes and lockers", sentences: [
      ["bk05", "Watch out!", "조심해!", "⚠️", "12:15", "Watch out!"],
      ["bk01", "It's chasing us!", "우리를 쫓아와!", "🏃", "1:51", "It's + V-ing"],
      ["bk02", "We have to run!", "도망쳐야 해!", "💨", "1:49", "have to + V"],
      ["bk03", "Where can we hide?", "우리 어디에 숨을까?", "🙈", "2:01", "Where can we ...?"],
    ] },
    { id: "sc02", title: "Stay quiet", ko: "조용히 숨어요", brief: "Both adventurers crouch still behind a pillar in a dim hallway, A with a finger over his mouth, while the green mob wanders far away in the background; at the end of the hallway a green exit sign glows", sentences: [
      ["bk04", "Don't move.", "움직이지 마.", "🤫", "10:01", "Don't + V"],
      ["bk54", "Be quiet.", "조용히 해.", "🤐", "9:45", "Be quiet"],
      ["bk06", "Did we lose it?", "따돌렸나?", "🤔", "6:37", "Did we ...?"],
      ["bk07", "Let's get out of here.", "여기서 나가자.", "🚪", "0:51", "Let's + V"],
    ] },
  ] },
  { day: 2, unit: "상황 카드", title: "Which Way?", ko: "길을 찾을 때", emoji: "🧭", color: "#42a5f5", setting: setting0, scenes: [
    { id: "sc03", title: "The crossroads", ko: "갈림길에서", brief: "Both adventurers stand at a crossroads of identical yellow hallways like a maze, scratching their heads; A picks a dark corridor and starts walking with his flashlight", sentences: [
      ["bk08", "Where is the exit?", "출구가 어디야?", "❓", "1:14", "Where is ...?"],
      ["bk09", "It's like a maze.", "미로 같아.", "🌀", "0:58", "It's like ..."],
      ["bk13", "Which way?", "어느 쪽이지?", "🔀", "28:10", "Which way?"],
      ["bk14", "Let's go this way.", "이쪽으로 가 보자.", "🚶", "35:51", "Let's + V"],
    ] },
    { id: "sc04", title: "Follow the arrows", ko: "화살표를 따라가요", brief: "Big white arrows are painted along a yellow hallway wall; B points at one, then both follow the line of arrows and spot a glowing doorway at the end", sentences: [
      ["bk10", "There's an arrow here.", "여기 화살표가 있어.", "⬆️", "1:07", "There's ..."],
      ["bk11", "Let's follow the arrows.", "화살표를 따라가자.", "👣", "3:09", "Let's + V"],
      ["bk12", "This way!", "이쪽이야!", "➡️", "3:05", "This way!"],
      ["bk15", "Maybe this is the exit.", "여기가 출구일지도 몰라.", "🌟", "50:35", "Maybe ..."],
    ] },
  ] },
  { day: 3, unit: "상황 카드", title: "Find It!", ko: "물건을 찾을 때", emoji: "🔑", color: "#ffb74d", setting: setting0, scenes: [
    { id: "sc05", title: "Looking for keys", ko: "열쇠를 찾아요", brief: "Both adventurers stand before a poster showing three keys, then open metal lockers one by one; B finally holds up a shiny golden key and A holds up one finger to show one more is needed", sentences: [
      ["bk16", "We need to find the keys.", "열쇠를 찾아야 해.", "🗝️", "11:17", "need to + V"],
      ["bk17", "Is it in here?", "이 안에 있나?", "🔍", "33:28", "Is it ...?"],
      ["bk19", "I found one!", "하나 찾았어!", "🙌", "14:59", "I found ..."],
      ["bk22", "One more to go.", "하나만 더 하면 돼.", "☝️", "12:28", "One more ..."],
    ] },
    { id: "sc06", title: "Found the tools", ko: "도구를 찾았어요", brief: "In a big warehouse A points at something far away, then both point at a small screwdriver on a shelf and high-five; B packs it into a backpack", sentences: [
      ["bk18", "There's something over there.", "저기 뭔가 있어.", "👀", "4:11", "There's ..."],
      ["bk20", "There it is!", "저기 있다!", "🎯", "51:30", "There it is!"],
      ["bk21", "We found it!", "우리가 찾았어!", "🎉", "51:35", "We found ..."],
      ["bk23", "Let's take it with us.", "가져가자.", "🎒", "36:25", "Let's + V"],
    ] },
  ] },
  { day: 4, unit: "상황 카드", title: "Doors and Gates", ko: "문과 길을 지날 때", emoji: "🚪", color: "#ab47bc", setting: setting0, scenes: [
    { id: "sc07", title: "The locked gate", ko: "잠긴 문", brief: "A big iron gate with a padlock blocks the hallway; A tugs at it, B presses a big red button on the wall, and the gate swings open with bright light behind it", sentences: [
      ["bk24", "The door is locked.", "문이 잠겨 있어.", "🔒", "30:00", "The door is ..."],
      ["bk25", "Let's open the gate.", "문을 열어 보자.", "🔓", "13:24", "Let's + V"],
      ["bk27", "Let's push the button.", "버튼을 누르자.", "🔘", "13:57", "Let's + V"],
      ["bk26", "The door is open!", "문이 열렸어!", "✅", "45:15", "The door is open"],
    ] },
    { id: "sc08", title: "Climb and jump", ko: "오르고 뛰어요", brief: "In a dark warehouse, A climbs a tall ladder, both crouch through a narrow vent, then A jumps over a wide gap while B walks carefully along a thin platform", sentences: [
      ["bk28", "Let's climb up.", "올라가 보자.", "🪜", "28:25", "Let's + V"],
      ["bk30", "Crouch down.", "몸을 낮춰.", "🧎", "3:24", "Crouch down"],
      ["bk29", "Jump!", "점프해!", "🦘", "9:05", "Jump!"],
      ["bk31", "Don't fall!", "떨어지지 마!", "😬", "34:56", "Don't + V"],
    ] },
  ] },
  { day: 5, unit: "상황 카드", title: "Hints", ko: "힌트를 읽을 때", emoji: "📜", color: "#26a69a", setting: setting0, scenes: [
    { id: "sc09", title: "The poster", ko: "포스터", brief: "B leans toward a poster on a yellow wall with a ladder drawing, head tilted; A points at the poster and a light bulb floats above their heads", sentences: [
      ["bk32", "What's this?", "이게 뭐지?", "🧐", "0:33", "What's ...?"],
      ["bk33", "Look, there's a poster.", "봐, 포스터가 있어.", "🖼️", "3:54", "There's ..."],
      ["bk34", "Let's check out the poster.", "포스터를 살펴보자.", "🔎", "7:58", "check out"],
      ["bk35", "Maybe it's a hint.", "힌트일지도 몰라.", "💡", "0:37", "Maybe ..."],
    ] },
    { id: "sc10", title: "The puzzle", ko: "퍼즐 풀기", brief: "Both adventurers look around a library-like room, stare at a note with colors and numbers, then B snaps his fingers and both press a keypad", sentences: [
      ["bk36", "What does it mean?", "무슨 뜻일까?", "❓", "9:37", "What does ... mean?"],
      ["bk55", "Let's look around.", "주변을 둘러보자.", "👀", "7:56", "Let's + V"],
      ["bk37", "I get it!", "알겠다!", "😲", "21:05", "I get it!"],
      ["bk38", "Let's try.", "해 보자.", "💪", "33:38", "Let's + V"],
    ] },
  ] },
  { day: 6, unit: "상황 카드", title: "Teamwork", ko: "함께하고 칭찬할 때", emoji: "🤝", color: "#ef5350", setting: setting0, scenes: [
    { id: "sc11", title: "Together", ko: "함께 가요", brief: "A walks ahead with a flashlight and waves B to follow; B follows close behind, A gently holds B's shoulder at a dark edge, then both keep walking together", sentences: [
      ["bk39", "Follow me!", "나를 따라와!", "👋", "52:55", "Follow me!"],
      ["bk40", "I'll follow you.", "내가 따라갈게.", "🚶", "5:05", "I'll + V"],
      ["bk43", "Be careful.", "조심해.", "🛑", "35:20", "Be careful"],
      ["bk44", "Let's keep going.", "계속 가자.", "⏩", "10:39", "Let's + V"],
    ] },
    { id: "sc12", title: "Cheer!", ko: "기뻐해요", brief: "B turns a big round valve and a light turns green; A high-fives B and cheers, both jump with joy in front of an open exit door with confetti blocks", sentences: [
      ["bk41", "Good job!", "잘했어!", "👏", "5:58", "Good job!"],
      ["bk42", "Way to go!", "대단해!", "🙌", "4:58", "Way to go!"],
      ["bk45", "We did it!", "우리가 해냈어!", "🎊", "3:43", "We did it!"],
      ["bk53", "Sweet!", "좋아!", "😎", "4:29", "Sweet!"],
    ] },
  ] },
  { day: 7, unit: "상황 카드", title: "Wow! Oh no!", ko: "놀라거나 무서울 때", emoji: "😱", color: "#7e57c2", setting: setting0, scenes: [
    { id: "sc13", title: "The dark room", ko: "어두운 방", brief: "A and B stand in a nearly black room with only a small circle of flashlight light, B stretches his arms to feel the way, then they switch their flashlights on and huddle together", sentences: [
      ["bk50", "It's so dark.", "너무 어두워.", "🌑", "37:33", "It's so + adj"],
      ["bk51", "I can't see anything.", "아무것도 안 보여.", "🙈", "4:07", "I can't + V"],
      ["bk56", "Let's turn on our flashlights.", "손전등을 켜자.", "🔦", "27:25", "Let's + V"],
      ["bk49", "That was scary.", "무서웠어.", "😨", "2:20", "That was + adj"],
    ] },
    { id: "sc14", title: "A big surprise", ko: "깜짝 놀랐어요", brief: "The green blocky mob pops up again in the hallway; both adventurers hold their cheeks in surprise, then slip away and lean on a wall wiping their foreheads", sentences: [
      ["bk46", "Oh no!", "이런!", "😰", "0:49", "Oh no!"],
      ["bk47", "No way!", "말도 안 돼!", "😲", "2:08", "No way!"],
      ["bk52", "Seriously?", "진짜?", "😳", "6:25", "Seriously?"],
      ["bk48", "That was close!", "아슬아슬했어!", "😮‍💨", "48:20", "That was ..."],
    ] },
  ] },
];
// 씬(장면 1개 = 그림 1장 = 이어지는 4문장) → 앱이 쓰는 문장 목록(sentences)으로 펼침. 한 상황 카드 = 씬 1~2개.
DAYS.forEach((D) => { D.sentences = D.scenes.flatMap((sc) => sc.sentences.map(([id, en, ko, emoji, time, focus]) =>
  ({ id, en, ko, emoji, time, focus, situation: D.day, sceneId: sc.id, img: sc.id, brief: sc.brief, scene: READY.has(sc.id) ? sc.brief : "" }))); });
