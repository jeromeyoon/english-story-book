# 그림 지시서 — jjmikey 에피소드 (자동 생성: node tools/gen_manifest.js jjmikey/episodes/<에피소드 id>)

그림은 **문장마다가 아니라 씬(장면)마다 1장**입니다. 한 씬은 같은 상황에서 이어지는 4문장이고, 앱은 그림 1장을 화면 위에 두고 그 씬의 문장들을 이어서 읽어요. 그림은 직접 그려서 `courses/jjmikey/episodes/<에피소드 id>/img/story/<씬 id>.png` 로 저장합니다 (앱용 JPEG는 변환 도구가 만듭니다).

## 공통 기준 (모든 에피소드)
- 그림체: **마인크래프트를 따라 한 그림체**. 정육면체 블록으로 만든 복셀 지형과 건물, 픽셀 질감(16×16 느낌)의 블록 텍스처(풀·흙·돌·나무·벽돌), 각진 블록형 캐릭터와 몹, 네모난 해와 구름, 마인크래프트 같은 게임 장면 느낌(블록 조명, 부드러운 그림자). 선명한 색, 아이가 봐도 무섭지 않게(몹도 귀엽고 우스꽝스럽게).
- 규격: 4:3 가로 1024×768, **글자·로고·UI(체력바·핫바·조준점 포함) 금지**, 위쪽 30%는 단순하게(제목/말풍선 자리).
- 주인공 블록 캐릭터 2명 — **모든 에피소드·모든 씬에서 똑같이**: A = 청록색 셔츠·파란 바지, B = 주황색 후드티·갈색 바지. 각진 큰 머리에 단순한 눈·입.
- 저작권: 공식 캐릭터 이름·로고·공식 스킨(스티브, 알렉스, 크리퍼, 좀비, 주민 등 공식 모습 그대로)은 복제하지 말고 같은 그림체의 **독자 디자인**으로 그리세요. 영상·채널·유튜버의 캐릭터와 다른 게임·애니메이션 캐릭터도 따라 그리지 마세요.
- 에피소드마다 첫 그림(sc01)을 기준으로 두 캐릭터와 몹의 생김새·옷 색을 이후 씬에서 같게 유지하세요.
- 코드(js/css/html)는 수정 금지. 끝나면 만든 파일 목록과 크기를 보고하세요.

<!-- ep:backrooms -->

## 에피소드 `backrooms` — 필요한 그림 4개 / 전체 4개

**에피소드 설정**: 마인크래프트를 따라 한 그림체의 "백룸" — 노란 벽지 같은 좁은 복도, 윙윙거리는 형광등, 눅눅한 바닥, 문·사물함·포스터·화살표, 큰 창고. 몹은 **독자적인 초록 블록 몹** 1종(초록 네모 몸, 단순한 얼굴, 모든 씬에서 같은 모습 — 공식 크리퍼를 그대로 복제하지 말 것). 기존 14장이 이미 완성돼 있으니 새로 그릴 필요는 없고, 캐릭터 일관성의 기준으로 참고하세요.

**기존 그림 재사용(새로 그릴 필요 없음)**: l1a→sc01, l1b→sc03, l1c→sc05, l1d→sc13, l2a→sc02, l2b→sc04, l2c→sc07, l3a→sc14, l3b→sc09, l3c→sc10, l4b→sc08, l4c→sc06 (씬 id→그림 파일 id)

저장 위치: `courses/jjmikey/episodes/backrooms/img/story/<씬 id>.png`

### backrooms/l2d — Search the room (방을 뒤져 봐요)
- 파일: `courses/jjmikey/episodes/backrooms/img/story/l2d.png` (1024×768) · 상황 카드 8: Find It! (물건을 찾을 때)
- 포함 문장 (영상 시간):
  - Let's start by investigating the parking lot. — 주차장부터 조사해 보자. [29:36]
  - Oh, JJ, there's something red over there. — 아, JJ, 저기 빨간 게 있어. [4:11]
  - It looks like it's an orange gem. — 주황색 보석인 것 같아. [22:02]
  - There's a doll sitting on this chair. — 이 의자 위에 인형이 앉아 있어. [47:37]
- 장면 묘사: In a big dim blocky parking-lot room with yellow walls and humming ceiling lights, B points at a small red cube far away on the floor, A holds up a glowing orange gem in one hand and a flashlight in the other, and in the corner a cute plain blocky doll sits on a chair; floor lines of a parking lot are visible

### backrooms/l3d — A dead end (막다른 길)
- 파일: `courses/jjmikey/episodes/backrooms/img/story/l3d.png` (1024×768) · 상황 카드 11: Which Way? (길을 찾을 때)
- 포함 문장 (영상 시간):
  - Yeah, how about we try following those arrows from earlier? — 응, 아까 그 화살표들을 따라가 보면 어때? [2:52]
  - Let's try to get as far away from it as possible. — 가능한 한 멀리 떨어지자. [46:37]
  - The ground below us is way too dark to see. — 우리 아래 바닥은 너무 어두워서 안 보여. [34:30]
  - I thought there'd be an exit over here, but it's just a dead end. — 여기 출구가 있을 줄 알았는데 막다른 길이야. [55:48]
- 장면 묘사: A and B stand at the end of a long yellow hallway that stops at a blank wall (a dead end); faint white arrows painted on the floor point back the way they came, A shrugs with open hands, B turns around, and far behind them in the hallway a tiny green blocky mob shape is coming; the floor ahead looks very dark

### backrooms/l4a — Gems and the code (보석과 비밀번호)
- 파일: `courses/jjmikey/episodes/backrooms/img/story/l4a.png` (1024×768) · 상황 카드 12: Hints (힌트를 읽을 때)
- 포함 문장 (영상 시간):
  - Well, Mikey, it's a game where we have to escape a dungeon full of all sorts of puzzles. — 마이키, 이건 온갖 종류의 퍼즐로 가득한 던전을 탈출해야 하는 게임이야. [0:06]
  - There are 16 stages in total, and we have to beat them all to escape. — 전부 16단계가 있고, 탈출하려면 다 깨야 해. [0:11]
  - We need to search this room for gems, then input the correct number of gems into the code. — 이 방에서 보석을 찾고, 그다음 알맞은 개수를 암호에 입력해야 해. [21:10]
  - So, in total, we managed to find three orange, two gray, and one purple gem. — 결국 우리는 주황 세 개, 회색 두 개, 보라 한 개의 보석을 찾아냈어. [22:34]
- 장면 묘사: A big blocky dungeon room with a long row of sixteen small stone doors along the back wall (no numbers or text), a table in front where A and B sort shiny gems into a tray: three orange, two gray and one purple, and a keypad panel on the wall beside the stone doors

### backrooms/l4d — Levers and wires (레버와 전선)
- 파일: `courses/jjmikey/episodes/backrooms/img/story/l4d.png` (1024×768) · 상황 카드 15: Doors and Gates (문과 길을 지날 때)
- 포함 문장 (영상 시간):
  - According to this drawing, it looks like we need to cut some wires inside these boxes. — 이 그림에 따르면 이 상자 안의 전선을 잘라야 하는 것 같아. [48:43]
  - Oh, do you think that these three levers are the ones that the poster was referring to earlier? — 이 레버 세 개가 아까 포스터가 가리키던 그것들일까? [50:01]
  - And it looks like there's a door right next to it that leads somewhere new. — 그 바로 옆에 어딘가 새로운 곳으로 이어지는 문이 있는 것 같아. [50:29]
  - We might be able to escape from this stage if we could get it open. — 그걸 열 수만 있다면 이 단계를 탈출할 수 있을지도 몰라. [50:40]
- 장면 묘사: A and B stand in front of a wall with three big levers in a row; an open metal box beside them shows colorful wires and B holds a pair of wire cutters over it while A points at the levers; right next to the levers a door glows with soft light, slightly open, leading somewhere new

<!-- /ep:backrooms -->

<!-- ep:tunnel -->

## 에피소드 `tunnel` — 필요한 그림 3개 / 전체 3개

**에피소드 설정**: 마인크래프트를 따라 한 그림체의 마을 + 버려진 기차 터널. 마을: 큐브 집, 밭, 울타리, 풍차. 터널: 어두운 돌벽·낡은 철길·거미줄·부서진 나무 기둥. 몹은 **독자적인 '기차 몬스터'** 1종 — 검은색·짙은 보라색 블록으로 만든 길쭉한 기관차 모양, 빨갛게 빛나는 네모 눈 2개와 삐죽삐죽한 네모 이빨, 연기 대신 보라색 블록 입자(애니메이션 속 특정 기차 캐릭터의 얼굴·색·번호를 그대로 따라 그리지 마세요). 역무원 '미스터 어텐던트'는 **남색 역무원 모자와 조끼를 입은 블록 아저씨**(회색 콧수염, 각진 머리, 모든 씬에서 같은 모습) 한 명이고, 마을 사람들은 색깔만 다른 단순한 블록 주민들이에요(공식 주민 모습 복제 금지). 에피소드 1과 똑같이 A(청록 셔츠·파란 바지)와 B(주황 후드티·갈색 바지) 두 블록 캐릭터가 주인공이에요.

**기존 그림 재사용(새로 그릴 필요 없음)**: l1a→sc04, l1b→sc07, l1c→sc09, l1d→sc13, l2a→sc01, l2b→sc03, l2c→sc08, l2d→sc10, l2e→sc13, l3a→sc02, l3d→sc10, l4a→sc01, l4b→sc09 (씬 id→그림 파일 id)

저장 위치: `courses/jjmikey/episodes/tunnel/img/story/<씬 id>.png`

### tunnel/l3b — The passcode door (비밀번호 문)
- 파일: `courses/jjmikey/episodes/tunnel/img/story/l3b.png` (1024×768) · 상황 카드 11: The Passcode Door (비밀번호 문)
- 포함 문장 (영상 시간):
  - Yeah, I set them all up just in case something happened. — 응, 혹시 무슨 일이 생길까 봐 다 설치해 뒀어. [5:21]
  - Oh, so we were saved thanks to our passcode protected door. — 아, 그럼 우린 비밀번호 잠금 문 덕분에 살았구나. [6:29]
  - At least we still have the passcode lock, so we'll definitely be safe. — 그래도 비밀번호 잠금이 있으니 확실히 안전할 거야. [6:52]
  - Cursed Thomas doesn't know our passcode, so it won't be able to get inside. — 저주받은 토마스는 우리 비밀번호를 모르니 안으로 못 들어와. [11:41]
- 장면 묘사: Front of a cube house at dusk: the door has a glowing green keypad lock, small square security cameras sit above it, A and B stand safely inside the doorway giving thumbs up; outside in the dark at a distance a black-and-purple block train monster with red eyes stays far away and cannot get in

### tunnel/l3c — The roof of anvils (모루 지붕)
- 파일: `courses/jjmikey/episodes/tunnel/img/story/l3c.png` (1024×768) · 상황 카드 12: Build a Trap (함정을 만들 때)
- 포함 문장 (영상 시간):
  - Let's set up a few more security measures just in case. — 혹시 모르니 보안 장치를 몇 개 더 설치하자. [8:10]
  - In that case, let's build a security measure over here that uses security anvils. — 그렇다면 여기에 모루를 쓰는 보안 장치를 만들자. [8:18]
  - So first up, I'll start by building a roof over here. — 먼저 여기에 지붕부터 만들게. [8:26]
  - This is fantastic, and I'm sure it should be more than enough security. — 훌륭해, 이 정도면 보안은 충분하고도 남을 거야. [9:17]
- 장면 묘사: At the tunnel entrance A and B build a sturdy wooden roof frame over the path; B stacks heavy black anvils on top of the roof while A pulls a lever on a post, and both smile with thumbs up; a half-built second trap marked by a dirt patch lies in front

### tunnel/l4c — Ready to flee (도망갈 준비)
- 파일: `courses/jjmikey/episodes/tunnel/img/story/l4c.png` (1024×768) · 상황 카드 15: Escape! (도망칠 때)
- 포함 문장 (영상 시간):
  - Well, even if it does break through all of our security measures, all we have to do is hide out inside our house. — 우리 보안을 다 뚫는다 해도 집 안에 숨어 있기만 하면 돼. [11:36]
  - But for some reason I have a strange feeling that the passcode won't be able to save us tonight. — 왠지 오늘 밤은 비밀번호도 우릴 못 지켜 줄 것 같은 이상한 느낌이 들어. [11:57]
  - That's why if worst comes to worst and our security is completely breached, we should hop on a train and flee the village. — 그래서 최악의 경우 보안이 완전히 뚫리면 기차를 타고 마을을 떠나야 해. [12:04]
- 장면 묘사: Night inside a cozy blocky house: A and B look worried at each other beside a window; through the window the little red-and-blue block passenger train waits on rails at the station with a lantern, and the tunnel far away glows with faint purple particles; the passcode door is shut behind them

<!-- /ep:tunnel -->
