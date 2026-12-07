// JJ and Mikey · CURSED TUNNEL (https://youtu.be/fLhJyLTUj6Y, 약 18분) — 영어 자동 자막(en-orig)을 시간 순으로 읽고, 영상 흐름에 따라 상황 7개로 묶었어요.
// 자동 자막의 긴 말은 아이가 이해할 수 있는 쉬운 말로 줄였고, 씬마다 1~2문장은 묘사 표현(형용사+명사: scary monster, wooden boxes … / 상태: dark and creepy)이 들어가게 했어요.
// 형식: 상황 카드 1장 = DAYS 한 칸(day = 카드 번호). 씬 = 이어지는 4문장 + 그림 1장(img/story/<씬 id>.jpg).
//   문장 = [id, en, ko, emoji, time, focus]: id 는 학습 기록 키(고정, 바꾸지 마세요) · time 은 영상에서 대략 나오는 시간 · focus 는 핵심 패턴
// 소리: node tools/gen_audio.js jjmikey/episodes/tunnel / 그림 지시서: node tools/gen_manifest.js jjmikey/episodes/tunnel
const READY = new Set(["sc01", "sc02", "sc03", "sc04", "sc05", "sc06", "sc07", "sc08", "sc09", "sc10", "sc11", "sc12", "sc13", "sc14"]);   // 그림 파일(img/story/<씬 id>.jpg)을 넣은 씬 id 를 여기에 추가하면 앱이 그림을 불러와요
const setting0 = "a blocky Minecraft-style village of cube houses, farm plots and fenced crops, with a dark abandoned stone train tunnel and old rails at the edge of the village; everything built from cube blocks with pixel textures";
const EPART = "마인크래프트를 따라 한 그림체의 마을 + 버려진 기차 터널. 마을: 큐브 집, 밭, 울타리, 풍차. 터널: 어두운 돌벽·낡은 철길·거미줄·부서진 나무 기둥. 몹은 **독자적인 '기차 몬스터'** 1종 — 검은색·짙은 보라색 블록으로 만든 길쭉한 기관차 모양, 빨갛게 빛나는 네모 눈 2개와 삐죽삐죽한 네모 이빨, 연기 대신 보라색 블록 입자(애니메이션 속 특정 기차 캐릭터의 얼굴·색·번호를 그대로 따라 그리지 마세요). 역무원 '미스터 어텐던트'는 **남색 역무원 모자와 조끼를 입은 블록 아저씨**(회색 콧수염, 각진 머리, 모든 씬에서 같은 모습) 한 명이고, 마을 사람들은 색깔만 다른 단순한 블록 주민들이에요(공식 주민 모습 복제 금지). 에피소드 1과 똑같이 A(청록 셔츠·파란 바지)와 B(주황 후드티·갈색 바지) 두 블록 캐릭터가 주인공이에요.";
const DAYS = [
  { day: 1, unit: "상황 카드", title: "A Sunny Morning", ko: "아침 산책과 이상한 터널", emoji: "🌞", color: "#ffb300", setting: setting0, scenes: [
    { id: "sc01", title: "Let's go for a walk", ko: "산책하러 가요", brief: "Bright sunny morning in the blocky village; B stretches and waves, A smiles and gives a thumbs up, the two start walking along a path between cube houses and wheat fields under a big square sun", sentences: [
      ["tn01", "Good morning, JJ.", "좋은 아침, JJ.", "🌅", "0:20", "Good morning"],
      ["tn02", "Do you want to go for a walk?", "산책하러 갈래?", "🚶", "0:21", "Do you want to ...?"],
      ["tn03", "Sure thing.", "물론이지.", "👍", "0:25", "Sure thing."],
      ["tn04", "It's a sunny day.", "해가 쨍쨍한 날이야.", "☀️", "0:28", "It's a + adj + noun"],
    ] },
    { id: "sc02", title: "The creepy tunnel", ko: "으스스한 터널", brief: "Blocky villagers stand in a worried group in front of the dark mouth of an old stone tunnel with rusty rails and cobwebs; A and B arrive and look into the dark, B tilting his head in wonder", sentences: [
      ["tn05", "It's an abandoned tunnel.", "버려진 터널이야.", "🚇", "0:02", "an abandoned tunnel"],
      ["tn06", "It's dark and creepy in there.", "안은 어둡고 으스스해.", "🕸️", "0:04", "dark and creepy"],
      ["tn07", "What happened here?", "여기서 무슨 일이 있었어?", "❓", "0:47", "What happened ...?"],
      ["tn08", "There might be a monster in this tunnel.", "이 터널에 괴물이 있을지도 몰라.", "👹", "0:57", "There might be ..."],
    ] },
  ] },
  { day: 2, unit: "상황 카드", title: "Strange Sounds", ko: "이상한 소리가 들릴 때", emoji: "👂", color: "#7e57c2", setting: setting0, scenes: [
    { id: "sc03", title: "A strange sound", ko: "이상한 소리", brief: "Evening outside the cube houses near the tunnel; B tilts his head and cups a hand behind his ear while A points toward the dark tunnel mouth, a faint purple glow and little question marks floating", sentences: [
      ["tn09", "What was that noise?", "그게 무슨 소리였지?", "🔊", "2:14", "What was that ...?"],
      ["tn10", "I heard a strange sound.", "이상한 소리를 들었어.", "👂", "2:40", "a strange sound"],
      ["tn11", "It came from inside the tunnel.", "터널 안에서 났어.", "🚇", "2:22", "It came from ..."],
      ["tn12", "You're just imagining things.", "넌 그냥 상상하는 거야.", "💭", "2:44", "You're just ..."],
    ] },
    { id: "sc04", title: "Good night, good morning", ko: "잘 자, 좋은 아침", brief: "Split into two cozy moments in a blocky bedroom: A and B tucked into square beds at night with a moon in the window, and next morning B shaking A's shoulder under a rising sun while A yawns", sentences: [
      ["tn13", "Good night, JJ.", "잘 자, JJ.", "🌙", "3:01", "Good night"],
      ["tn14", "Mikey, wake up.", "Mikey, 일어나.", "⏰", "3:46", "wake up"],
      ["tn15", "I slept so well.", "아주 잘 잤어.", "😴", "3:53", "I slept so well."],
      ["tn16", "It was so noisy last night.", "어젯밤에 너무 시끄러웠어.", "📢", "3:56", "It was so + adj"],
    ] },
  ] },
  { day: 3, unit: "상황 카드", title: "Oh No!", ko: "나쁜 일이 생겼을 때", emoji: "😨", color: "#ef5350", setting: setting0, scenes: [
    { id: "sc05", title: "A scary monster", ko: "무서운 괴물", brief: "Early morning in the village square; cube houses have broken fences and scattered blocks, A and B look shocked with hands on their cheeks, and far away at the tunnel mouth a long black-and-purple block locomotive monster glares with red eyes", sentences: [
      ["tn17", "What's all this?", "이게 다 뭐야?", "😧", "4:11", "What's all this?"],
      ["tn18", "Oh no!", "이런!", "😰", "4:18", "Oh no!"],
      ["tn19", "There's a scary monster in the tunnel.", "터널에 무서운 괴물이 있어.", "👹", "4:28", "a scary monster"],
      ["tn20", "That monster is too dangerous.", "그 괴물은 너무 위험해.", "⚠️", "6:56", "too + adj"],
    ] },
    { id: "sc06", title: "No phone", ko: "전화기가 없어요", brief: "A smashed old phone booth lies in cube pieces on the village road; A and B stare at it with worried faces, then B has a lightbulb idea above his head and points toward a house with a security camera", sentences: [
      ["tn21", "We have to call the police.", "경찰을 불러야 해.", "📞", "4:47", "We have to + V"],
      ["tn22", "The phone booth is broken.", "전화 부스가 부서졌어.", "🔨", "5:02", "The ... is broken."],
      ["tn23", "We're in trouble.", "큰일 났어.", "😟", "5:13", "We're in trouble."],
      ["tn24", "Let's check the security cameras.", "보안 카메라를 확인하자.", "📹", "5:14", "Let's + V"],
    ] },
  ] },
  { day: 4, unit: "상황 카드", title: "Check the Cameras", ko: "카메라로 확인할 때", emoji: "📹", color: "#26a69a", setting: setting0, scenes: [
    { id: "sc07", title: "Nothing yet", ko: "아직 아무것도 없어요", brief: "Inside a small blocky control room, A and B lean toward a wall of square camera screens showing quiet village views; B squints and scratches his head while A points at the next screen", sentences: [
      ["tn25", "I don't see anything yet.", "아직 아무것도 안 보여.", "👀", "5:34", "I don't see ..."],
      ["tn26", "Nothing here.", "여기엔 아무것도 없어.", "🙅", "5:39", "Nothing here."],
      ["tn27", "Everything looks normal.", "다 평범해 보여.", "🙂", "5:48", "looks + adj"],
      ["tn28", "What's that?", "저게 뭐지?", "🧐", "5:55", "What's that?"],
    ] },
    { id: "sc08", title: "The train monster", ko: "기차 괴물", brief: "Close on one camera screen: a big black-and-purple block train monster with glowing red eyes rolls along a rail toward the cube houses while A points at the screen with wide eyes and B gasps", sentences: [
      ["tn29", "That's a big train monster!", "저건 커다란 기차 괴물이야!", "🚂", "5:57", "a big train monster"],
      ["tn30", "Where is it going?", "어디로 가고 있지?", "➡️", "6:01", "Where is it going?"],
      ["tn31", "Is it going to our house?", "우리 집으로 가는 거야?", "🏠", "6:08", "Is it going to ...?"],
      ["tn32", "Our security system kept us safe.", "보안 시스템이 우리를 지켜 줬어.", "🔐", "6:18", "kept us safe"],
    ] },
  ] },
  { day: 5, unit: "상황 카드", title: "Build a Trap", ko: "함정을 만들 때", emoji: "🪤", color: "#8d6e63", setting: setting0, scenes: [
    { id: "sc09", title: "Wooden boxes", ko: "나무 상자", brief: "The station attendant in a navy cap stacks a tall wall of wooden crates in front of the tunnel entrance; A and B watch and give thumbs up, one crate floating in mid-air about to be placed", sentences: [
      ["tn33", "Let's build a security system.", "보안 시스템을 만들자.", "🛠️", "7:03", "Let's build ..."],
      ["tn34", "Are those wooden boxes?", "저거 나무 상자야?", "📦", "7:29", "Are those ...?"],
      ["tn35", "These wooden boxes will stop it.", "이 나무 상자들이 막아 줄 거야.", "🧱", "7:39", "will stop"],
      ["tn36", "Nice job, Mr. Attendant!", "잘했어요, 역무원 아저씨!", "👏", "7:48", "Nice job!"],
    ] },
    { id: "sc10", title: "The deep pit", ko: "깊은 구덩이", brief: "A and B dig a deep square pit near the tunnel with pickaxes while above them a roof frame holds a row of heavy black anvils; roses lie scattered by the pit and green bubbling liquid glows at the bottom", sentences: [
      ["tn37", "The heavy anvils will fall down.", "무거운 모루들이 떨어질 거야.", "⚒️", "9:05", "heavy anvils"],
      ["tn38", "Let's dig a deep pit.", "깊은 구덩이를 파자.", "⛏️", "9:53", "a deep pit"],
      ["tn39", "Let's plant lots of roses.", "장미를 잔뜩 심자.", "🌹", "10:18", "lots of ..."],
      ["tn40", "The pit is full of acid.", "구덩이가 산으로 가득해.", "🧪", "9:38", "full of ..."],
    ] },
  ] },
  { day: 6, unit: "상황 카드", title: "The Train", ko: "기차를 고칠 때", emoji: "🚆", color: "#42a5f5", setting: setting0, scenes: [
    { id: "sc11", title: "A broken train", ko: "고장 난 기차", brief: "In a dusty old station shed, a small red-and-blue block passenger train with a cracked window and a missing wheel sits on the rails; A points in surprise, then B fixes it with a wrench and a few sparks fly", sentences: [
      ["tn41", "There's a train in here.", "여기 기차가 있어.", "🚃", "12:25", "There's a ... in here."],
      ["tn42", "But this train is broken.", "그런데 이 기차는 고장 났어.", "🔧", "12:32", "This ... is broken."],
      ["tn43", "I'll repair it.", "내가 고칠게.", "🛠️", "12:36", "I'll + V"],
      ["tn44", "I fixed the train.", "기차를 고쳤어.", "✅", "12:50", "I fixed ..."],
    ] },
    { id: "sc12", title: "Something is coming", ko: "무언가 오고 있어요", brief: "Night at the tunnel entrance; the stack of wooden crates splinters into flying cubes as the black-and-purple train monster bursts out of the dark tunnel with red eyes glowing, A and B step back in shock", sentences: [
      ["tn45", "What's that noise?", "저 소리 뭐지?", "🔊", "13:05", "What's that ...?"],
      ["tn46", "It's coming from the dark tunnel.", "어두운 터널에서 나고 있어.", "🌑", "13:06", "coming from ..."],
      ["tn47", "It's almost here.", "거의 다 왔어.", "😬", "13:49", "It's almost here."],
      ["tn48", "It broke through!", "뚫고 나왔어!", "💥", "13:57", "It broke through!"],
    ] },
  ] },
  { day: 7, unit: "상황 카드", title: "Escape!", ko: "도망칠 때", emoji: "🏃", color: "#66bb6a", setting: setting0, scenes: [
    { id: "sc13", title: "Get on the train", ko: "기차에 올라타요", brief: "A and B and the attendant jump aboard the little red-and-blue block train at the station while the black-and-purple monster train races fast down the tunnel behind them with a trail of purple particles", sentences: [
      ["tn49", "Let's escape on the train.", "기차를 타고 도망치자.", "🚂", "14:45", "Let's escape ..."],
      ["tn50", "Hurry up!", "서둘러!", "⏩", "14:50", "Hurry up!"],
      ["tn51", "We're on board.", "탔어.", "🎫", "14:53", "We're on board."],
      ["tn52", "It's a fast monster!", "빠른 괴물이야!", "💨", "15:29", "a fast monster"],
    ] },
    { id: "sc14", title: "We're safe", ko: "무사히 도착했어요", brief: "A and B sit tired but smiling on the little train's open car as it rolls away into a green blocky hillside at sunset; the monster train is tiny and far behind, and a safe cube village with a flag appears ahead", sentences: [
      ["tn53", "We're getting away.", "우린 도망치고 있어.", "🏃", "15:05", "We're getting away."],
      ["tn54", "We're going to crash!", "부딪힐 거야!", "💢", "16:10", "We're going to + V"],
      ["tn55", "We're safe!", "우린 안전해!", "😮‍💨", "17:14", "We're safe!"],
      ["tn56", "Let's find a safe village.", "안전한 마을을 찾자.", "🏡", "17:21", "a safe village"],
    ] },
  ] },
];
// 씬(장면 1개 = 그림 1장 = 이어지는 4문장) → 앱이 쓰는 문장 목록(sentences)으로 펼침. 한 상황 카드 = 씬 1~2개.
DAYS.forEach((D) => { D.sentences = D.scenes.flatMap((sc) => sc.sentences.map(([id, en, ko, emoji, time, focus]) =>
  ({ id, en, ko, emoji, time, focus, situation: D.day, sceneId: sc.id, img: sc.id, brief: sc.brief, scene: READY.has(sc.id) ? sc.brief : "" }))); });
