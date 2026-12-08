// JJ and Mikey · CURSED TUNNEL (https://youtu.be/fLhJyLTUj6Y, 약 18분) — 영어 자동 자막(en-orig)에서 찾은 실제 문장을 레벨별로 모았어요(새로 만든 문장 없음).
// 구조: 레벨 4단계(Lv1 3~6단어 / Lv2 7~9 / Lv3 10~14 / Lv4 15+) → 상황 카드(DAYS 한 칸, 씬 1~2개) → 씬(이어지는 문장 + 그림 1장).
//   문장 = [id, en, ko, emoji, time, focus]: id 는 학습 기록 키(고정) · time 은 영상에서 나오는 시간(m:ss) · focus 는 핵심 패턴. 문장 원문은 docs/jjmikey-leveled-sentences.md 와 같아요(대소문자·문장부호만 정리).
//   카드 key("L1-1" …)는 별 기록 키예요. 씬에 img 가 있으면 그 씬은 다른 씬의 그림 파일(img/story/<img>.jpg)을 다시 써요.
// 소리: node tools/gen_audio.js jjmikey/episodes/tunnel / 그림 지시서: node tools/gen_manifest.js jjmikey/episodes/tunnel
const READY = new Set(["sc01","sc02","sc03","sc04","sc05","sc06","sc07","sc08","sc09","sc10","sc11","sc12","sc13","sc14","l3b","l3c","l4c"]);   // 그림 파일(img/story/<그림 id>.jpg)이 있는 그림 id — 새 그림을 넣으면 여기에 추가하세요
const setting0 = "a blocky Minecraft-style village of cube houses, farm plots and fenced crops, with a dark abandoned stone train tunnel and old rails at the edge of the village; everything built from cube blocks with pixel textures";
const EPART = "마인크래프트를 따라 한 그림체의 마을 + 버려진 기차 터널. 마을: 큐브 집, 밭, 울타리, 풍차. 터널: 어두운 돌벽·낡은 철길·거미줄·부서진 나무 기둥. 몹은 **독자적인 '기차 몬스터'** 1종 — 검은색·짙은 보라색 블록으로 만든 길쭉한 기관차 모양, 빨갛게 빛나는 네모 눈 2개와 삐죽삐죽한 네모 이빨, 연기 대신 보라색 블록 입자(애니메이션 속 특정 기차 캐릭터의 얼굴·색·번호를 그대로 따라 그리지 마세요). 역무원 '미스터 어텐던트'는 **남색 역무원 모자와 조끼를 입은 블록 아저씨**(회색 콧수염, 각진 머리, 모든 씬에서 같은 모습) 한 명이고, 마을 사람들은 색깔만 다른 단순한 블록 주민들이에요(공식 주민 모습 복제 금지). 에피소드 1과 똑같이 A(청록 셔츠·파란 바지)와 B(주황 후드티·갈색 바지) 두 블록 캐릭터가 주인공이에요.";
const G = typeof window !== "undefined" ? window : globalThis;
G.ID_ALIAS = {"tn09":"tn57","tn24":"tn59","tn25":"tn60","tn51":"tn65"};   // 예전 문장 id → 같은 뜻의 새 문장 id (학습 기록을 이어 받아요)
G.LEVELS = [{"lv":1,"name":"쉬운 문장","range":"3~6단어"},{"lv":2,"name":"묘사 문장","range":"7~9단어"},{"lv":3,"name":"긴 문장","range":"10~14단어"},{"lv":4,"name":"도전 문장","range":"15단어 이상"}];
const DAYS = [
  { day: 1, level: 1, key: "L1-1", unit: "상황 카드", title: "Strange Sounds", ko: "이상한 소리가 들릴 때", emoji: "👂", color: "#7e57c2", setting: setting0, scenes: [
    { id: "l1a", img: "sc04", title: "Good night, good morning", ko: "잘 자, 좋은 아침", brief: "Split into two cozy moments in a blocky bedroom: A and B tucked into square beds at night with a moon in the window, and next morning B shaking A's shoulder under a rising sun while A yawns", sentences: [
      ["tn57","Uh, what was that noise?","어, 방금 그 소리 뭐였지?","🌙","2:14","What was that ~?"],
      ["tn14","Mikey, wake up.","마이키, 일어나.","🌙","3:46","wake up = 깨다"],
      ["tn16","It was so noisy last night.","어젯밤에 너무 시끄러웠어.","🌙","3:56","so + 형용사 / last night"],
      ["tn01","Good morning, JJ.","좋은 아침, JJ.","🌙","0:20","아침 인사"],
    ] },
  ] },
  { day: 2, level: 1, key: "L1-2", unit: "상황 카드", title: "Check the Cameras", ko: "카메라로 확인할 때", emoji: "📹", color: "#26a69a", setting: setting0, scenes: [
    { id: "l1b", img: "sc07", title: "Nothing yet", ko: "아직 아무것도 없어요", brief: "Inside a small blocky control room, A and B lean toward a wall of square camera screens showing quiet village views; B squints and scratches his head while A points at the next screen", sentences: [
      ["tn58","What are we supposed to do?","우린 어떻게 해야 하지?","👀","5:09","be supposed to = ~하기로 되어 있다"],
      ["tn59","Let's check the village's security cameras.","마을 보안 카메라를 확인해 보자.","👀","5:14","Let's + 동사 / 소유격 's"],
      ["tn60","Um, I don't see anything yet.","음, 아직 아무것도 안 보여.","👀","5:34","not ~ anything yet"],
      ["tn61","It's headed in that direction.","그게 저쪽으로 가고 있어.","👀","6:03","be headed in ~ direction"],
    ] },
  ] },
  { day: 3, level: 1, key: "L1-3", unit: "상황 카드", title: "Build a Trap", ko: "함정을 만들 때", emoji: "🪤", color: "#8d6e63", setting: setting0, scenes: [
    { id: "l1c", img: "sc09", title: "Wooden boxes", ko: "나무 상자", brief: "The station attendant in a navy cap stacks a tall wall of wooden crates in front of the tunnel entrance; A and B watch and give thumbs up, one crate floating in mid-air about to be placed", sentences: [
      ["tn62","Just leave this to me.","이건 나한테 맡겨.","📦","7:17","leave A to B (맡기다)"],
      ["tn36","Nice job, Mr. Attendant.","잘했어요, 역무원 아저씨.","📦","7:48","Nice job = 칭찬"],
      ["tn63","Let's build it.","그걸 만들자.","📦","9:51","Let's + 동사"],
      ["tn64","Let's use the pitfall trap.","낙하 함정을 쓰자.","📦","14:23","pitfall trap = 구덩이 함정"],
    ] },
  ] },
  { day: 4, level: 1, key: "L1-4", unit: "상황 카드", title: "Escape!", ko: "도망칠 때", emoji: "🏃", color: "#66bb6a", setting: setting0, scenes: [
    { id: "l1d", img: "sc13", title: "Get on the train", ko: "기차에 올라타요", brief: "A and B and the attendant jump aboard the little red-and-blue block train at the station while the black-and-purple monster train races fast down the tunnel behind them with a trail of purple particles", sentences: [
      ["tn47","It's almost here.","거의 다 왔어.","🚂","13:49","almost = 거의"],
      ["tn65","Okay, we're on board.","좋아, 우리 탔어.","🚂","14:53","on board = 탑승한"],
      ["tn66","Wait, is it catching up?","잠깐, 따라잡고 있는 거야?","🚂","15:24","catch up = 따라잡다"],
      ["tn67","This is bad.","이거 큰일이야.","🚂","16:01","This is + 형용사"],
    ] },
  ] },
  { day: 5, level: 2, key: "L2-1", unit: "상황 카드", title: "A Sunny Morning", ko: "아침과 이상한 터널", emoji: "🌞", color: "#ffb300", setting: setting0, scenes: [
    { id: "l2a", img: "sc01", title: "Let's go for a walk", ko: "산책하러 가요", brief: "Bright sunny morning in the blocky village; B stretches and waves, A smiles and gives a thumbs up, the two start walking along a path between cube houses and wheat fields under a big square sun", sentences: [
      ["tn68","Oh, all the villagers are over there.","아, 마을 사람들이 다 저기 있네.","🚶","0:38","all the + 복수명사 / over there"],
      ["tn69","Why would there be a monster in here?","여기에 왜 괴물이 있겠어?","🚶","1:04","Why would there be ~?"],
      ["tn70","I don't think there are any monsters.","괴물은 없다고 생각해.","🚶","1:19","I don't think + there are any ~"],
      ["tn71","Now let's spend the day working on the farm.","이제 농장에서 일하며 하루를 보내자.","🚶","1:26","spend + 시간 + ~ing"],
    ] },
  ] },
  { day: 6, level: 2, key: "L2-2", unit: "상황 카드", title: "Strange Sounds", ko: "이상한 소리가 들릴 때", emoji: "👂", color: "#7e57c2", setting: setting0, scenes: [
    { id: "l2b", img: "sc03", title: "A strange sound", ko: "이상한 소리", brief: "Evening outside the cube houses near the tunnel; B tilts his head and cups a hand behind his ear while A points toward the dark tunnel mouth, a faint purple glow and little question marks floating", sentences: [
      ["tn72","We can just focus on having fun instead.","대신 즐기는 데 집중하면 돼.","🔊","2:18","focus on + ~ing / instead"],
      ["tn73","You're probably so tired that you're imagining things.","너무 피곤해서 헛것을 상상하는 걸 거야.","🔊","2:54","so ~ that ... (너무 ~해서 ...)"],
      ["tn74","Was it you making all the noise?","그 소란을 피운 게 너였어?","🔊","3:59","Was it you ~ing? (강조 구문)"],
      ["tn75","Yeah, let's head to the phone booth.","응, 공중전화 부스로 가 보자.","🔊","4:54","head to ~ = ~로 향하다"],
    ] },
  ] },
  { day: 7, level: 2, key: "L2-3", unit: "상황 카드", title: "Check the Cameras", ko: "카메라로 확인할 때", emoji: "📹", color: "#26a69a", setting: setting0, scenes: [
    { id: "l2c", img: "sc08", title: "The train monster", ko: "기차 괴물", brief: "Close on one camera screen: a big black-and-purple block train monster with glowing red eyes rolls along a rail toward the cube houses while A points at the screen with wide eyes and B gasps", sentences: [
      ["tn76","Okay, let's go see what they picked up.","그것들이 뭘 포착했는지 보러 가자.","🚂","5:27","go see + what절"],
      ["tn77","Let's move on to the next camera.","다음 카메라로 넘어가자.","🚂","5:39","move on to ~ = ~로 넘어가다"],
      ["tn78","No, it went off towards the villagers.","아니, 마을 사람들 쪽으로 갔어.","🚂","6:26","went off towards ~"],
      ["tn79","We should build a proper security system.","제대로 된 보안 시스템을 만들어야 해.","🚂","7:00","should + 동사 / proper + 명사"],
    ] },
  ] },
  { day: 8, level: 2, key: "L2-4", unit: "상황 카드", title: "Build a Trap", ko: "함정을 만들 때", emoji: "🪤", color: "#8d6e63", setting: setting0, scenes: [
    { id: "l2d", img: "sc10", title: "The deep pit", ko: "깊은 구덩이", brief: "A and B build a dry deep square pit near the tunnel with pickaxes, with bare stone and earth at the bottom; above it a timber roof holds heavy black anvils, and a partly covered section shows layers of dirt, red roses and pale sand, with no liquid", sentences: [
      ["tn80","What kind of security should we build?","어떤 종류의 보안을 만들까?","⛏️","7:12","What kind of ~?"],
      ["tn81","This will definitely keep all of us safe.","이건 우리 모두를 확실히 안전하게 지켜 줄 거야.","⛏️","7:45","keep + 목적어 + 형용사 / definitely"],
      ["tn82","All right, we finished the actual pit.","좋아, 진짜 구덩이는 다 팠어.","⛏️","10:01","finished + 명사 (과거)"],
      ["tn83","First, we'll put a layer of dirt here.","먼저 여기에 흙을 한 겹 깔 거야.","⛏️","10:09","First,... (순서) / a layer of ~"],
    ] },
  ] },
  { day: 9, level: 2, key: "L2-5", unit: "상황 카드", title: "Escape!", ko: "도망칠 때", emoji: "🏃", color: "#66bb6a", setting: setting0, scenes: [
    { id: "l2e", img: "sc13", title: "Get on the train", ko: "기차에 올라타요", brief: "A and B and the attendant jump aboard the little red-and-blue block train at the station while the black-and-purple monster train races fast down the tunnel behind them with a trail of purple particles", sentences: [
      ["tn84","I hope we can get out of here safely.","여기서 안전하게 나갈 수 있으면 좋겠다.","🚂","15:07","I hope + 절 / safely"],
      ["tn85","We haven't escaped yet, so keep your guard up.","아직 탈출한 게 아니니까 경계를 늦추지 마.","🚂","15:19","have not p.p. yet / keep your guard up"],
      ["tn86","It looks like he's increasing our speed a lot.","그분이 우리 속도를 많이 올리고 있는 것 같아.","🚂","15:48","It looks like + 절 / a lot"],
    ] },
  ] },
  { day: 10, level: 3, key: "L3-1", unit: "상황 카드", title: "The Old Tunnel", ko: "오래된 터널", emoji: "🌞", color: "#ffb300", setting: setting0, scenes: [
    { id: "l3a", img: "sc02", title: "The creepy tunnel", ko: "으스스한 터널", brief: "Blocky villagers stand in a worried group in front of the dark mouth of an old stone tunnel with rusty rails and cobwebs; A and B arrive and look into the dark, B tilting his head in wonder", sentences: [
      ["tn87","A villager entered a tunnel that led to the village's abandoned train station.","한 마을 사람이 버려진 마을 기차역으로 이어지는 터널에 들어갔어.","🚇","0:00","a tunnel that led to ~ (that 관계절)"],
      ["tn88","Someone entered this tunnel last night and now they're nowhere to be found.","어젯밤 누가 이 터널에 들어갔는데 지금은 어디서도 찾을 수 없어.","🚇","0:52","and now ~ / nowhere to be found"],
      ["tn89","But this tunnel hasn't been used in over a hundred years.","하지만 이 터널은 백 년 넘게 쓰이지 않았어.","🚇","1:02","현재완료 수동태 / in over a hundred years"],
      ["tn90","I think I heard a strange sound coming from the tunnel.","터널에서 이상한 소리가 나는 걸 들은 것 같아.","🚇","2:40","a strange sound coming from ~ (분사 수식)"],
    ] },
  ] },
  { day: 11, level: 3, key: "L3-2", unit: "상황 카드", title: "The Passcode Door", ko: "비밀번호 문", emoji: "📹", color: "#26a69a", setting: setting0, scenes: [
    { id: "l3b", title: "The passcode door", ko: "비밀번호 문", brief: "Front of a cube house at dusk: the door has a glowing green keypad lock, small square security cameras sit above it, A and B stand safely inside the doorway giving thumbs up; outside in the dark at a distance a black-and-purple block train monster with red eyes stays far away and cannot get in", sentences: [
      ["tn91","Yeah, I set them all up just in case something happened.","응, 혹시 무슨 일이 생길까 봐 다 설치해 뒀어.","🔐","5:21","just in case + 절"],
      ["tn92","Oh, so we were saved thanks to our passcode protected door.","아, 그럼 우린 비밀번호 잠금 문 덕분에 살았구나.","🔐","6:29","thanks to ~ = ~ 덕분에 / were saved (수동태)"],
      ["tn93","At least we still have the passcode lock, so we'll definitely be safe.","그래도 비밀번호 잠금이 있으니 확실히 안전할 거야.","🔐","6:52","At least / ~, so we'll ... (결과)"],
      ["tn94","Cursed Thomas doesn't know our passcode, so it won't be able to get inside.","저주받은 토마스는 우리 비밀번호를 모르니 안으로 못 들어와.","🔐","11:41","~, so it won't be able to ..."],
    ] },
  ] },
  { day: 12, level: 3, key: "L3-3", unit: "상황 카드", title: "Build a Trap", ko: "함정을 만들 때", emoji: "🪤", color: "#8d6e63", setting: setting0, scenes: [
    { id: "l3c", title: "The roof of anvils", ko: "모루 지붕", brief: "At the tunnel entrance A and B build a sturdy wooden roof frame over the path; B stacks heavy black anvils on top of the roof while A pulls a lever on a post, and both smile with thumbs up; a half-built second trap marked by a dirt patch lies in front", sentences: [
      ["tn95","Let's set up a few more security measures just in case.","혹시 모르니 보안 장치를 몇 개 더 설치하자.","⚒️","8:10","a few more + 복수명사 / just in case"],
      ["tn96","In that case, let's build a security measure over here that uses security anvils.","그렇다면 여기에 모루를 쓰는 보안 장치를 만들자.","⚒️","8:18","In that case / a measure that uses ~ (that 관계절)"],
      ["tn97","So first up, I'll start by building a roof over here.","먼저 여기에 지붕부터 만들게.","⚒️","8:26","start by + ~ing"],
      ["tn98","This is fantastic, and I'm sure it should be more than enough security.","훌륭해, 이 정도면 보안은 충분하고도 남을 거야.","⚒️","9:17","I'm sure + 절 / more than enough"],
    ] },
    { id: "l3d", img: "sc10", title: "The deep pit", ko: "깊은 구덩이", brief: "A and B build a dry deep square pit near the tunnel with pickaxes, with bare stone and earth at the bottom; above it a timber roof holds heavy black anvils, and a partly covered section shows layers of dirt, red roses and pale sand, with no liquid", sentences: [
      ["tn99","So I think we should build a backup security measure.","예비 보안 장치도 만들어야 할 것 같아.","🌹","9:30","I think we should ~ / backup (예비)"],
      ["tn100","And then we'll plant lots of roses on top of that dirt.","그다음 그 흙 위에 장미를 잔뜩 심을 거야.","🌹","10:18","lots of ~ / on top of ~"],
      ["tn101","And then I'll place a layer of sand on top of these flowers.","그리고 이 꽃들 위에 모래를 한 겹 깔 거야.","🌹","10:34","And then (순서) / on top of ~"],
      ["tn102","There's no way Cursed Thomas can break through all of our security.","저주받은 토마스가 우리 보안을 다 뚫을 방법은 없어.","🌹","12:56","There's no way + 절 (절대 ~할 수 없다)"],
    ] },
  ] },
  { day: 13, level: 4, key: "L4-1", unit: "상황 카드", title: "A Sunny Morning", ko: "아침과 이상한 터널", emoji: "🌞", color: "#ffb300", setting: setting0, scenes: [
    { id: "l4a", img: "sc01", title: "Let's go for a walk", ko: "산책하러 가요", brief: "Bright sunny morning in the blocky village; B stretches and waves, A smiles and gives a thumbs up, the two start walking along a path between cube houses and wheat fields under a big square sun", sentences: [
      ["tn103","I just woke up, but do you want to go for a walk with me, Mikey?","막 일어났는데, 마이키, 나랑 산책 갈래?","🚶","0:21","but / do you want to ~? / go for a walk"],
    ] },
  ] },
  { day: 14, level: 4, key: "L4-2", unit: "상황 카드", title: "Build a Trap", ko: "함정을 만들 때", emoji: "🪤", color: "#8d6e63", setting: setting0, scenes: [
    { id: "l4b", img: "sc09", title: "Wooden boxes", ko: "나무 상자", brief: "The station attendant in a navy cap stacks a tall wall of wooden crates in front of the tunnel entrance; A and B watch and give thumbs up, one crate floating in mid-air about to be placed", sentences: [
      ["tn104","Cursed Thomas definitely won't be able to get here with these wooden boxes in the way.","이 나무 상자들이 막고 있으면 저주받은 토마스는 절대 여기 못 올 거야.","📦","7:39","with + 명사 + in the way (~가 가로막고 있어서)"],
      ["tn105","For the next step, I'll place a bunch of anvils on top of the roof here just like this.","다음 단계로, 이렇게 지붕 위에 모루를 잔뜩 올려놓을게.","📦","8:44","a bunch of ~ / just like this"],
      ["tn106","And now I'll place a lever over here, add a piston, and switch it on.","이제 여기에 레버를 놓고 피스톤을 달아서 켤게.","📦","10:29","동작 3개를 and로 나열"],
    ] },
  ] },
  { day: 15, level: 4, key: "L4-3", unit: "상황 카드", title: "Escape!", ko: "도망칠 때", emoji: "🏃", color: "#66bb6a", setting: setting0, scenes: [
    { id: "l4c", title: "Ready to flee", ko: "도망갈 준비", brief: "Night inside a cozy blocky house: A and B look worried at each other beside a window; through the window the little red-and-blue block passenger train waits on rails at the station with a lantern, and the tunnel far away glows with faint purple particles; the passcode door is shut behind them", sentences: [
      ["tn107","Well, even if it does break through all of our security measures, all we have to do is hide out inside our house.","우리 보안을 다 뚫는다 해도 집 안에 숨어 있기만 하면 돼.","🚆","11:36","even if ~ / all we have to do is + 동사"],
      ["tn108","But for some reason I have a strange feeling that the passcode won't be able to save us tonight.","왠지 오늘 밤은 비밀번호도 우릴 못 지켜 줄 것 같은 이상한 느낌이 들어.","🚆","11:57","a strange feeling that + 절 / for some reason"],
      ["tn109","That's why if worst comes to worst and our security is completely breached, we should hop on a train and flee the village.","그래서 최악의 경우 보안이 완전히 뚫리면 기차를 타고 마을을 떠나야 해.","🚆","12:04","That's why ~ / if worst comes to worst"],
    ] },
  ] },
];
// 씬(장면 1개 = 그림 1장 = 이어지는 문장들) → 앱이 쓰는 문장 목록(sentences)으로 펼침. 상황 카드 1장 = 씬 1~2개.
DAYS.forEach((D) => { D.sentences = D.scenes.flatMap((sc) => sc.sentences.map(([id, en, ko, emoji, time, focus]) =>
  ({ id, en, ko, emoji, time, focus, situation: D.day, sceneId: sc.id, img: sc.img || sc.id, brief: sc.brief, scene: READY.has(sc.img || sc.id) ? sc.brief : "" }))); });
