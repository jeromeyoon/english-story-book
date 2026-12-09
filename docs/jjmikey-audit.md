# JJmikey 교재 점검 보고 (분석 전용 — 앱 코드·교재 데이터 변경 없음)

대상: `courses/jjmikey/episodes/backrooms`(64문장) + `tunnel`(58문장) = **122문장**. 자막은 yt-dlp `en-orig`(자동 자막, 영상 다운로드 없음)을 다시 받아 분석했어요. 후보 문장은 전부 자막에 실제로 있는 줄이고, 새로 지어낸 문장은 없어요(문장부호·대소문자만 정리).

## 0. 한눈에 보기

- 판정: **(a) 그대로 쓸 것 37** / **(b) 알아듣기용으로만 유지 60** / **(c) 뺄 것 25** (총 122).
- (a) 37문장을 새 레벨로 나누면 **Lv1 16 / Lv2 18 / Lv3 3 / Lv4 0**. 새 Lv4(짧은 대화 주고받기)는 현재 교재에 **하나도 없어요**(현재 문장은 모두 한 사람이 하는 한 줄).
- 현재 레벨(단어 수)과 새 레벨(말하기 능력)은 거의 안 맞아요: 현재 Lv3·Lv4(10단어 이상) 문장은 (a)가 몇 개뿐이고 대부분 어른 해설·공략 말투예요. 반대로 현재 Lv1·Lv2의 쓸 만한 문장은 새 Lv1·Lv2로 대부분 이어져요(§4).
- 자막에서 새로 찾은 **말하기 후보 98개**(3~9단어) + Lv3 보충 9개 + Q→A 대화 19묶음(§6)을 제안해요. 특히 부족한 기능: **허락 구하기, 도움 요청, 좋아하는·필요한 것 말하기, Lv3 연결(because/so), Lv4 대화**(§5).
- 요청으로 추가: **BACKROOMS 7일 역할극(JJ=아이, Mikey=컴퓨터) 장면 6개·대사 초안 40줄**은 §8.

## 1. 점검 기준·도구·한계

| 항목 | 내용 |
|---|---|
| 빈도 목록 | Python `wordfreq` 3.1.1 (영어 `large_en` 목록, 자막·위키·뉴스·책·웹·트위터·레딧 등 혼합 말뭉치). `top_n_list('en')` 순서를 순위로 사용 (예: the=1, monster=3,074, ladder=6,804, portal=7,168, gem=8,670, lockers=26,493, pliers=32,971, anvil=27,361) |
| 지표 | 문장별 **상위 1,000 / 2,000 / 5,000 단어 안에 드는 단어의 비율**(%). 고유명사(JJ, Mikey, Thomas 등)와 `Mr.`는 계산에서 제외. 축약형(`don't`, `it's`, `we'll`…)은 기본형(do, it, we)으로 풀어 계산. 활용형(-s, -ed, -ing, -ly, -er)은 어간이 목록에 있으면 그 순위로 인정 (아주 단순한 규칙) |
| 어려운 단어 | 상위 5,000 밖인 단어 (예: portal, pliers, anvils, passcode, breached, screwdriver, levers) |
| 아이 어휘 | **Dolch 기초 시각 단어 220 + 명사 95**(공개 목록)에 든 단어의 비율(표의 `D%`). 목록은 오프라인에서 기억에 의존해 입력했어요(약 316개) → 철자·누락이 조금 있을 수 있음. **Fry 1~300 목록은 쓰지 않았어요**(신뢰할 오프라인 사본이 없어서 추측으로 만들지 않음). Dolch는 "읽기 시각 단어"이지 "말하기 어휘" 전체가 아니어서 `D%`가 낮다고 어려운 문장은 아니에요(예: monster, tunnel) |
| 판정 | 기계 지표 + **사람이 보는 4가지**: ①어려운 핵심 단어 ②길이·절이 겹침 ③어른 게임 실황·해설 말투 ④7살이 실제로 말할지 |
| 한계 | (1) wordfreq 는 어른이 쓰는 글 기준이라 어린이용 단어(doll, ladder, lockers)와 게임 단어(monster, villager)가 낮게 나와요. (2) 자동 자막에는 **화자 표시가 없고** `>>` 는 화자 바뀜 힌트일 뿐 틀릴 때가 많아요. 일부 줄은 말이 끊기거나 합쳐져 있어요. (3) "7살이 쉽게 말하는가"는 코퍼스로 검증할 수 없고 제 판단이에요(원어민 어린이 말뭉치 CHILDES 같은 것은 쓰지 않음). (4) 후보 선별은 자동 필터(3~9단어, 상위5천 안 100%, 상위2천 90%↑) 후 사람이 골랐고, 비슷한 문장은 대표만 남겼어요 |

## 2. 판정 요약

| 판정 | 문장 수 | 평균 상위1천% | 평균 상위5천% | 평균 Dolch% | 평균 단어 수 |
|---|---|---|---|---|---|
| (a) 그대로 쓰기 | 37 | 87 | 97 | 66 | 5.7 |
| (b) 알아듣기용 | 60 | 83 | 97 | 65 | 10.5 |
| (c) 빼기 | 25 | 79 | 92 | 57 | 13.4 |

**대표 예시**

- (a): Let's get out of here.; Ugh, it's so dark.; Mikey, wake up.; Let's build it.; Oh, we found the first key.; There's a doll sitting on this chair.; Oh, there's a door here, but it's locked.; I just woke up, but do you want to go for a walk with me, Mikey?.
- (b): Maybe it's a hint on how to escape.; Yeah, how about we try following those arrows from earlier?; What are we supposed to do?; We can just focus on having fun instead.; A villager entered a tunnel that led to the village's abandoned train station.; Well, even if it does break through all of our security measures, all we have to do is hide out inside our house.. (쉬운 단어가 섞여 있지만 구조가 길거나 해설·추측 말투 → 영상 이해용)
- (c): We found the pliers.; This purple portal must be the exit.; Maybe it means the monster is blind, but it has extremely good hearing.; We should build a proper security system.; In that case, let's build a security measure over here that uses security anvils.; And now I'll place a lever over here, add a piston, and switch it on.; But for some reason I have a strange feeling that the passcode won't be able to save us tonight.; That's why if worst comes to worst and our security is completely breached, we should hop on a train and flee the village.. (pliers, portal, passcode, anvils, piston, breached 같은 어려운 단어가 핵심이거나 어른 공략 말투)

**빼거나 줄여야 할 가장 큰 이유(c+b 중복 집계)**: 어려운 단어(pliers·portal·passcode·anvils·lever·piston·breached·flee·screwdriver·dungeon·puzzles) 외에, 상위 5천 안의 쉬운 단어만으로 된 문장도 **길이·구조(수동태, so…that, as…as possible, according to, it appears that)**와 **어른 설명·추리 말투(We should build a proper security system. Maybe it means the monster is blind, but it has extremely good hearing.)** 때문에 말하기용으로는 부적절해요. 단어 빈도만으로는 이 문장들이 걸러지지 않아요 → 그래서 판정에 사람 눈이 필요했어요.

## 3. 단어 흔함 요약 (122문장)

- 상위 5,000 밖 단어가 하나라도 있는 문장: **40 / 122**. 상위 5천 안 100% 문장: 82.
- 가장 자주 나온 어려운 단어: passcode(4), hint(2), arrows(2), gem(2), gems(2), villagers(2), anvils(2), outlined(1), staircase(1), lockers(1), pliers(1), transform(1), ladder(1), portal(1).
- 상위 2,000 밖 단어(5천 안 포함)가 낮은 비율로 섞인 문장이 많아요: 평균 상위1천 83%, 상위2천 89%, 상위5천 96%, Dolch 64%. 상위 1천%가 가장 낮은 문장은 `tn87` 46%(A villager entered a tunnel…), `bk72` 44%.
- 현재 레벨별 평균 상위1천%: Lv1 84% / Lv2 81% / Lv3 84% / Lv4 85% — 레벨 사이 차이가 거의 없어서(81~85%), **단어 난이도보다 문장 길이·구조·말투가 레벨을 갈랐다**는 뜻이에요.

## 4. 현재 레벨 ↔ 새 레벨 비교

새 기준: Lv1 반응·짧은 말 / Lv2 한 문장으로 말하기 / Lv3 이유·연결(because, and, but, when, so) / Lv4 짧은 대화 주고받기(2~4턴).

| 현재 레벨(단어 수) | 문장 | (a) | (b) | (c) | (a)의 새 Lv 분포 |
|---|---|---|---|---|---|
| Lv1 (3~6) | 32 | 23 | 7 | 2 | 새Lv1 16, 새Lv2 7 |
| Lv2 (7~9) | 35 | 11 | 20 | 4 | 새Lv2 10, 새Lv3 1 |
| Lv3 (10~14) | 32 | 2 | 22 | 8 | 새Lv2 1, 새Lv3 1 |
| Lv4 (15+) | 23 | 1 | 11 | 11 | 새Lv3 1 |

**읽는 법**: (1) 현재 Lv1은 (a)가 대부분이고 새 Lv1(반응·짧은 말)과 잘 맞아요. 다만 Lv1에 "pliers/staircase/outlined/barely/pitfall/headed in that direction" 같은 어려운 항목이 섞여 있어요. (2) 현재 Lv2(7~9단어)는 (a)가 일부만 새 Lv2("한 문장으로 말하기")에 맞고, **Lv2의 상당수가 (b)**: 구조가 어른 말투(Why would there be…, spend the day working on…, focus on having fun instead). (3) 현재 Lv3·Lv4는 길이만으로 올린 층이라 **(a)가 거의 없고** 새 Lv3(이유·연결)에 맞는 문장은 `bk80`(…, but it's locked), `bk90`(if…), `tn103`(…, but do you want to…) 정도예요. (4) 새 Lv4는 대화인데 현재 데이터는 한 줄짜리라 **0**. → 단어 수 레벨은 폐기하고 §5·§6 후보로 새 Lv를 채워야 해요.

## 5. 부족한 곳 (새 레벨 × 말하기 기능)

셀은 `현재(a) 보유 / 자막 후보(§6, 3~9단어)` 개수예요. Lv3 후보는 §6-C(7~12단어)를, Lv4 후보는 §6-D 대화 묶음을 따로 셌어요.

| 기능 | Lv1 | Lv2 | Lv3 | Lv4 | 판단 |
|---|---|---|---|---|---|
| 도움 요청·주기 | 1 / 2 | 1 / 5 | 0 / 0 | 0 / – | 현재 (a) 2문장뿐(Mikey, wake up. / Just leave this to me.). **부족** — 자막에도 직접 "Help me"는 없음(자막에 help 줄이 드묾). 대화형(Q→도움 제안)으로 보충 |
| 허락 구하기 | 0 / 0 | 0 / 1 | 0 / 0 | 0 / – | **현재 0.** 자막 후보는 `Can we go this way?`류 1개뿐. 거의 비어 있음 — 가장 큰 공백 |
| 느낌 말하기 | 4 / 5 | 3 / 6 | 1 / 0 | 0 / – | Lv1~2는 충분. 이유 붙인 Lv3(because/so) 없음 |
| 좋아하는·필요한 것 | 0 / 0 | 0 / 5 | 0 / 0 | 0 / – | **현재 (a) 0.** 후보도 I want/We need/I hate 정도뿐. like/love/favorite 는 자막에 거의 없음(게임 실황) |
| 물건·장소 묘사 | 0 / 6 | 7 / 9 | 1 / 0 | 0 / – | 충분(There's a ~ here 문형 풍부). 형용사 묘사는 약함 |
| 일어난 일 | 2 / 8 | 2 / 10 | 0 / 0 | 0 / – | 충분(found/did it/got). 과거 서술(because 연결)은 부족 |
| 질문하기 | 2 / 6 | 1 / 12 | 0 / 0 | 0 / – | 후보로 충분(What/Where/Can we/Is there). 현재 데이터는 적음 |
| 친구에게 제안 | 4 / 13 | 3 / 8 | 1 / 0 | 0 / – | Let's ~ 풍부. How about/Shall we/Want to 같은 변화는 부족 |
| 기타(칭찬·주의·반응) | 3 / 1 | 1 / 1 | 0 / 0 | 0 / – | 칭찬·주의 조금 있음 |
| 이유·연결(Lv3) 전용 | – | – | 3 / 9 | – | 현재 (a) 3개(`bk80`,`bk90`,`tn103`) + 자막 Lv3 보충 9개(§6-C). because 가 들어간 쉬운 줄은 자막에 거의 없고 so/but/and 중심 |
| 짧은 대화(Lv4) 전용 | – | – | – | 0 / 19 | 현재 0. 자막에서 이어지는 2~4줄 묶음 19개(§6-D) |

**공백 정리**: ①허락 구하기(May I / Can I) 거의 없음 ②도움 요청(Help me / Can you help me) 없음 ③좋아하는 것(I like/love) 없음 — 게임 실황 자막의 한계라서, 이 3개는 **자막에 없으면 억지로 만들지 말고 "빈 칸으로 두고" 변형 연습(§7)으로 채우거나 다른 영상(자막 재검색)에서 채우는 걸 권해요.** ④Lv3 이유 연결은 so/but 위주로 확보 가능(9개) ⑤Lv4 대화는 자막 줄 연결로 19개 확보(화자 확인 필요).

## 6. 자막에서 찾은 말하기 후보 (시간 없음)

출처 표기 `BK#n` = BACKROOMS 자막 n번째 문장, `TN#n` = TUNNEL n번째(타임스탬프는 일부러 뺌). `1k`/`2k`/`5k` = 상위 1천/2천/5천 단어 비율(%), `D` = Dolch 비율(%). 전부 3~9단어, 상위 5천 안 100%.

### 6-A. 후보 98개

| # | 문장 | 한국어 | 기능 | 새Lv | 단어 | 1k | 2k | D | 출처 |
|---|---|---|---|---|---|---|---|---|---|
| 1★ | Can we go this way? | 이쪽으로 가도 돼? | 허락 구하기 | 2 | 5 | 100 | 100 | 100 | BK#463 |
| 2★ | Can we get out? | 우리 나갈 수 있어? | 질문하기 | 2 | 4 | 100 | 100 | 100 | BK#568 |
| 3 | Can we make that? | 우리 저거 해낼 수 있을까? | 질문하기 | 2 | 4 | 100 | 100 | 100 | BK#896 |
| 4 | Can we even do that? | 우리 그거 할 수 있을까? | 질문하기 | 2 | 5 | 100 | 100 | 80 | BK#1323 |
| 5★ | Let me get it right this time. | 이번엔 내가 제대로 할게. | 도움·허락(Let me) | 2 | 7 | 100 | 100 | 100 | TN#268 |
| 6 | Please work. | 제발 되어라. | 느낌 말하기 | 1 | 2 | 100 | 100 | 100 | BK#740 |
| 7 | I'll let you handle this one. | 이건 네가 해 봐. | 친구에게 제안 | 2 | 6 | 83 | 100 | 67 | BK#110 |
| 8 | Just do what I do. | 내가 하는 대로 해. | 도움 요청·지시 | 2 | 5 | 100 | 100 | 80 | BK#229 |
| 9 | Just leave this to me. | 이건 나한테 맡겨. | 도움·제안 | 2 | 5 | 100 | 100 | 80 | TN#132 |
| 10★ | I hate this place. | 나 이 곳 싫어. | 좋아하는 것·싫은 것 | 2 | 4 | 100 | 100 | 25 | BK#1216 |
| 11★ | I want to get out of here. | 여기서 나가고 싶어. | 필요·원하는 것 | 2 | 7 | 100 | 100 | 86 | BK#560 |
| 12★ | It's really dark in here. | 여기 정말 어두워. | 느낌·장소 묘사 | 2 | 5 | 100 | 100 | 60 | BK#89 |
| 13★ | This is too hard. | 이거 너무 어려워. | 느낌 말하기 | 2 | 4 | 100 | 100 | 75 | BK#486 |
| 14★ | This is easy. | 이거 쉬운데. | 느낌 말하기 | 1 | 3 | 100 | 100 | 67 | BK#237 |
| 15 | That was hard. | 그거 어려웠어. | 일어난 일 | 1 | 3 | 100 | 100 | 67 | BK#534 |
| 16 | That was easy. | 그거 쉬웠어. | 일어난 일 | 1 | 3 | 100 | 100 | 67 | BK#713 |
| 17 | But it looks so fun. | 근데 엄청 재밌어 보여. | 느낌 말하기 | 2 | 5 | 100 | 100 | 60 | BK#1019 |
| 18 | This place looks huge. | 여기 엄청 커 보여. | 장소 묘사 | 2 | 4 | 100 | 100 | 25 | BK#20 |
| 19 | It's so dark up ahead. | 앞이 너무 어두워. | 장소 묘사 | 2 | 5 | 80 | 100 | 60 | BK#910 |
| 20 | That was close. | 아슬아슬했어. | 일어난 일 | 1 | 3 | 100 | 100 | 67 | BK#287 |
| 21 | We're safe. | 우리 안전해. | 느낌 말하기 | 1 | 2 | 100 | 100 | 50 | BK#243 |
| 22 | I'm scared. | 나 무서워. | 느낌 말하기 | 1 | 2 | 50 | 50 | 0 | BK#286 |
| 23 | This is going well. | 잘 되고 있어. | 일어난 일 | 2 | 4 | 100 | 100 | 100 | BK#519 |
| 24 | You're doing great. | 너 잘하고 있어. | 칭찬하기 | 2 | 3 | 100 | 100 | 33 | BK#238 |
| 25 | Nice job, Mikey. | 잘했어, 마이키. | 칭찬하기 | 1 | 2 | 100 | 100 | 0 | BK#512 |
| 26 | Oh, that's great. | 아, 그거 잘됐다. | 느낌 말하기 | 1 | 3 | 100 | 100 | 33 | TN#116 |
| 27 | We'll be fine. | 우린 괜찮을 거야. | 느낌 말하기 | 2 | 3 | 100 | 100 | 67 | TN#237 |
| 28 | I'm sure we're fine. | 우린 괜찮을 거라고 확신해. | 느낌 말하기 | 2 | 4 | 100 | 100 | 25 | TN#293 |
| 29 | I hope it works. | 잘 되면 좋겠다. | 느낌 말하기 | 2 | 4 | 100 | 100 | 25 | BK#729 |
| 30 | Do we need to find the key? | 우리 열쇠를 찾아야 해? | 필요한 것 말하기 | 2 | 7 | 100 | 100 | 71 | BK#696 |
| 31 | We need to get out of here. | 우린 여기서 나가야 해. | 필요한 것 말하기 | 2 | 7 | 100 | 100 | 86 | BK#688 |
| 32 | We need to stop the monster. | 우린 괴물을 막아야 해. | 필요한 것 말하기 | 2 | 6 | 83 | 83 | 67 | BK#1209 |
| 33★ | There's a table. | 테이블이 있어. | 물건·장소 묘사 | 1 | 3 | 100 | 100 | 100 | BK#841 |
| 34 | There's a key. | 열쇠가 있어. | 물건·장소 묘사 | 1 | 3 | 100 | 100 | 67 | BK#842 |
| 35 | There's a door. | 문이 있어. | 물건·장소 묘사 | 1 | 3 | 100 | 100 | 100 | BK#878 |
| 36 | There's a light. | 불빛이 있어. | 물건·장소 묘사 | 1 | 3 | 100 | 100 | 100 | BK#654 |
| 37★ | There's a door over here. | 저기 문이 있어. | 물건·장소 묘사 | 2 | 5 | 100 | 100 | 100 | BK#1000 |
| 38★ | Oh, there's something over here. | 저기 뭔가 있어. | 물건·장소 묘사 | 2 | 5 | 100 | 100 | 60 | BK#748 |
| 39 | There's another poster here. | 여기 포스터가 또 있어. | 물건·장소 묘사 | 2 | 4 | 100 | 100 | 50 | BK#1052 |
| 40 | This book is full of numbers. | 이 책은 숫자로 가득해. | 물건·장소 묘사 | 2 | 6 | 100 | 100 | 67 | BK#580 |
| 41 | It's a new room. | 새로운 방이야. | 물건·장소 묘사 | 1 | 4 | 100 | 100 | 75 | BK#562 |
| 42 | It's a dead end. | 막다른 길이야. | 물건·장소 묘사 | 1 | 4 | 100 | 100 | 50 | BK#551 |
| 43★ | There's actually a train in here. | 여기 안에 기차가 있어. | 물건·장소 묘사 | 2 | 6 | 83 | 100 | 67 | TN#212 |
| 44 | Oh, JJ, there's something red over there. | 오, JJ, 저기 빨간 게 있어. | 물건·장소 묘사 | 2 | 6 | 100 | 100 | 67 | BK#92 |
| 45 | There are different colors on it. | 거기에 여러 색깔이 있어. | 물건·장소 묘사 | 2 | 6 | 83 | 100 | 67 | BK#751 |
| 46 | Yes, I did it. | 응, 내가 해냈어! | 일어난 일 | 1 | 4 | 100 | 100 | 75 | BK#899 |
| 47★ | We did it. | 우리가 해냈어. | 일어난 일 | 1 | 3 | 100 | 100 | 100 | BK#167 |
| 48 | We both made it. | 우리 둘 다 해냈어. | 일어난 일 | 2 | 4 | 100 | 100 | 100 | BK#904 |
| 49 | Okay, we're back. | 좋아, 우리 돌아왔어. | 일어난 일 | 2 | 3 | 100 | 100 | 67 | BK#938 |
| 50★ | Oh, we found the first key. | 오, 첫 번째 열쇠를 찾았어. | 일어난 일 | 2 | 6 | 100 | 100 | 67 | BK#266 |
| 51 | We got the second key. | 두 번째 열쇠를 얻었어. | 일어난 일 | 2 | 5 | 100 | 100 | 60 | BK#278 |
| 52 | I found one. | 하나 찾았어. | 일어난 일 | 1 | 3 | 100 | 100 | 67 | BK#341 |
| 53★ | I found it. | 찾았어. | 일어난 일 | 1 | 3 | 100 | 100 | 67 | BK#162 |
| 54 | It got me. | 그게 날 잡았어. | 일어난 일 | 1 | 3 | 100 | 100 | 100 | BK#47 |
| 55 | A normal Thomas showed up. | 보통 토마스가 나타났어. | 일어난 일 | 2 | 4 | 75 | 100 | 50 | TN#322 |
| 56 | Our security system kept us safe. | 우리 보안 시스템이 우릴 지켜 줬어. | 일어난 일 | 2 | 6 | 83 | 100 | 33 | TN#115 |
| 57 | It got so red. | 엄청 빨개졌어. | 일어난 일 | 2 | 4 | 100 | 100 | 100 | BK#978 |
| 58 | I thought we were done. | 난 다 끝난 줄 알았어. | 일어난 일 | 2 | 5 | 100 | 100 | 60 | BK#301 |
| 59 | I thought we'd left. | 우리 떠난 줄 알았는데. | 일어난 일 | 2 | 4 | 100 | 100 | 25 | BK#627 |
| 60★ | What's going on? | 무슨 일이야? | 질문하기 | 1 | 3 | 100 | 100 | 100 | BK#30 |
| 61★ | Where do we go? | 우리 어디로 가? | 질문하기 | 1 | 4 | 100 | 100 | 100 | BK#39 |
| 62★ | What do we do? | 우린 뭘 해야 해? | 질문하기 | 1 | 4 | 100 | 100 | 100 | BK#129 |
| 63★ | What does that mean? | 그게 무슨 뜻이야? | 질문하기 | 2 | 4 | 100 | 100 | 75 | BK#214 |
| 64 | Where should I play first? | 나 어디서 먼저 놀까? | 질문하기 | 2 | 5 | 100 | 100 | 60 | BK#1029 |
| 65 | Where should we go from here? | 여기서 어디로 갈까? | 질문하기 | 2 | 6 | 100 | 100 | 83 | BK#825 |
| 66★ | What's this room for? | 이 방은 뭐에 쓰는 거야? | 질문하기 | 2 | 4 | 100 | 100 | 75 | BK#776 |
| 67 | Are there any around here? | 이 근처에 있어? | 질문하기 | 2 | 5 | 100 | 100 | 100 | BK#516 |
| 68 | Any on your side? | 네 쪽에 있어? | 질문하기 | 1 | 4 | 100 | 100 | 75 | BK#524 |
| 69★ | Is there something in here? | 여기 안에 뭐 있어? | 질문하기 | 2 | 5 | 100 | 100 | 80 | BK#754 |
| 70 | See anything interesting? | 뭐 재밌는 거 보여? | 질문하기 | 2 | 3 | 100 | 100 | 33 | BK#1011 |
| 71 | What happened here? | 여기서 무슨 일이 있었어? | 질문하기 | 2 | 3 | 100 | 100 | 67 | TN#14 |
| 72 | Where is it going? | 그게 어디로 가고 있어? | 질문하기 | 2 | 4 | 100 | 100 | 100 | TN#108 |
| 73 | What about the next one? | 다음 건 어때? | 질문하기 | 1 | 5 | 100 | 100 | 80 | TN#103 |
| 74 | Which way? | 어느 쪽? | 질문하기 | 1 | 2 | 100 | 100 | 100 | BK#661 |
| 75★ | Let's get out of here. | 여기서 나가자. | 친구에게 제안 | 1 | 5 | 100 | 100 | 100 | BK#18 |
| 76★ | Let's check this way. | 이쪽을 살펴보자. | 친구에게 제안 | 1 | 4 | 100 | 100 | 75 | BK#114 |
| 77 | I'll follow you. | 내가 따라갈게. | 친구에게 제안 | 1 | 3 | 100 | 100 | 33 | BK#115 |
| 78 | Let's find the others. | 다른 애들을 찾아보자. | 친구에게 제안 | 2 | 4 | 100 | 100 | 75 | BK#113 |
| 79 | Let's take a look. | 한번 보자. | 친구에게 제안 | 1 | 4 | 100 | 100 | 100 | BK#282 |
| 80★ | Let's go inside. | 안으로 들어가자. | 친구에게 제안 | 1 | 3 | 100 | 100 | 67 | BK#1111 |
| 81★ | Let's take it with us. | 그거 가져가자. | 친구에게 제안 | 2 | 5 | 100 | 100 | 100 | BK#844 |
| 82★ | Let's do our best. | 최선을 다해 보자. | 친구에게 제안 | 2 | 4 | 100 | 100 | 100 | BK#897 |
| 83 | Let's do this. | 해 보자. | 친구에게 제안 | 1 | 3 | 100 | 100 | 100 | BK#890 |
| 84 | Let's go slowly this time. | 이번엔 천천히 가자. | 친구에게 제안 | 2 | 5 | 80 | 100 | 80 | BK#362 |
| 85 | Okay, let's get away from it. | 좋아, 여기서 멀어지자. | 친구에게 제안 | 2 | 6 | 100 | 100 | 83 | BK#1087 |
| 86 | Let's head back. | 다시 돌아가자. | 친구에게 제안 | 1 | 3 | 100 | 100 | 100 | BK#1280 |
| 87 | Let's set it up here. | 여기에 설치하자. | 친구에게 제안 | 2 | 5 | 100 | 100 | 80 | BK#1325 |
| 88★ | Let's go home, JJ. | 집에 가자, JJ. | 친구에게 제안 | 1 | 3 | 100 | 100 | 100 | TN#43 |
| 89 | Let's go home and get some sleep. | 집에 가서 자자. | 친구에게 제안 | 2 | 7 | 100 | 100 | 100 | TN#50 |
| 90★ | Let's build it. | 그걸 만들자. | 친구에게 제안 | 1 | 3 | 100 | 100 | 67 | TN#182 |
| 91 | Go for it. | 해 봐. | 친구에게 제안 | 1 | 3 | 100 | 100 | 100 | TN#259 |
| 92 | Follow me, you two. | 날 따라와, 둘 다. | 친구에게 제안 | 1 | 4 | 100 | 100 | 75 | TN#211 |
| 93★ | Watch your step. | 발 조심해. | 도움·주의 주기 | 1 | 3 | 100 | 100 | 67 | BK#893 |
| 94 | Mikey, don't run. | 마이키, 뛰지 마. | 도움·주의 주기 | 1 | 2 | 100 | 100 | 100 | BK#354 |
| 95★ | Don't get too close to it. | 그거에 너무 가까이 가지 마. | 도움·주의 주기 | 2 | 6 | 100 | 100 | 83 | BK#1066 |
| 96 | Don't fall off this time. | 이번엔 떨어지지 마. | 도움·주의 주기 | 2 | 5 | 100 | 100 | 100 | BK#873 |
| 97 | Check this out. | 이거 봐. | 친구에게 제안 | 1 | 3 | 100 | 100 | 67 | BK#119 |
| 98 | Look over here. | 여기 봐. | 친구에게 제안 | 1 | 3 | 100 | 100 | 100 | BK#1097 |

★ = 상위 30(기능별로 고르게, 말하기 쉬운 순서로 고른 것).

### 6-B. Lv1 반응 표현 (1~2단어, 자막 빈도순)

All right. / Huh? / Let's go. / Okay. / Let's see. / Oh, yeah. / You're right. / Oh, no. / This way. / Got it. / What's this? / Look, Mikey. / Be careful. / Nice. / No way. / Sounds good. / Good job. / Come on. / Watch out. / Hold on. / I'm scared. *(두 자막에서 자주 나온 순, 전부 자막 그대로)*

### 6-C. Lv3 보충(이유·연결, 7~12단어)

| 문장 | 한국어 | 연결어 | 단어 | 1k | 출처 |
|---|---|---|---|---|---|
| Just get a running start, and here we go. | 달리기 시작하고, 자 간다! | and | 9 | 100 | BK#203 |
| I'm great at this kind of thing, so this will be easy. | 난 이런 거 잘해서, 이건 쉬울 거야. | so | 12 | 100 | BK#117 |
| It was fast, so let's try to avoid it from now on. | 그게 빨랐으니까, 이제부터 피하자. | so | 12 | 92 | BK#53 |
| Yeah, let's both do our best so we don't fall down there. | 같이 최선을 다하자, 그래야 안 떨어져. | so | 12 | 100 | BK#807 |
| We should be okay if we keep following the sign. | 표지판만 따라가면 괜찮을 거야. | if | 10 | 100 | BK#660 |
| Well, let's go home and sleep, Mikey. | 자, 집에 가서 자자, 마이키. | and | 6 | 100 | TN#36 |
| But where do we get a train? | 근데 기차는 어디서 구해? | but | 7 | 86 | TN#209 |
| But this train is broken, so we can't use it. | 근데 이 기차는 고장 났어, 그래서 못 써. | but / so | 10 | 80 | TN#215 |
| But I don't think we'll need it. | 근데 그건 필요 없을 것 같아. | but | 7 | 100 | TN#225 |

### 6-D. 짧은 대화 후보 (자막에서 이어지는 실제 줄, 19묶음)

화자는 자막에 표시가 없어요. 아래는 **연속된 자막 줄이며, 서로 다른 사람이 말했다고 "추정"**한 것입니다(앱에 넣기 전에 영상으로 확인 필요).

| # | 줄 | 한국어 | 유형 | 출처 |
|---|---|---|---|---|
| 1 | Do we need to find the key? ⏎ I think so. | 열쇠를 찾아야 해? / 그런 것 같아. | 필요 질문→대답 | BK#696 |
| 2 | So, do we go up? ⏎ Yeah, it leads up. ⏎ Oh, it keeps going higher up. | 그럼 위로 올라가? / 응, 위로 이어져. / 어, 계속 더 높이 올라가네. | 질문→대답→느낌 | BK#838 |
| 3 | Can we make that? ⏎ Let's do our best. | 우리 저거 건널 수 있을까? / 최선을 다해 보자. | 질문→제안 | BK#896 |
| 4 | What is that? ⏎ I'm not sure. ⏎ Let's just go. ⏎ Okay, come on. | 저게 뭐야? / 잘 모르겠어. / 그냥 가 보자. / 좋아, 가자. | 질문→대답→제안 | BK#394 |
| 5 | Oh, should we go up? ⏎ Up we go. | 위로 올라갈까? / 올라가 보자. | 제안 질문→대답 | BK#554 |
| 6 | Oh, should we go that way? ⏎ Yeah, nothing seems out of place yet. | 이쪽으로 갈까? / 응, 아직 이상한 건 없어. | 제안 질문→대답 | BK#24 |
| 7 | Any on your side? ⏎ There's nothing over here. | 네 쪽에 있어? / 여기엔 아무것도 없어. | 질문→대답 | BK#524 |
| 8 | What did I do wrong? ⏎ Just do what I do. | 내가 뭘 잘못했지? / 나 하는 대로 해. | 도움 요청→대답 | BK#228 |
| 9 | Are we safe? ⏎ We're safe. | 우리 안전해? / 우린 안전해. | 질문→대답 | BK#242 |
| 10 | Oh, what's this? ⏎ It's a new room. | 어, 이게 뭐지? / 새로운 방이야. | 질문→대답 | BK#561 |
| 11 | Where are they? ⏎ Oh, here's the first one. | 그것들 어디 있어? / 어, 첫 번째가 여기 있네. | 질문→대답 | BK#493 |
| 12 | Wait, don't we have cameras? ⏎ That's right. | 잠깐, 우리 카메라 있지 않아? / 맞아. | 질문→대답 | BK#1003 |
| 13 | Can we even do that? ⏎ Let's set up a trap and find out. ⏎ Let's set it up here. | 우리가 그걸 할 수 있을까? / 덫을 놓고 알아보자. / 여기에 설치하자. | 질문→제안 | BK#1323 |
| 14 | Are we going the right way? ⏎ It looks like this is the exit. ⏎ Okay, let's move on. | 우리 맞는 길로 가고 있어? / 여기가 출구 같아. / 좋아, 계속 가자. | 질문→대답→제안 | BK#373 |
| 15 | Isn't that it? ⏎ Let's see. ⏎ Let's head in. | 저거 아닌가? / 어디 보자. / 들어가 보자. | 질문→대답→제안 | BK#365 |
| 16 | Where is it going? ⏎ It's headed in that direction. | 그게 어디로 가고 있어? / 저쪽으로 가고 있어. | 질문→대답 | TN#108 |
| 17 | What kind of security should we build? ⏎ I'm not sure. ⏎ Just leave this to me. | 우리 어떤 보안을 만들까? / 잘 모르겠어. / 이건 나한테 맡겨. | 질문→대답→제안 | TN#130 |
| 18 | What are we supposed to do? ⏎ We're in trouble. ⏎ Oh, I know. ⏎ Let's check the village's security cameras. | 우린 어떻게 해야 하지? / 우린 곤란해. / 아, 알았다. / 마을 보안 카메라를 확인하자. | 질문→대답→제안 | TN#90 |
| 19 | Is it headed toward our house? ⏎ Oh, no. | 그게 우리 집으로 가고 있어? / 오, 안 돼. | 질문→대답 | TN#112 |

## 7. 연습용 변형 (말하기 연습 전용 — 자막 구조에서 단어만 바꾸기)

원문은 자막 그대로고, 변형 문장은 **연습 문제용 예시**예요(자막에 없음 → 학습 문장 목록·퀴즈 정답에는 넣지 말고 "바꿔 말하기" 칸에만 쓰기).

| # | 문장 틀(slot) | 자막 근거 | 변형 예 | 좋은 점 |
|---|---|---|---|---|
| 1 | There's a ___ here / over here. | `There's a door over here.` `There's a table.` `There's a key.` (BK 다수) | There's a cat here. There's a ball over here. | 가장 많이 나오는 문형, 명사만 바꾸면 됨 |
| 2 | There's a ___ in here / in the ___. | `There's actually a train in here.` (TN#212) `There's a monster in this one` (BK) | There is a cat in the house. There's a toy in the box. | in + 장소 연습; 예시로 준 monster/tunnel 문장과 같은 틀 |
| 3 | Let's ___ (+ 장소/방향). | `Let's go inside.` `Let's check this way.` `Let's head back.` `Let's go home, JJ.` | Let's go outside. Let's play here. Let's go to the park. | 친구에게 제안, 동사·장소만 교체 |
| 4 | I found ___ / We found the ___ ___. | `I found it.` `We found the first key.` `We got the second key.` | I found my shoe. We found the second toy. | 일어난 일 말하기, 서수 연습 |
| 5 | Can we ___? | `Can we go this way?` `Can we get out?` `Can we even do that?` | Can we play now? Can we go home? | 허락 구하기 공백을 메움(자막엔 Can we만 있음) |
| 6 | I want to ___. | `I want to get out of here.` | I want to go home. I want to eat. | 원하는 것 말하기 공백을 메움 |
| 7 | Where do/should we ___? | `Where do we go?` `Where should we go from here?` `Where should I play first?` | Where do we sit? Where should I put it? | 질문 틀, 동사만 교체 |
| 8 | What's this/that ___ for? | `What's this?` `What's this room for?` `What does that mean?` | What's this box for? What's that? | 사물 이름 묻기 |
| 9 | It's so/too + 형용사. / That was + 형용사. | `It's so dark up ahead.` `This is too hard.` `That was easy.` `That was close.` | It's so cold. This is too big. That was fun. | 느낌 말하기, 형용사만 교체 |
| 10 | Don't + 동사 (+ 이름). | `Mikey, don't run.` `Don't fall off this time.` `Don't get too close to it.` | Don't touch it. Mom, don't go. | 주의 주기, 안전 표현 |
| 11 | I hope ___ (works). | `I hope it works.` `I hope this works.` `I hope we can get out of here safely.` | I hope it's fun. I hope we win. | 바람 표현 → Lv3 연결로 확장 |
| 12 | We need to ___. | `We need to get out of here.` `We need to stop the monster.` | We need to find the cat. We need to clean up. | 필요한 것 말하기 |
| 13 | Is there ___ in here? / Are there any ___? | `Is there something in here?` `Are there any around here?` | Is there a cat in here? Are there any more? | 질문 + 있다/없다 |
| 14 | Oh, ___, there's something red over there. | `Oh, JJ, there's something red over there.` | Oh, Mom, there's something blue over there. | 이름 부르기 + 색 묘사 |
| 15 | ___, but ___. / ___, so ___. (Lv3) | `There's a door here, but it's locked.` `It was fast, so let's try to avoid it.` | There's a cake, but it's too hot. It's cold, so let's go inside. | 이유·연결 연습의 기본틀 |

**변형 연습 예(문장 → 바꿔 말하기)**

- There's a monster in this one. (BK) → There's a cat in this box.
- There's actually a train in here. (TN#212) → There's a cat in the house.
- We found the first key. (BK#266) → We found the first star.
- Where should we go from here? (BK#825) → Where should we sit?
- It's so dark up ahead. (BK#910) → It's so cold outside.
- I want to get out of here. (BK#560) → I want to go home.

## 8. BACKROOMS 7일 역할극 대사 초안 (아이=JJ, 컴퓨터=Mikey)

규칙: 장면마다 자막의 **실제 줄**을 영상 순서대로 이어 붙였고, 바로 앞 줄과 사이에 자막 줄을 건너뛴 곳은 `…`로 표시했어요(건너뛴 줄은 긴 줄·잡음·말 끊김). 자막에는 화자가 없어서 `>>`(화자 바뀜 힌트)와 이름 부르기("Mikey, …"는 말하는 사람이 JJ)로 JJ/Mikey를 추정했고, **확신도**를 표시했어요: **높음**=이름 호칭으로 확정, **중간**=`>>` 교대로 추정, **낮음**=`>>` 없는 줄·교대가 어긋남. JJ(아이) 줄은 말하기 쉬운 순서로 난이도 ①(1~3단어) ②(4~6단어) ③(7단어↑ 또는 문형이 복잡)를 붙였어요. "탈출" 장면은 영상 전체 탈출이 아니라 **한 스테이지 탈출**(영상 끝에서는 게임을 못 깼어요).

### 장면 1 · 도착·이곳이 어디지 (스테이지 1)

| 줄 | 화자 | 문장 | 확신도 | JJ 난이도 | 자막 줄 |
|---|---|---|---|---|---|
| 1 | JJ | What's this? | 중간 | ① | BK#11 |
| 2 | JJ | There's a drawing of a ladder here. | 중간 | ③ | BK#12 |
| 3 | Mikey | And look, there's also a monster here on the left. | 중간 | (컴퓨터) | BK#14 … |
| 4 | JJ | A monster? | 중간 | ① | BK#15 |
| 5 | JJ | Oh, no. | 중간 | ① | BK#17 … |
| 6 | Mikey | This place looks huge. | 중간 | (컴퓨터) | BK#20 … |
| 7 | JJ | It's like a maze in here. | 중간 | ② | BK#21 |

변형 연습: ① `There's a drawing of a ladder here.`(ladder 는 5천 밖 — 그림에 맞는 다른 물건으로 교체) → There's a ___ here. ② What's this? → What's this ___ for?

### 장면 2 · 괴물이 쫓아옴

| 줄 | 화자 | 문장 | 확신도 | JJ 난이도 | 자막 줄 |
|---|---|---|---|---|---|
| 1 | JJ | Mikey, there's a monster. | 높음 | ② | BK#126 |
| 2 | Mikey | Oh, no! | 중간 | (컴퓨터) | BK#128 … |
| 3 | Mikey | What do we do? | 중간 | (컴퓨터) | BK#129 |
| 4 | JJ | No, no, run for it. | 낮음 | ② | BK#144 … |
| 5 | Mikey | It's chasing us. | 낮음 | (컴퓨터) | BK#146 … |
| 6 | JJ | Let's run over to this side. | 낮음 | ② | BK#150 … |

변형 연습: ① Let's run over to this side. → Let's go over to the ___. ② What do we do? → What do we ___?

### 장면 3 · 숨기·조용히

| 줄 | 화자 | 문장 | 확신도 | JJ 난이도 | 자막 줄 |
|---|---|---|---|---|---|
| 1 | JJ | Oh no, Mikey, don't move. | 높음 | ② | BK#220 |
| 2 | Mikey | What do you mean? | 중간 | (컴퓨터) | BK#221 |
| 3 | JJ | No, Mikey, stop. | 높음 | ① | BK#223 … |
| 4 | Mikey | I died. | 높음 | (컴퓨터) | BK#227 … |
| 5 | Mikey | What did I do wrong? | 높음 | (컴퓨터) | BK#228 |
| 6 | JJ | Just do what I do. | 중간 | ② | BK#229 |
| 7 | Mikey | Oh, you're right. | 중간 | (컴퓨터) | BK#231 … |

변형 연습: ① Don't move. / Mikey, don't run. → Don't ___, Mikey. ② Just do what I do. → Do what I ___.

### 장면 4 · 열쇠·힌트 찾기

| 줄 | 화자 | 문장 | 확신도 | JJ 난이도 | 자막 줄 |
|---|---|---|---|---|---|
| 1 | Mikey | Okay, it's safe. | 낮음 | (컴퓨터) | BK#265 |
| 2 | Mikey | Oh, we found the first key. | 낮음 | (컴퓨터) | BK#266 |
| 3 | JJ | Oh, sweet. | 중간 | ① | BK#267 |
| 4 | Mikey | Let's go find the other two. | 중간 | (컴퓨터) | BK#269 … |
| 5 | JJ | We got the second key. | 낮음 | ② | BK#278 … |
| 6 | Mikey | Now we have all of the keys. | 낮음 | (컴퓨터) | BK#290 … |

변형 연습: ① We found the first key. → We found the first ___. ② Let's go find the other two. → Let's go find the ___.

### 장면 5 · 잠긴 문·퍼즐

| 줄 | 화자 | 문장 | 확신도 | JJ 난이도 | 자막 줄 |
|---|---|---|---|---|---|
| 1 | JJ | Let's head to a door. | 중간 | ② | BK#736 |
| 2 | Mikey | Over here? | 중간 | (컴퓨터) | BK#737 |
| 3 | JJ | There's a lock on it. | 중간 | ② | BK#738 |
| 4 | Mikey | Let's try. | 중간 | (컴퓨터) | BK#739 |
| 5 | JJ | Please work. | 중간 | ① | BK#740 |
| 6 | Mikey | I hope this works. | 중간 | (컴퓨터) | BK#741 |
| 7 | Mikey | Oh, we got it. | 낮음 | (컴퓨터) | BK#742 |

변형 연습: ① There's a lock on it. → There's a ___ on it. ② I hope this works. → I hope ___.

### 장면 6 · 탈출 (한 스테이지)

| 줄 | 화자 | 문장 | 확신도 | JJ 난이도 | 자막 줄 |
|---|---|---|---|---|---|
| 1 | JJ | One to go. | 중간 | ① | BK#159 |
| 2 | Mikey | Yes, we've got this. | 중간 | (컴퓨터) | BK#160 |
| 3 | Mikey | I found it. | 중간 | (컴퓨터) | BK#162 … |
| 4 | JJ | Oh, it's open. | 중간 | ① | BK#166 … |
| 5 | Mikey | We did it. | 중간 | (컴퓨터) | BK#167 |
| 6 | JJ | Let's go. | 중간 | ① | BK#168 |
| 7 | Mikey | Now we can escape. | 중간 | (컴퓨터) | BK#169 |

변형 연습: ① Now we can escape. → Now we can ___. ② Let's go. / We did it. (그대로 반응 연습)

합계 **40줄** (JJ 줄 19개). JJ 줄을 쉬운 순으로 보면: ①9개, ②9개, ③1개.

**주의**: (1) 장면 2·4는 화자 확신도가 낮은 줄이 많아 영상으로 확인해야 해요. (2) `ladder`(5천 밖)와 monster(3천대) 외에는 모두 상위 2천 안의 쉬운 단어예요. (3) `…` 표시 줄은 영상에서 몇 초씩 떨어져 있어서, 역할극에서는 "한 장면 = 한 상황"으로 이어 읽히게 쓴 것이고 실제 한 호흡의 대화는 아니에요. (4) JJ/Mikey 역할은 아이 연습용으로 배정한 것이라 영상 속 실제 화자와 다를 수 있어요.

## 9. 다음 작업(교재 재구성) 제안

- **레벨 정의 교체**: 단어 수 기준(Lv1 3~6 … Lv4 15+)을 버리고 말하기 능력 기준으로 재분류(Lv1 반응·짧은 말 / Lv2 한 문장 / Lv3 이유·연결 / Lv4 짧은 대화). 현재 (a) 37문장을 새 Lv에 배정해 바탕으로 쓰기.
- **(c) 25문장은 교재에서 제거**, **(b) 60문장은 "알아듣기" 탭(듣고 뜻 고르기, 말하기·받아쓰기 제외)으로 분리** — 영상 이해에는 도움이 되지만 말하기 목표(7살 수준)와 분리해요.
- **후보 98개 중 상위 30 + 기능별 공백**(허락·도움·좋아하는 것)을 먼저 반영하고, 자막에 없는 기능은 억지로 만들지 말고 변형 연습·다른 영상 자막에서 보충.
- **Lv4(대화)**는 §6-D 19묶음 + §8 장면 6개로 시작: 화자 확인(영상 보며) → 2~4턴 역할극(아이 JJ / 컴퓨터 Mikey) 화면 설계.
- **변형 연습 카드**(§7 15개 틀)는 학습 문장 목록과 분리된 "바꿔 말하기" 전용 데이터로 두기(자막에 없는 문장이 정답/학습 기록 id에 섞이지 않게).
- **학습 기록 호환**: 기존 id(`bk57`…`tn109`)는 유지하고, 새 후보는 새 id를 부여. 빠지는 문장의 별/기록은 `ID_ALIAS`로 비슷한 새 문장에 이어 받기.
- **보강 점검**: wordfreq 외에 Fry 목록/어린이 말뭉치(CHILDES 등)가 있으면 재점검, 그림 필요한 문장(현재 art 있는 문장) 중 (c)로 빠지는 씬은 그림 재사용 가능한지 확인.

## 부록. 122문장 전체 표 (현재 레벨·지표·판정)

`1k/2k/5k` = 상위 1천/2천/5천 단어 비율(%), `D` = Dolch 비율(%), `어려움` = 5천 밖 단어.

| id | 현재Lv | 문장 | 단어 | 1k | 2k | 5k | D | 어려움 | 판정 | 새Lv | 이유 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| bk57 | 1 | The monster is outlined in red. | 6 | 67 | 67 | 83 | 67 | outlined | b | - | outlined(어려운 단어)·수동 설명 문장 |
| bk58 | 1 | It knows we're here. | 4 | 100 | 100 | 100 | 75 |  | a | 1 | 짧고 쉬움, 7살이 말할 만한 놀람 표현 |
| bk59 | 1 | No, no, run for it. | 5 | 100 | 100 | 100 | 100 |  | a | 1 | 짧은 외침, 전부 기초 단어 |
| bk07 | 1 | Let's get out of here. | 5 | 100 | 100 | 100 | 100 |  | a | 1 | Let's 제안, 기초 단어 |
| bk60 | 1 | Is that the exit? | 4 | 75 | 75 | 100 | 75 |  | a | 1 | 짧은 질문(exit는 게임 단어지만 쉬움) |
| bk61 | 1 | Let's check this way. | 4 | 100 | 100 | 100 | 75 |  | a | 1 | Let's 제안, 쉬움 |
| bk62 | 1 | Wow, this staircase is never ending. | 6 | 67 | 83 | 83 | 50 | staircase | c | - | staircase·never ending: 어려운 단어+어른 감탄 |
| bk63 | 1 | Let's go further in. | 4 | 100 | 100 | 100 | 75 |  | a | 1 | Let's 제안, 쉬움 |
| bk64 | 1 | Oh, we found the first key. | 6 | 100 | 100 | 100 | 67 |  | a | 2 | 찾은 일을 한 문장으로 말하기 좋음 |
| bk65 | 1 | There are more lockers over here. | 6 | 83 | 83 | 83 | 67 | lockers | b | - | lockers(상위 5천 밖); 문형은 변형 연습에 쓸 수 있음 |
| bk66 | 1 | And here's another button. | 4 | 75 | 75 | 100 | 50 |  | a | 2 | here's another ~, 쉬움 |
| bk67 | 1 | We found the pliers. | 4 | 75 | 75 | 75 | 75 | pliers | c | - | pliers: 핵심 단어가 어려움(아이가 쓸 일 없음) |
| bk68 | 1 | This place looks huge. | 4 | 100 | 100 | 100 | 25 |  | a | 2 | looks + 형용사, 쉬움 |
| bk69 | 1 | I can barely see. | 4 | 75 | 75 | 100 | 50 |  | b | - | barely: 부사 어려움, 아이는 I can't see 로 말함 |
| bk70 | 1 | Ugh, it's so dark. | 4 | 75 | 75 | 100 | 50 |  | a | 1 | 짧은 느낌 표현 |
| bk71 | 1 | That was so loud. | 4 | 75 | 75 | 100 | 75 |  | a | 1 | 짧은 느낌 표현 |
| bk72 | 2 | Skin walkers are monsters that transform to trick you. | 9 | 44 | 56 | 89 | 44 | transform | c | - | transform·skin walkers, 설명하는 어른 말투 |
| bk73 | 2 | Yeah, let's make sure it doesn't see us. | 8 | 100 | 100 | 100 | 75 |  | a | 2 | make sure 는 약간 높지만 말할 만함 |
| bk74 | 2 | Don't let the monster hear you though. | 7 | 86 | 86 | 100 | 57 |  | a | 2 | Don't + 동사, 쉬움 |
| bk75 | 2 | It came as soon as it heard you. | 8 | 100 | 100 | 100 | 88 |  | b | - | as soon as + 과거형 서술, 이해용 |
| bk76 | 2 | There's a drawing of a ladder here. | 7 | 71 | 86 | 86 | 71 | ladder | a | 2 | There's a ~ here 문형(ladder 는 아이도 아는 단어) |
| bk77 | 2 | Maybe it's a hint on how to escape. | 8 | 75 | 75 | 88 | 62 | hint | b | - | hint·how to escape, 추측하는 어른 말투 |
| bk78 | 2 | There are even arrows drawn on the walls. | 8 | 75 | 75 | 88 | 50 | arrows | b | - | arrows drawn: 수동태+even |
| bk79 | 2 | The exit must be in this direction. | 7 | 71 | 86 | 100 | 71 |  | b | - | must be·direction, 추리 말투 |
| bk80 | 2 | Oh, there's a door here, but it's locked. | 8 | 88 | 88 | 100 | 75 |  | a | 3 | but 으로 이어 말하기, 쉬움 |
| bk81 | 2 | Let's head back to the locked gate. | 7 | 71 | 71 | 100 | 71 |  | a | 2 | Let's head back, 쉬움 |
| bk82 | 2 | It opened up a brand new path. | 7 | 71 | 86 | 100 | 57 |  | b | - | brand new path, 이해용 |
| bk83 | 2 | This purple portal must be the exit. | 7 | 57 | 57 | 86 | 57 | portal | c | - | portal: 어려운 단어(핵심) |
| bk84 | 2 | Let's start by investigating the parking lot. | 7 | 86 | 86 | 100 | 57 |  | c | - | investigating: 어른 말투 |
| bk85 | 2 | Oh, JJ, there's something red over there. | 6 | 100 | 100 | 100 | 67 |  | a | 2 | there's something red, 쉬움 |
| bk86 | 2 | It looks like it's an orange gem. | 7 | 71 | 71 | 86 | 57 | gem | b | - | gem 어려운 단어, It looks like it's 어색 |
| bk87 | 2 | There's a doll sitting on this chair. | 7 | 57 | 71 | 86 | 86 | doll | a | 2 | There's a doll sitting on ~, Dolch 단어 위주 |
| bk88 | 3 | And look, there's also a monster here on the left. | 10 | 90 | 90 | 100 | 70 |  | a | 2 | There's a ~ here, 10단어지만 쉬움 |
| bk89 | 3 | It looks like there's a monster in this one, too. | 10 | 90 | 90 | 100 | 80 |  | b | - | looks like there's ~, too: 구조가 길고 부자연 |
| bk90 | 3 | But if the monster does appear, we need to be careful. | 11 | 73 | 82 | 100 | 64 |  | a | 3 | if 문장, 쉬운 단어 |
| bk91 | 3 | The monster's gaining on us, and it looks like this boat is falling apart. | 14 | 71 | 93 | 100 | 64 |  | b | - | gaining on·falling apart, 길고 관용구 |
| bk92 | 3 | Those posters must be giving us hints on how to beat each stage. | 13 | 77 | 85 | 85 | 54 | posters, hints | c | - | posters·hints·beat each stage: 어른 공략 말투 |
| bk93 | 3 | Maybe it means the monster is blind, but it has extremely good hearing. | 13 | 77 | 85 | 100 | 54 |  | c | - | blind·extremely good hearing 추측하는 어른 말투(예시 문장) |
| bk94 | 3 | Let's keep crouching as we go so the monster doesn't notice us. | 12 | 75 | 83 | 92 | 75 | crouching | b | - | crouching·notice, 게임 용어+길이 |
| bk95 | 3 | Look, Mikey, there's a computer in here, so there might be another hint. | 12 | 83 | 92 | 92 | 67 | hint | b | - | hint, there might be, 길이 |
| bk96 | 3 | It appears that to escape from here, we'll need to find some keys. | 13 | 85 | 92 | 100 | 69 |  | b | - | It appears that~ 격식 구조 |
| bk97 | 3 | Huh, there are various colors and numbers on the screen. | 10 | 70 | 90 | 100 | 50 |  | b | - | various colors: various 어려움 |
| bk98 | 3 | Maybe we can fit this picture into one of them. | 10 | 90 | 100 | 100 | 80 |  | b | - | fit this picture into one of them, 게임 조작 설명 |
| bk99 | 3 | In that case, let's try using the key we just got. | 11 | 100 | 100 | 100 | 73 |  | b | - | In that case + 관계절, 길이 |
| bk100 | 3 | Yeah, how about we try following those arrows from earlier? | 10 | 80 | 90 | 90 | 60 | arrows | b | - | how about we try following~, arrows, 길이 |
| bk101 | 3 | Let's try to get as far away from it as possible. | 11 | 100 | 100 | 100 | 91 |  | b | - | as far away~as possible 구문 |
| bk102 | 3 | The ground below us is way too dark to see. | 10 | 100 | 100 | 100 | 80 |  | b | - | way too dark to see, too~to 구문 |
| bk103 | 3 | I thought there'd be an exit over here, but it's just a dead end. | 14 | 93 | 93 | 100 | 64 |  | b | - | I thought~but~, 14단어; 구조는 Lv3에 가까움 |
| bk104 | 4 | Well, Mikey, it's a game where we have to escape a dungeon full of all sorts of puzzles. | 17 | 76 | 82 | 88 | 76 | dungeon, puzzles | c | - | dungeon·puzzles·all sorts of, 설명 어른 말투 |
| bk105 | 4 | There are 16 stages in total, and we have to beat them all to escape. | 14 | 86 | 93 | 100 | 71 |  | b | - | in total·have to beat them all, 이해용 |
| bk106 | 4 | We need to search this room for gems, then input the correct number of gems into the code. | 18 | 72 | 83 | 89 | 50 | gems, gems | c | - | input·gems·code, 게임 조작 설명 |
| bk107 | 4 | So, in total, we managed to find three orange, two gray, and one purple gem. | 15 | 67 | 73 | 93 | 60 | gem | b | - | managed to find ~ 색깔 개수 나열 |
| bk108 | 4 | The monster won't be able to fit through that narrow path, so maybe that's how we can escape. | 18 | 72 | 78 | 100 | 56 |  | c | - | narrow path·won't be able to fit, 길고 추측 |
| bk109 | 4 | Hmm, there's a pretty big gap if we want to try to make it across here. | 16 | 88 | 88 | 94 | 81 | hmm | b | - | a pretty big gap if we want to try to~, 길이 |
| bk110 | 4 | Oh, so if we run into the monster, we just have to be as quiet as possible. | 17 | 88 | 88 | 100 | 76 |  | b | - | if we run into~ just have to, 길이 |
| bk111 | 4 | Ugh, the monster keeps chasing us from over there, so we need to solve the puzzle while running from it. | 20 | 75 | 75 | 95 | 55 | puzzle | b | - | solve the puzzle while running, 20단어 |
| bk112 | 4 | There might be other doors and other keys around the parking lot, so let's keep looking, Mikey. | 16 | 100 | 100 | 100 | 50 |  | b | - | might be other doors, so let's keep looking, 16단어 |
| bk113 | 4 | We found the last key on a locker, so maybe it's for unlocking a locker instead of a door. | 19 | 84 | 84 | 95 | 63 | unlocking | c | - | unlocking·instead of, 어른 추리 |
| bk114 | 4 | Now that we have another key, we need to find out where we can use it. | 16 | 100 | 100 | 100 | 81 |  | b | - | Now that~ find out where~, 길이 |
| bk115 | 4 | Do you think we'll actually be able to find a little screwdriver in a place this big? | 17 | 94 | 94 | 94 | 76 | screwdriver | c | - | screwdriver·be able to find, 길이+어려운 단어 |
| bk116 | 4 | According to this drawing, it looks like we need to cut some wires inside these boxes. | 16 | 88 | 94 | 100 | 56 |  | c | - | According to this drawing, 어른 말투 |
| bk117 | 4 | Oh, do you think that these three levers are the ones that the poster was referring to earlier? | 18 | 83 | 89 | 94 | 67 | levers | c | - | levers·referring to, 어른 말투 |
| bk118 | 4 | And it looks like there's a door right next to it that leads somewhere new. | 15 | 93 | 100 | 100 | 73 |  | b | - | that leads somewhere new, 길이 |
| bk119 | 4 | We might be able to escape from this stage if we could get it open. | 15 | 93 | 93 | 100 | 73 |  | b | - | might be able to escape if we could, 가정법 |
| tn57 | 1 | Uh, what was that noise? | 5 | 60 | 60 | 100 | 60 |  | a | 2 | What was that ~? 쉬움 |
| tn14 | 1 | Mikey, wake up. | 2 | 50 | 100 | 100 | 50 |  | a | 1 | 짧은 명령 |
| tn16 | 1 | It was so noisy last night. | 6 | 83 | 83 | 83 | 67 | noisy | a | 2 | It was so + 형용사, 쉬움 |
| tn01 | 1 | Good morning, JJ. | 2 | 100 | 100 | 100 | 100 |  | a | 1 | 인사 |
| tn58 | 1 | What are we supposed to do? | 6 | 83 | 100 | 100 | 83 |  | b | - | be supposed to: 어른 표현, 아이는 What do we do? |
| tn59 | 1 | Let's check the village's security cameras. | 6 | 67 | 100 | 100 | 33 |  | b | - | security cameras·village's, 이해용 |
| tn60 | 1 | Um, I don't see anything yet. | 6 | 83 | 83 | 83 | 33 | um | a | 2 | I don't see anything yet, 쉬움 |
| tn61 | 1 | It's headed in that direction. | 5 | 80 | 100 | 100 | 60 |  | b | - | be headed in ~ direction, 이해용 |
| tn62 | 1 | Just leave this to me. | 5 | 100 | 100 | 100 | 80 |  | a | 2 | 짧은 제안, 기초 단어 |
| tn36 | 1 | Nice job, Mr. Attendant. | 3 | 67 | 67 | 67 | 0 | attendant | a | 1 | Nice job, 쉬움(호칭은 바꿔서 연습) |
| tn63 | 1 | Let's build it. | 3 | 100 | 100 | 100 | 67 |  | a | 1 | Let's + 동사 |
| tn64 | 1 | Let's use the pitfall trap. | 5 | 60 | 60 | 80 | 60 | pitfall | b | - | pitfall: 게임 용어 |
| tn47 | 1 | It's almost here. | 3 | 100 | 100 | 100 | 67 |  | a | 1 | 짧은 말 |
| tn65 | 1 | Okay, we're on board. | 4 | 100 | 100 | 100 | 50 |  | a | 1 | 짧은 말 |
| tn66 | 1 | Wait, is it catching up? | 5 | 80 | 100 | 100 | 60 |  | a | 1 | 짧은 질문(catching up 은 알아듣기) |
| tn67 | 1 | This is bad. | 3 | 100 | 100 | 100 | 67 |  | a | 1 | 짧은 느낌 |
| tn68 | 2 | Oh, all the villagers are over there. | 7 | 86 | 86 | 86 | 71 | villagers | a | 2 | villagers 는 마인크래프트 단어, 문형 쉬움 |
| tn69 | 2 | Why would there be a monster in here? | 8 | 88 | 88 | 100 | 88 |  | b | - | Why would there be~ 구조 |
| tn70 | 2 | I don't think there are any monsters. | 7 | 86 | 86 | 100 | 71 |  | a | 2 | I don't think ~ 문형, 쉬움 |
| tn71 | 2 | Now let's spend the day working on the farm. | 9 | 78 | 100 | 100 | 78 |  | b | - | spend the day working on, 구문 |
| tn72 | 2 | We can just focus on having fun instead. | 8 | 88 | 100 | 100 | 50 |  | b | - | focus on having fun instead, 구문 |
| tn73 | 2 | You're probably so tired that you're imagining things. | 8 | 75 | 88 | 100 | 50 |  | b | - | probably so tired that you're imagining things |
| tn74 | 2 | Was it you making all the noise? | 7 | 86 | 86 | 100 | 71 |  | b | - | Was it you making ~, 구조 |
| tn75 | 2 | Yeah, let's head to the phone booth. | 7 | 86 | 86 | 86 | 57 | booth | b | - | phone booth, 어려운 단어 |
| tn76 | 2 | Okay, let's go see what they picked up. | 8 | 100 | 100 | 100 | 75 |  | b | - | picked up(카메라) + what 절 |
| tn77 | 2 | Let's move on to the next camera. | 7 | 86 | 100 | 100 | 57 |  | a | 2 | move on, 쉬움 |
| tn78 | 2 | No, it went off towards the villagers. | 7 | 86 | 86 | 86 | 71 | villagers | b | - | went off towards, 이해용 |
| tn79 | 2 | We should build a proper security system. | 7 | 86 | 100 | 100 | 29 |  | c | - | proper security system, 어른 말투(예시 문장) |
| tn80 | 2 | What kind of security should we build? | 7 | 100 | 100 | 100 | 57 |  | b | - | What kind of security, 추상 단어 |
| tn81 | 2 | This will definitely keep all of us safe. | 8 | 88 | 100 | 100 | 75 |  | b | - | definitely keep all of us safe, 이해용 |
| tn82 | 2 | All right, we finished the actual pit. | 7 | 57 | 86 | 100 | 57 |  | b | - | actual pit, 이해용 |
| tn83 | 2 | First, we'll put a layer of dirt here. | 8 | 75 | 75 | 100 | 75 |  | b | - | layer of dirt, 이해용 |
| tn84 | 2 | I hope we can get out of here safely. | 9 | 100 | 100 | 100 | 67 |  | a | 2 | I hope ~, 쉬움(safely 만 새 단어) |
| tn85 | 2 | We haven't escaped yet, so keep your guard up. | 9 | 78 | 89 | 100 | 67 |  | b | - | keep your guard up 관용구 |
| tn86 | 2 | It looks like he's increasing our speed a lot. | 9 | 89 | 100 | 100 | 56 |  | b | - | increasing our speed, 이해용 |
| tn87 | 3 | A villager entered a tunnel that led to the village's abandoned train station. | 13 | 46 | 77 | 92 | 38 | villager | b | - | 해설자 문장, 이해용(7살 말 아님) |
| tn88 | 3 | Someone entered this tunnel last night and now they're nowhere to be found. | 13 | 77 | 85 | 100 | 62 |  | b | - | 해설+nowhere to be found |
| tn89 | 3 | But this tunnel hasn't been used in over a hundred years. | 11 | 82 | 91 | 100 | 64 |  | b | - | hasn't been used in over a hundred years |
| tn90 | 3 | I think I heard a strange sound coming from the tunnel. | 11 | 82 | 82 | 100 | 36 |  | b | - | 길이+coming from; I heard a strange sound 만 말하기 가능 |
| tn91 | 3 | Yeah, I set them all up just in case something happened. | 11 | 100 | 100 | 100 | 45 |  | b | - | just in case 관용구 |
| tn92 | 3 | Oh, so we were saved thanks to our passcode protected door. | 11 | 82 | 91 | 91 | 55 | passcode | c | - | passcode protected: 어려운 단어 |
| tn93 | 3 | At least we still have the passcode lock, so we'll definitely be safe. | 13 | 77 | 85 | 92 | 54 | passcode | c | - | passcode lock·at least still |
| tn94 | 3 | Cursed Thomas doesn't know our passcode, so it won't be able to get inside. | 12 | 92 | 92 | 92 | 75 | passcode | c | - | passcode, won't be able to |
| tn95 | 3 | Let's set up a few more security measures just in case. | 11 | 91 | 91 | 100 | 45 |  | c | - | security measures: 어른 말투 |
| tn96 | 3 | In that case, let's build a security measure over here that uses security anvils. | 14 | 86 | 86 | 93 | 50 | anvils | c | - | anvils·security measure, 어른 말투 |
| tn97 | 3 | So first up, I'll start by building a roof over here. | 11 | 91 | 91 | 100 | 73 |  | b | - | So first up, 구조 길이 |
| tn98 | 3 | This is fantastic, and I'm sure it should be more than enough security. | 13 | 92 | 100 | 100 | 38 |  | b | - | more than enough security, 이해용 |
| tn99 | 3 | So I think we should build a backup security measure. | 10 | 80 | 80 | 90 | 40 | backup | c | - | backup security measure: 어른 말투 |
| tn100 | 3 | And then we'll plant lots of roses on top of that dirt. | 12 | 75 | 92 | 100 | 67 |  | b | - | plant lots of roses on top of ~, 이해용 |
| tn101 | 3 | And then I'll place a layer of sand on top of these flowers. | 13 | 77 | 77 | 100 | 62 |  | b | - | layer of sand on top of, 이해용 |
| tn102 | 3 | There's no way Cursed Thomas can break through all of our security. | 10 | 100 | 100 | 100 | 70 |  | b | - | There's no way ~ can break through |
| tn103 | 4 | I just woke up, but do you want to go for a walk with me, Mikey? | 15 | 93 | 93 | 100 | 87 |  | a | 3 | but 으로 이어 말하기, 쉬운 단어(15단어지만 말할 만함) |
| tn104 | 4 | Cursed Thomas definitely won't be able to get here with these wooden boxes in the way. | 14 | 86 | 93 | 100 | 71 |  | b | - | with ~ in the way, 길이 |
| tn105 | 4 | For the next step, I'll place a bunch of anvils on top of the roof here just like this. | 19 | 84 | 84 | 95 | 63 | anvils | c | - | anvils·a bunch of |
| tn106 | 4 | And now I'll place a lever over here, add a piston, and switch it on. | 15 | 80 | 80 | 87 | 60 | lever, piston | c | - | lever·piston: 어려운 단어 |
| tn107 | 4 | Well, even if it does break through all of our security measures, all we have to do is hide out inside our house. | 23 | 91 | 91 | 100 | 70 |  | b | - | even if~all we have to do is, 길이 |
| tn108 | 4 | But for some reason I have a strange feeling that the passcode won't be able to save us tonight. | 19 | 84 | 89 | 95 | 58 | passcode | c | - | passcode·strange feeling that~, 길이 |
| tn109 | 4 | That's why if worst comes to worst and our security is completely breached, we should hop on a train and flee the village. | 23 | 70 | 87 | 91 | 52 | breached, flee | c | - | breached·flee·if worst comes to worst |
