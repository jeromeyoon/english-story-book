// JJ and Mikey · BACKROOMS (https://youtu.be/Zi7_j7uCtHE, 약 59분) — 영어 자동 자막(en-orig)에서 찾은 실제 문장을 레벨별로 모았어요(새로 만든 문장 없음).
// 구조: 레벨 4단계(Lv1 3~6단어 / Lv2 7~9 / Lv3 10~14 / Lv4 15+) → 상황 카드(DAYS 한 칸, 씬 1~2개) → 씬(이어지는 문장 + 그림 1장).
//   문장 = [id, en, ko, emoji, time, focus]: id 는 학습 기록 키(고정) · time 은 영상에서 나오는 시간(m:ss) · focus 는 핵심 패턴. 문장 원문은 docs/jjmikey-leveled-sentences.md 와 같아요(대소문자·문장부호만 정리).
//   카드 key("L1-1" …)는 별 기록 키예요. 씬에 img 가 있으면 그 씬은 다른 씬의 그림 파일(img/story/<img>.jpg)을 다시 써요.
// 소리: node tools/gen_audio.js jjmikey/episodes/backrooms / 그림 지시서: node tools/gen_manifest.js jjmikey/episodes/backrooms
const READY = new Set(["sc01","sc02","sc03","sc04","sc05","sc06","sc07","sc08","sc09","sc10","sc11","sc12","sc13","sc14","l2d","l3d","l4a","l4d"]);   // 그림 파일(img/story/<그림 id>.jpg)이 있는 그림 id — 새 그림을 넣으면 여기에 추가하세요
const setting0 = "a dim blocky maze of narrow yellowish hallways with humming ceiling lights and damp carpet-like floors; two generic blocky game adventurers (A in a teal shirt, B in an orange hoodie) and one generic green blocky mob look the same in every picture";
const EPART = "마인크래프트를 따라 한 그림체의 \"백룸\" — 노란 벽지 같은 좁은 복도, 윙윙거리는 형광등, 눅눅한 바닥, 문·사물함·포스터·화살표, 큰 창고. 몹은 **독자적인 초록 블록 몹** 1종(초록 네모 몸, 단순한 얼굴, 모든 씬에서 같은 모습 — 공식 크리퍼를 그대로 복제하지 말 것). 기존 14장이 이미 완성돼 있으니 새로 그릴 필요는 없고, 캐릭터 일관성의 기준으로 참고하세요.";
const G = typeof window !== "undefined" ? window : globalThis;
G.ID_ALIAS = {"bk50":"bk70"};   // 예전 문장 id → 같은 뜻의 새 문장 id (학습 기록을 이어 받아요)
G.LEVELS = [{"lv":1,"name":"쉬운 문장","range":"3~6단어"},{"lv":2,"name":"묘사 문장","range":"7~9단어"},{"lv":3,"name":"긴 문장","range":"10~14단어"},{"lv":4,"name":"도전 문장","range":"15단어 이상"}];
const DAYS = [
  { day: 1, level: 1, key: "L1-1", unit: "상황 카드", title: "Monster!", ko: "몬스터가 나타났을 때", emoji: "👾", color: "#8bc34a", setting: setting0, scenes: [
    { id: "l1a", img: "sc01", title: "Chased!", ko: "몬스터가 쫓아와요", brief: "Both adventurers notice the green blocky mob racing toward them down a long yellow hallway; A points back and shouts, B looks around for a place to hide behind boxes and lockers", sentences: [
      ["bk57","The monster is outlined in red.","괴물이 빨간색으로 테두리가 표시돼 있어.","🏃","58:30","outlined in red = 빨간 윤곽선"],
      ["bk58","It knows we're here.","그게 우리가 여기 있는 걸 알아.","🏃","53:10","know + 절(we're here)"],
      ["bk59","No, no, run for it.","아니, 아니, 도망쳐!","🏃","6:18","run for it = 필사적으로 도망치다"],
      ["bk07","Let's get out of here.","여기서 나가자!","🏃","53:48","get out of here = 여기서 나가다"],
    ] },
  ] },
  { day: 2, level: 1, key: "L1-2", unit: "상황 카드", title: "Which Way?", ko: "길을 찾을 때", emoji: "🧭", color: "#42a5f5", setting: setting0, scenes: [
    { id: "l1b", img: "sc03", title: "The crossroads", ko: "갈림길에서", brief: "Both adventurers stand at a crossroads of identical yellow hallways like a maze, scratching their heads; A picks a dark corridor and starts walking with his flashlight", sentences: [
      ["bk60","Is that the exit?","저게 출구야?","🧭","3:41","'Is that ~?'로 가리키며 묻기"],
      ["bk61","Let's check this way.","이쪽으로 가 보자.","🧭","5:04","Let's + 동사 (제안)"],
      ["bk62","Wow, this staircase is never ending.","와, 이 계단은 끝이 없어.","🧭","16:13","never ending = 끝이 없는"],
      ["bk63","Let's go further in.","더 안으로 들어가 보자.","🧭","32:18","further = 더 멀리"],
    ] },
  ] },
  { day: 3, level: 1, key: "L1-3", unit: "상황 카드", title: "Find It!", ko: "물건을 찾을 때", emoji: "🔑", color: "#ffb74d", setting: setting0, scenes: [
    { id: "l1c", img: "sc05", title: "Looking for keys", ko: "열쇠를 찾아요", brief: "Both adventurers stand before a poster showing three keys, then open metal lockers one by one; B finally holds up a shiny golden key and A holds up one finger to show one more is needed", sentences: [
      ["bk64","Oh, we found the first key.","아, 첫 번째 열쇠를 찾았어.","🔑","12:00","found + 서수(first)"],
      ["bk65","There are more lockers over here.","여기 사물함이 더 있어.","🔑","12:07","There are + 복수명사"],
      ["bk66","And here's another button.","여기 버튼이 또 있어.","🔑","14:39","here's another ~ (발견)"],
      ["bk67","We found the pliers.","펜치를 찾았어.","🔑","51:02","과거형 found"],
    ] },
  ] },
  { day: 4, level: 1, key: "L1-4", unit: "상황 카드", title: "Wow! Oh no!", ko: "놀라거나 무서울 때", emoji: "😱", color: "#7e57c2", setting: setting0, scenes: [
    { id: "l1d", img: "sc13", title: "The dark room", ko: "어두운 방", brief: "A and B stand in a nearly black room with only a small circle of flashlight light, B stretches his arms to feel the way, then they switch their flashlights on and huddle together", sentences: [
      ["bk68","This place looks huge.","이곳은 엄청 커 보여.","🔦","0:56","look + 형용사"],
      ["bk69","I can barely see.","거의 안 보여.","🔦","2:03","barely = 거의 ~않다"],
      ["bk70","Ugh, it's so dark.","으, 너무 어두워.","🔦","37:39","so + 형용사"],
      ["bk71","That was so loud.","너무 시끄러웠어.","🔦","13:34","so + 형용사"],
    ] },
  ] },
  { day: 5, level: 2, key: "L2-1", unit: "상황 카드", title: "Monster!", ko: "몬스터가 나타났을 때", emoji: "👾", color: "#8bc34a", setting: setting0, scenes: [
    { id: "l2a", img: "sc02", title: "Stay quiet", ko: "조용히 숨어요", brief: "Both adventurers crouch still behind a pillar in a dim hallway, A with a finger over his mouth, while the green mob wanders far away in the background; at the end of the hallway a green exit sign glows", sentences: [
      ["bk72","Skin walkers are monsters that transform to trick you.","스킨워커는 너를 속이려고 변신하는 괴물이야.","🤫","18:04","monsters that ~ (that 수식), to trick (목적)"],
      ["bk73","Yeah, let's make sure it doesn't see us.","응, 그게 우릴 못 보게 확실히 하자.","🤫","5:42","make sure + 절"],
      ["bk74","Don't let the monster hear you though.","그래도 괴물이 네 소리를 못 듣게 해.","🤫","11:41","Don't let + 목적어 + 동사원형"],
      ["bk75","It came as soon as it heard you.","그게 네 소리를 듣자마자 왔어.","🤫","15:49","as soon as ~ = ~하자마자"],
    ] },
  ] },
  { day: 6, level: 2, key: "L2-2", unit: "상황 카드", title: "Which Way?", ko: "길을 찾을 때", emoji: "🧭", color: "#42a5f5", setting: setting0, scenes: [
    { id: "l2b", img: "sc04", title: "Follow the arrows", ko: "화살표를 따라가요", brief: "Big white arrows are painted along a yellow hallway wall; B points at one, then both follow the line of arrows and spot a glowing doorway at the end", sentences: [
      ["bk76","There's a drawing of a ladder here.","여기 사다리 그림이 있어.","➡️","0:35","There's a ~ of ~ (그림 묘사)"],
      ["bk77","Maybe it's a hint on how to escape.","어쩌면 탈출하는 방법에 대한 힌트일지도 몰라.","➡️","0:37","a hint on how to ~ (방법)"],
      ["bk78","There are even arrows drawn on the walls.","벽에 화살표까지 그려져 있어.","➡️","1:00","과거분사 후치수식 (arrows drawn on ~)"],
      ["bk79","The exit must be in this direction.","출구는 이쪽 방향이 틀림없어.","➡️","55:18","in this direction = 이 방향에"],
    ] },
  ] },
  { day: 7, level: 2, key: "L2-3", unit: "상황 카드", title: "Doors and Gates", ko: "문과 길을 지날 때", emoji: "🚪", color: "#ab47bc", setting: setting0, scenes: [
    { id: "l2c", img: "sc07", title: "The locked gate", ko: "잠긴 문", brief: "A big iron gate with a padlock blocks the hallway; A tugs at it, B presses a big red button on the wall, and the gate swings open with bright light behind it", sentences: [
      ["bk80","Oh, there's a door here, but it's locked.","아, 여기 문이 있는데 잠겨 있어.","🔒","30:04","but으로 대조"],
      ["bk81","Let's head back to the locked gate.","잠긴 문으로 돌아가 보자.","🔒","12:59","locked gate (과거분사 형용사)"],
      ["bk82","It opened up a brand new path.","완전히 새로운 길이 열렸어.","🔒","36:55","brand new = 완전 새로운"],
      ["bk83","This purple portal must be the exit.","이 보라색 포털이 출구임이 틀림없어.","🔒","18:50","must be = 틀림없이 ~이다 (추측)"],
    ] },
  ] },
  { day: 8, level: 2, key: "L2-4", unit: "상황 카드", title: "Find It!", ko: "물건을 찾을 때", emoji: "🔑", color: "#ffb74d", setting: setting0, scenes: [
    { id: "l2d", title: "Search the room", ko: "방을 뒤져 봐요", brief: "In a big dim blocky parking-lot room with yellow walls and humming ceiling lights, B points at a small red cube far away on the floor, A holds up a glowing orange gem in one hand and a flashlight in the other, and in the corner a cute plain blocky doll sits on a chair; floor lines of a parking lot are visible", sentences: [
      ["bk84","Let's start by investigating the parking lot.","주차장부터 조사해 보자.","🔍","29:36","start by + ~ing"],
      ["bk85","Oh, JJ, there's something red over there.","아, JJ, 저기 빨간 게 있어.","🔍","4:11","something + 형용사"],
      ["bk86","It looks like it's an orange gem.","주황색 보석인 것 같아.","🔍","22:02","It looks like ~ (추측)"],
      ["bk87","There's a doll sitting on this chair.","이 의자 위에 인형이 앉아 있어.","🔍","47:37","doll sitting on ~ (현재분사 후치수식)"],
    ] },
  ] },
  { day: 9, level: 3, key: "L3-1", unit: "상황 카드", title: "Monster!", ko: "몬스터가 나타났을 때", emoji: "👾", color: "#8bc34a", setting: setting0, scenes: [
    { id: "l3a", img: "sc14", title: "A big surprise", ko: "깜짝 놀랐어요", brief: "The green blocky mob pops up again in the hallway; both adventurers hold their cheeks in surprise, then slip away and lean on a wall wiping their foreheads", sentences: [
      ["bk88","And look, there's also a monster here on the left.","그리고 봐, 여기 왼쪽에도 괴물이 있어.","😲","0:40","there's also ~ + 위치(on the left)"],
      ["bk89","It looks like there's a monster in this one, too.","이번 단계에도 괴물이 있는 것 같아.","😲","29:28","It looks like there's ~ / too"],
      ["bk90","But if the monster does appear, we need to be careful.","하지만 괴물이 정말 나타나면 조심해야 해.","😲","50:18","if ~, we need to ... (조건)"],
      ["bk91","The monster's gaining on us, and it looks like this boat is falling apart.","괴물이 우리를 따라잡고 있고, 이 보트는 부서지고 있는 것 같아.","😲","54:34","gain on = 따라붙다 / fall apart"],
    ] },
  ] },
  { day: 10, level: 3, key: "L3-2", unit: "상황 카드", title: "Hints", ko: "힌트를 읽을 때", emoji: "📜", color: "#26a69a", setting: setting0, scenes: [
    { id: "l3b", img: "sc09", title: "The poster", ko: "포스터", brief: "B leans toward a poster on a yellow wall with a ladder drawing, head tilted; A points at the poster and a light bulb floats above their heads", sentences: [
      ["bk92","Those posters must be giving us hints on how to beat each stage.","그 포스터들이 각 단계를 깨는 힌트를 주는 게 틀림없어.","📜","8:46","must be + ~ing / hints on how to ~"],
      ["bk93","Maybe it means the monster is blind, but it has extremely good hearing.","어쩌면 괴물이 눈은 안 보이지만 청각은 굉장히 좋다는 뜻일지도 몰라.","📜","9:44","but 대조 / extremely good + 명사"],
      ["bk94","Let's keep crouching as we go so the monster doesn't notice us.","괴물이 눈치 못 채게 웅크린 채 계속 가자.","📜","10:31","keep + ~ing / so + 절(목적)"],
      ["bk95","Look, Mikey, there's a computer in here, so there might be another hint.","봐, 마이키, 여기 컴퓨터가 있으니 또 다른 힌트가 있을지도 몰라.","📜","26:26","~, so there might be ~ (추측)"],
    ] },
    { id: "l3c", img: "sc10", title: "The puzzle", ko: "퍼즐 풀기", brief: "Both adventurers look around a library-like room, stare at a note with colors and numbers, then B snaps his fingers and both press a keypad", sentences: [
      ["bk96","It appears that to escape from here, we'll need to find some keys.","여기서 탈출하려면 열쇠를 찾아야 할 것 같아.","🧩","11:20","It appears that ~ / to + 동사 (목적)"],
      ["bk97","Huh, there are various colors and numbers on the screen.","화면에 여러 가지 색깔과 숫자가 있어.","🧩","21:04","various + 복수명사 / on the screen"],
      ["bk98","Maybe we can fit this picture into one of them.","이 그림을 그것들 중 하나에 끼워 맞출 수 있을지도 몰라.","🧩","40:09","fit A into B / one of them"],
      ["bk99","In that case, let's try using the key we just got.","그렇다면 방금 얻은 열쇠를 써 보자.","🧩","37:53","the key (that) we just got (관계절 생략)"],
    ] },
  ] },
  { day: 11, level: 3, key: "L3-3", unit: "상황 카드", title: "Which Way?", ko: "길을 찾을 때", emoji: "🧭", color: "#42a5f5", setting: setting0, scenes: [
    { id: "l3d", title: "A dead end", ko: "막다른 길", brief: "A and B stand at the end of a long yellow hallway that stops at a blank wall (a dead end); faint white arrows painted on the floor point back the way they came, A shrugs with open hands, B turns around, and far behind them in the hallway a tiny green blocky mob shape is coming; the floor ahead looks very dark", sentences: [
      ["bk100","Yeah, how about we try following those arrows from earlier?","응, 아까 그 화살표들을 따라가 보면 어때?","🚧","2:52","How about we ~? (제안)"],
      ["bk101","Let's try to get as far away from it as possible.","가능한 한 멀리 떨어지자.","🚧","46:37","as far away ~ as possible"],
      ["bk102","The ground below us is way too dark to see.","우리 아래 바닥은 너무 어두워서 안 보여.","🚧","34:30","too ~ to + 동사 / way too"],
      ["bk103","I thought there'd be an exit over here, but it's just a dead end.","여기 출구가 있을 줄 알았는데 막다른 길이야.","🚧","55:48","I thought there'd be ~, but ... (예상과 다름)"],
    ] },
  ] },
  { day: 12, level: 4, key: "L4-1", unit: "상황 카드", title: "Hints", ko: "힌트를 읽을 때", emoji: "📜", color: "#26a69a", setting: setting0, scenes: [
    { id: "l4a", title: "Gems and the code", ko: "보석과 비밀번호", brief: "A big blocky dungeon room with a long row of sixteen small stone doors along the back wall (no numbers or text), a table in front where A and B sort shiny gems into a tray: three orange, two gray and one purple, and a keypad panel on the wall beside the stone doors", sentences: [
      ["bk104","Well, Mikey, it's a game where we have to escape a dungeon full of all sorts of puzzles.","마이키, 이건 온갖 종류의 퍼즐로 가득한 던전을 탈출해야 하는 게임이야.","💎","0:06","a game where ~ (관계부사) / full of ~"],
      ["bk105","There are 16 stages in total, and we have to beat them all to escape.","전부 16단계가 있고, 탈출하려면 다 깨야 해.","💎","0:11","in total / and로 두 정보 연결 / to + 동사"],
      ["bk106","We need to search this room for gems, then input the correct number of gems into the code.","이 방에서 보석을 찾고, 그다음 알맞은 개수를 암호에 입력해야 해.","💎","21:10","search A for B / the correct number of ~ / then으로 순서"],
      ["bk107","So, in total, we managed to find three orange, two gray, and one purple gem.","결국 우리는 주황 세 개, 회색 두 개, 보라 한 개의 보석을 찾아냈어.","💎","22:34","managed to + 동사 / 색깔+개수 나열"],
    ] },
  ] },
  { day: 13, level: 4, key: "L4-2", unit: "상황 카드", title: "Monster!", ko: "몬스터가 나타났을 때", emoji: "👾", color: "#8bc34a", setting: setting0, scenes: [
    { id: "l4b", img: "sc08", title: "Climb and jump", ko: "오르고 뛰어요", brief: "In a dark warehouse, A climbs a tall ladder, both crouch through a narrow vent, then A jumps over a wide gap while B walks carefully along a thin platform", sentences: [
      ["bk108","The monster won't be able to fit through that narrow path, so maybe that's how we can escape.","괴물은 저 좁은 길을 지나지 못할 테니, 어쩌면 그게 탈출 방법일지도 몰라.","🧗","2:34","won't be able to / that's how ~ (그게 ~하는 방법)"],
      ["bk109","Hmm, there's a pretty big gap if we want to try to make it across here.","여기를 건너가 보려면 꽤 큰 틈이 있네.","🧗","8:55","if we want to try to ~ (조건) / make it across"],
      ["bk110","Oh, so if we run into the monster, we just have to be as quiet as possible.","그럼 괴물과 마주치면 최대한 조용히 있으면 되는 거네.","🧗","9:49","if ~, we have to ... / as quiet as possible"],
      ["bk111","Ugh, the monster keeps chasing us from over there, so we need to solve the puzzle while running from it.","저기서 괴물이 계속 쫓아오니까 도망치면서 퍼즐을 풀어야 해.","🧗","29:54","keeps + ~ing / while + ~ing (동시 동작)"],
    ] },
  ] },
  { day: 14, level: 4, key: "L4-3", unit: "상황 카드", title: "Find It!", ko: "물건을 찾을 때", emoji: "🔑", color: "#ffb74d", setting: setting0, scenes: [
    { id: "l4c", img: "sc06", title: "Found the tools", ko: "도구를 찾았어요", brief: "In a big warehouse A points at something far away, then both point at a small screwdriver on a shelf and high-five; B packs it into a backpack", sentences: [
      ["bk112","There might be other doors and other keys around the parking lot, so let's keep looking, Mikey.","주차장 근처에 다른 문과 열쇠가 더 있을지 모르니 계속 찾아보자, 마이키.","🪛","30:54","There might be ~, so let's ..."],
      ["bk113","We found the last key on a locker, so maybe it's for unlocking a locker instead of a door.","마지막 열쇠를 사물함 위에서 찾았으니, 문 대신 사물함을 여는 열쇠일지도 몰라.","🪛","30:59","instead of ~ / for + ~ing (용도)"],
      ["bk114","Now that we have another key, we need to find out where we can use it.","열쇠가 또 생겼으니 어디에 쓸 수 있는지 알아내야 해.","🪛","37:24","Now that + 절 / where we can use it (간접의문)"],
      ["bk115","Do you think we'll actually be able to find a little screwdriver in a place this big?","이렇게 큰 곳에서 작은 드라이버를 정말 찾을 수 있을까?","🪛","51:22","Do you think + 절? / a place this big"],
    ] },
  ] },
  { day: 15, level: 4, key: "L4-4", unit: "상황 카드", title: "Doors and Gates", ko: "문과 길을 지날 때", emoji: "🚪", color: "#ab47bc", setting: setting0, scenes: [
    { id: "l4d", title: "Levers and wires", ko: "레버와 전선", brief: "A and B stand in front of a wall with three big levers in a row; an open metal box beside them shows colorful wires and B holds a pair of wire cutters over it while A points at the levers; right next to the levers a door glows with soft light, slightly open, leading somewhere new", sentences: [
      ["bk116","According to this drawing, it looks like we need to cut some wires inside these boxes.","이 그림에 따르면 이 상자 안의 전선을 잘라야 하는 것 같아.","🔧","48:43","According to ~ / It looks like + 절"],
      ["bk117","Oh, do you think that these three levers are the ones that the poster was referring to earlier?","이 레버 세 개가 아까 포스터가 가리키던 그것들일까?","🔧","50:01","the ones that ~ / was referring to"],
      ["bk118","And it looks like there's a door right next to it that leads somewhere new.","그 바로 옆에 어딘가 새로운 곳으로 이어지는 문이 있는 것 같아.","🔧","50:29","a door that leads ~ (that 관계대명사)"],
      ["bk119","We might be able to escape from this stage if we could get it open.","그걸 열 수만 있다면 이 단계를 탈출할 수 있을지도 몰라.","🔧","50:40","might be able to / if we could ~"],
    ] },
  ] },
];
// 씬(장면 1개 = 그림 1장 = 이어지는 문장들) → 앱이 쓰는 문장 목록(sentences)으로 펼침. 상황 카드 1장 = 씬 1~2개.
DAYS.forEach((D) => { D.sentences = D.scenes.flatMap((sc) => sc.sentences.map(([id, en, ko, emoji, time, focus]) =>
  ({ id, en, ko, emoji, time, focus, situation: D.day, sceneId: sc.id, img: sc.img || sc.id, brief: sc.brief, scene: READY.has(sc.img || sc.id) ? sc.brief : "" }))); });
