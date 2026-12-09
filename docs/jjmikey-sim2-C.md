# jjmikey BACKROOMS 새 코스(course7) — 시뮬레이션 아이 C 2차 기록

> ⚠️ 이 기록은 **AI가 7살 아이를 흉내 낸 추정**이라 실제 아이와 다를 수 있어요.
> 앱·교재 데이터·코드는 바꾸지 않았고, 이 파일만 만들었어요(커밋하지 않음).
> 비교 대상: `docs/jjmikey-sim-C.md`(1차, 옛 코스). 새 코스 설계: `docs/jjmikey-course7.md`.

## 0. 아이 설정과 기록 규칙

- 1차와 같은 아이: 7살, 한국어, 영어 기초만 앎. 글자는 쉬운 단어만 읽음(`there's`, `searching`, `second`는 못 읽음). 집중 10분 안팎, 틀리면 부끄러워 작게 말하거나 건너뜀. 하루 15~20분 앱 + 부모는 가끔.
- 아이는 **그날 앱이 보여 주는 것만** 알고, 전날 것은 밤새 일부 잊음(1~3단어는 남고, 4단어 이상은 첫머리·끝 단어만 남음).
- 결과 표기: ✓ = 내용어와 문장 틀이 맞고 발음 오류만 있음 / ◐ = 내용어 일부 빠짐·기능어(of, do, is) 탈락·뒷부분 멈춤 / ✕ = 거의 못 말함(무음·"몰라"·딴소리). 앱은 소리만 감지하지만 이 기록은 "실제로 맞게 말했는가"로 적음.
- 힌트 단계(설계 §E-2): H1 글자 / H2 그림+줄의 첫 2~3단어 소리 / H3 한국어 / H4 없음. 한 줄 3번 실패하면 다음 줄로 넘어가며 "내일 다시".
- **설계를 문자 그대로 따랐을 때 생긴 해석 문제**(뒤에서 다시 다룸):
  1. 부분 성공(◐)일 때 단계가 오르는지 유지되는지 규칙이 없어서 "유지"로 처리.
  2. H3·H4의 "들리는 것: 없음" 때문에 줄 연습에서는 앞 줄 소리도 안 들림. 단, Day 7 **전체 판**은 컴퓨터 줄이 소리로 재생(§G-1)된다고 보고 그렇게 처리.
  3. "성공하면 올라간다"를 같은 판에서 한 번 더 시도(H1→H2→H3…)하는 것으로 읽었고, 시간 때문에 한 판에 줄당 보통 한두 단계만 가능.
  4. H2는 첫 2~3단어를 컴퓨터가 말해 주므로 **남은 부분만 말하면 성공**이라 H1보다 쉬울 때가 많음(글자를 못 읽는 아이는 특히).
- 캐릭터 선택: 아이는 JJ를 고른 날이 많음(Day 3만 "I died"가 웃겨서 Mikey). 판 2는 설계대로 교대.
- 줄 표기 `S장면-줄`: 예) S5-1 = 장면 5 줄 1.

---

## Day 1 — 장면 1 (A new place)

**(a) 새로 만난 것 / 시간**: 새 줄 6개(22단어), 이야기 뼈대 단어 5개(monster·dungeon·escape·trap·chase, 이 중 새 단어 4), 줄 속 새 단어 약 5(searching, huge, should, place, way), 사다리 1-a 4칸 중 새 말 2, 고르기 말 2 → **새 문장 6 + 새 단어 약 9**. 걸린 시간 **19분**(설계 17분): W 2.5(뼈대 단어 소개 포함) / N1 3 / N2 4 / N3 2 / N4 4.5 / N5 1 / E 2.

**(b) 모르는 단어·막힌 줄**
- **S1-6 Oh, should we go that way?** — 길이(6)·`should`(슈드/슛으로 들림)·`that way`. 가장 막힘.
- **S1-4 Let's start searching.** — `searching` 발음(서칭→"싯팅"), 뜻도 약함.
- **S1-5 This place looks huge.** — `huge`(휴즈→"후즈/후지"), `looks`의 -ks.
- **S1-3 Let's get out of here.** — 길이 5, `get out of` 연음 → `of`가 계속 빠짐.
- 1·2번(What's this? / A monster?)은 바로 됨. 이야기 뼈대 단어는 그림이 있어 재미있게 넘어감(`dungeon`, `escape`는 소리만 따라 함).

**(c) 시도·단계·실제 발화**

| 줄 | 역할 | 따라 말하기+역할극 시도 | 최고 성공 단계 | 결과 | 아이가 한 말 |
|---|---|---|---|---|---|
| S1-1 What's this? | JJ | 3 | H3 ✓ | ✓ | "와치스 디스?" |
| S1-2 A monster? | Mikey | 3 | H3 ✓ | ✓ | "어 몬스터?" |
| S1-3 Let's get out of here. | Mikey | 5 | H1 ◐ | ◐ | "Let's get out here." / "렛츠 겟 아웃 히어" |
| S1-4 Let's start searching. | JJ | 5 | H1 ◐ | ◐ | "Let's start sitting." / "Let's start … 서치" |
| S1-5 This place looks huge. | JJ | 6 | H1 ✓(3번째) | ✓ | "This pace look hooge." ; H2에서 "This place … look … 후" 멈춤(✕) |
| S1-6 Oh, should we go that way? | Mikey | 7 (N2 4+N4 3) | — | ✕ "내일 다시" | "Oh, shut we go that way?" / "Oh … we go … way?" / 무음 |

- **사다리 1-a**: ① Let's go ✓ → ② Let's get out ✓ → ③ Let's get out of here ✓(방금 연습한 줄이라 쉬움) → ④ A monster? Let's get out of here. ◐("Monster! Let's get out here"). **도달 ③, ④ 부분.**
- **고르는 순간 D1**: 질문 `Oh, should we go that way?` — 아이가 방금 Mikey로 말하다 실패한 바로 그 줄. 선택 ① Yeah ✓(1회, 1단어), ② Let's check this way는 부모 권유로 "Let's … way" ◐.
- **발음 비교 듣기**: 따라 말하기마다 정답→내 소리→정답을 들음. S1-1, S1-2는 웃으며 좋아함. S1-6에서 내 소리를 듣고 "아 이상해" 하며 손으로 마이크를 가림.

**(d) 역할**: **Mikey 쪽이 더 어려움**(S1-3 5단어·연음, S1-6 6단어 의문문 / JJ 쪽은 2·3·4단어). 판 2(Mikey)가 후반이라 이미 지친 상태. 사다리 ③까지.

**(e) 집중**: **약 9~10분째**(N2 후반, S1-5·S1-6을 4~6번 반복) 몸을 비틀고 물 마시러 감(약 1.5분). N3 사다리의 "더 말해 볼까요?" 게임과 N5 고르기가 재미있어 돌아옴. 느낌은 1차보다 훨씬 좋음("괴물 나왔다!"). 하지만 S1-6에서 "다음 거 해도 돼?"가 나옴. 단어 15개 훑기가 없어져서 시작은 가벼움.

**밤새 잊는 것**: What's this? / A monster? 남음. S1-3은 "Let's get out …", S1-4 "Let's start …", S1-5 "This place …"만 남음. S1-6은 거의 없음("Oh … way?").

---

## Day 2 — 장면 2 (Chased!) + 복습(장면 1 줄 2·4·5)

**(a)** 새 줄 6(약 18단어), 새 단어 약 4(something, hurry, chasing, hide), 복습 3줄. **20분**(설계 19): W 1 / R 3 / N1 3 / N2 3 / N3 3 / N4 4 / N5 1.5 / E 1.5. (1차 Day 2는 19분이었음.)

**(b)** 막힌 줄 없음에 가깝고 **S2-1 There's something there.**(`there's`·`something`의 th→"썸띵")만 3번 시도. `Hurry`는 "허리/헐리" 그대로 통과.

**(c)** 복습(어제 마지막 역할의 반대 = JJ부터, 한 칸 아래 단계에서 시작):

| 복습 줄 | 시작 단계 | 결과 | 아이가 한 말 |
|---|---|---|---|
| S1-4 Let's start searching. | H1 | ◐→✓(2번째, 소리 다시 듣고) | "Let's start … searching" |
| S1-5 This place looks huge. | H1 | ◐ | "This place … 후지" (`huge`가 흐려짐) |
| S1-2 A monster? | H2 | ✓ | "A monster?" |

새 줄:

| 줄 | 역할 | 시도 | 최고 성공 단계 | 결과 | 아이가 한 말 |
|---|---|---|---|---|---|
| S2-2 That's the monster. | JJ | 3 | H2 ✓ (H3 ◐) | ✓ | "댓츠 더 몬스터" / H3: "Monster!" |
| S2-4 It's chasing us. | JJ | 3 | H2 ✓ (H3 ✕) | ✓ | "It's chasing us." (체싱) ; H3: "Monster … us" |
| S2-5 Hurry. | JJ | 2 | H2 ✓ (H3 ◐) | ✓ | "Hurry!" ; H3 "서둘러"→"Run!" |
| S2-1 There's something there. | Mikey | 5 | H2 ✓ | ✓ | "There's sumting there." |
| S2-3 Oh, no. | Mikey | 3 | **H4 ✓** | ✓ | "Oh no!" |
| S2-6 Where do we go? | Mikey | 4 | H2 ✓ (H1은 ◐) | ✓ | "Where we go?" → H2에서 "Where do we" 듣고 "go" |

- **사다리** 2-a: Run! ✓ → Let's run! ✓ → Let's run to the door! ✓(1회 재시도) → ④ We have to run. The monster is chasing us. ◐("We … run. Monster chasing us"). 2-b: Hurry ✓ → It's chasing us ✓ → The monster is chasing us ◐("Monster chasing us", is 탈락) → ④ Hurry! The monster is chasing us. ◐. **도달 ③(2-b는 ③ 부분), ④ 모두 부분.**
- **고르는 순간 D2**: `What do we do?` → "Run!" ✓(1회) → "Hurry." 버튼 ② `Hide!`은 글자로 읽지 못해 눌러서 소리만 듣고(`I can barely see`) 따라 말하지 않음.

**(d)** 역할: 이날은 거의 차이 없음(둘 다 쉬움). Mikey 쪽은 S2-1, S2-6에서 시도가 더 많음. JJ "Hurry!/It's chasing us!"는 소리 지르기가 재미있어 JJ가 더 신남.

**(e)** 집중: 약 11분째(N3의 두 번째 사다리, 2-b ③)에서 바닥에 누움(약 1분). N4 역할극에서 "Run!/Hurry!" 외치며 복귀. 1차 Day 2(6번에 8분 붙잡힘, "나 못하겠어")와 달리 포기 신호 없음.

**밤새 잊는 것**: Oh no / Hurry / Run 남음. "That's the monster"는 "Monster!"로, S2-1은 "There's … there", S2-6은 "Where … go".

---

## Day 3 — 장면 3 (Be quiet!) + 복습(장면 2 줄 2·4·5, 장면 1 줄 1·3)

**(a)** 새 줄 6(약 20단어), 새 단어 약 5(mean, really, works, move, see), 복습 5줄. **21분**(설계 19): W 1 / R 3.5 / N1 3 / N2 3 / N3 2 / N4 4 / N5 2(D3에서 "Run!"을 먼저 골라 다시 함) / E 2.

**(b)** 막힌 줄: **S3-6 Woah, it really works.**(`really` r/l→"릴리", `works`→"웍스/웍") — 가장 막힘. S3-2 `What do you mean?`은 `do`가 빠짐. S3-5 `Hmm. See?`는 말하기는 쉬우나 **무슨 상황인지 모름**("뭘 봐?", 살금살금 걷는 그림이 없음). `I died`는 무서워하지 않고 웃음.

**(c)** 복습(시작은 JJ):

| 복습 줄 | 시작 | 결과 | 아이가 한 말 |
|---|---|---|---|
| S2-2 That's the monster. | H2 | ✓ | "That's the monster." |
| S2-4 It's chasing us. | H1 | ✓ | "It's chasing us." |
| S2-5 Hurry. | H2 | ✓ | "Hurry!" |
| S1-1 What's this? | H1 | ✓ | "What's this?" |
| S1-3 Let's get out of here. | H1 | ◐ | "Let's get out here." (of 또 탈락) |

새 줄(아이가 Mikey를 고름):

| 줄 | 역할 | 시도 | 최고 성공 단계 | 결과 | 아이가 한 말 |
|---|---|---|---|---|---|
| S3-2 What do you mean? | Mikey | 4 | H2 ✓ (H3 ◐) | ✓ | "What you mean?" → H2 후 "What do you mean?" ; H3: "What … you?" |
| S3-4 I died. | Mikey | 3 | **H4 ✓** | ✓ | "I died!"(과장) |
| S3-6 Woah, it really works. | Mikey | 6 | H1 ◐ | ◐ | "Wow, it lily work." / "Woah … work!" |
| S3-1 Oh no, Mikey, don't move. | JJ | 4 | H2 ✓ (H3 ◐) | ✓ | "Oh no Mikey don't move." ; H3: "Mikey no move" |
| S3-3 No, Mikey, stop. | JJ | 3 | H3 ✓ (**H4 ◐**) | ✓ | H4: **그림만이라 이 장면 줄 중 뭘 말할지 몰라** "Oh no Mikey" (줄 섞임) |
| S3-5 Hmm. See? | JJ | 3 | H2 ✓ (H3 ◐) | ✓ | "흠. 씨?" |

- **사다리 3-a**: Stop ✓ → Don't move ✓("돈 무브") → Mikey, don't move ✓ → ④ Oh no, Mikey, don't move. The monster can hear us. ✕/◐("Oh no Mikey don't move. Monster … us", `hear`를 `here`로 오인). **도달 ③, ④ 실패.**
- **D3**: `It's getting closer!` → "Run!"(앞 날 패턴) → "I died."(웃음, "다시 해 볼까?") → "Don't move!" ✓ → "We're safe." (2회)

**(d)** 역할: **Mikey 쪽이 더 어려움**(S3-6, S3-2의 `do you`). JJ 줄은 3단어 이하 + 이름 호칭 덩어리(Oh no, Mikey)라 쉬움. 사다리 ③.

**(e)** 집중: **약 11분째**, 복습 S1-3이 또 틀려서 "또 틀렸어" 하고 처짐(1.5분). 새 장면 N4에서 `I died`로 회복. 1차 Day 3(24분, 가장 시무룩)보다 나음. 다만 복습 맨 뒤에 놓인 S1-3(3일 전 줄)이 정서적으로 안 좋은 종점이 됨.

**밤새 잊는 것**: I died / No, Mikey, stop 남음. S3-1은 "Oh no Mikey …", S3-6은 "Woah …".

---

## Day 4 — 장면 4 (Find the keys) + 복습(장면 3 줄 1·3·4, 장면 2 줄 1·6, 장면 1 줄 3)

**(a)** 새 줄 6(약 30단어, 가장 길이가 일정한 ② 장면), 새 단어 약 7(found, first, second, sweet, final, other, careful), 복습 6줄. **20분**(설계 19): W 1 / R 4 / N1 3 / N2 3 / N3 2 / N4 4 / N5 1.5 / E 1.5.

**(b)** 막힌 줄: **S4-3 Let's go find the other two.**(6단어, `find the other`) / **S4-5 Okay, one more to go.**(`to go`→"two go", 1차의 "One two go" 재현) / **S4-4 We got the second key.**(`second`→"세콘"). S4-1은 `found`→"fun"·`first`→"퍼스".

**(c)** 복습(시작은 Mikey):

| 복습 줄 | 시작 | 결과 | 아이가 한 말 |
|---|---|---|---|
| S3-4 I died. | H3 | ✓ | "I died." |
| S2-1 There's something there. | H1 | ◐→✓ | "There's … there" → "There's sumting there" |
| S2-6 Where do we go? | H1 | ◐ | "Where we go?" |
| S1-3 Let's get out of here. | H1 | ◐ | "Let's get out here." |
| S3-1 Oh no, Mikey, don't move. | H1 | ✓ | "Oh no Mikey don't move." |
| S3-3 No, Mikey, stop. | H2 | ✓ | "No, Mikey, stop." |

새 줄(아이가 JJ를 고름):

| 줄 | 역할 | 시도 | 최고 성공 단계 | 결과 | 아이가 한 말 |
|---|---|---|---|---|---|
| S4-1 Oh, we found the first key. | JJ | 4 | H2 ✓ (H1은 3번째 ✓) | ✓ | "Oh we fun the first key." → "found" |
| S4-3 Let's go find the other two. | JJ | 6 | H1 ◐ "내일 다시" | ◐ | "Let's go find … two." / "Let's go fine the water two" |
| S4-5 Okay, one more to go. | JJ | 5 | H1 ◐ | ◐ | "Okay, one more go." / "Okay, one more two go." |
| S4-2 Oh, sweet. That's great. | Mikey | 3 | H3 ✓ (**H3 한국어를 "오 스윗, 대박"으로 연결**) | ✓ | "Oh sweet. Great!" |
| S4-4 We got the second key. | Mikey | 5 | H1 ◐ | ◐ | "We got the secon key." / "We got second key." |
| S4-6 That's the final key. | Mikey | 3 | H2 ✓ | ✓ | "That's the fine-al key." |

- **사다리 4-a**: A key ✓ → We got a key ✓ → We got the second key ◐("secon") → ④ We got the second key. One more to go. ◐("We got second key. One more go."). **도달 ③ 부분, ④ 부분.**
- **D4**: `Is there something in here?` → "Be careful." ✓ → "I'm scared."(겁난 척하며 웃음). ① Let's take a look은 부모 권유로 "Let's … look" ◐. (아이가 안 읽는 글자 대신 **짧고 아는 말**을 고름.)

**(d)** 역할: **JJ 쪽이 더 어려움**(S4-1 6단어, S4-3 6단어, S4-5 5단어 vs Mikey 4~5단어). 이날은 JJ를 고르고 판 1이 가장 어려운 쪽이었음. 사다리 ③ 부분.

**(e)** 집중: **약 10분째**(N2에서 S4-3을 3번 반복) 딴짓, "다 했어?" 한 번. N4 JJ 판에서 S4-3·S4-5가 계속 ◐라 시무룩해지다 Mikey 판 `Oh, sweet.`로 풀림. 1차에서 "가장 편한 날"이던 Day 4가 이번엔 보통 날.

**밤새 잊는 것**: Oh sweet / final key 남음. S4-1 "Oh, we … key", S4-3 "Let's go …", S4-4 "We got … key", S4-5 "One more …".

---

## Day 5 — 장면 5 (The locked door) + 복습 + M(장면 1~2 이어 하기)

**(a)** 새 줄 6(약 30단어, **8·7·6단어 줄 포함**), 새 단어 약 6(locked, lock, need, another, think, work), 복습 6줄, M 12줄(장면 1~2). **24분**(설계 19): W 1 / R 4 / N1 3 / N2 3.5 / N3 2 / N4 4 / N5 1.5 / **M 4** / E 1. 1차 Day 5는 22분.

**(b)** 막힌 줄: **S5-1 Oh, there's a door here, but it's locked.**(8단어, `but`, `locked`→"rocked") / **S5-2 Do we need to find the key?**(7단어, `need`가 빠짐) / **S5-4 Look, JJ. I found another one.**(두 문장, `another`). S5-5 `Please work.`은 부모 장난("제발 열려라!") 덕에 가장 재미있음.

**(c)** 복습(시작은 JJ):

| 복습 줄 | 시작 | 결과 | 아이가 한 말 |
|---|---|---|---|
| S4-1 Oh, we found the first key. | H1 | ◐ | "Oh we … first key." |
| S4-3 Let's go find the other two. | H1 | ◐ | "Let's go … two." |
| S4-5 Okay, one more to go. | H1 | ◐ | "One more go." |
| S3-2 What do you mean? | H1 | ◐ | "What you mean?" |
| S3-4 I died. | H2 | ✓ | "I died." |
| S2-6 Where do we go? | H1 | ◐ | "Where we go?" |

새 줄(JJ를 고름):

| 줄 | 역할 | 시도 | 최고 성공 단계 | 결과 | 아이가 한 말 |
|---|---|---|---|---|---|
| S5-1 Oh, there's a door here, but it's locked. | JJ | 7 (N2 4+사다리 1+N4 2) | H1 ◐ | ◐ | "Oh, there's door here. It's rocked." / "There's a door … lock." ; H2 ✕ |
| S5-3 I think so. | JJ | 2 | H3 ✓ | ✓ | "I sink so." |
| S5-5 Please work. | JJ | 2 | **H4 ✓** | ✓ | "Please work!" |
| S5-2 Do we need to find the key? | Mikey | 6 | H1 ◐ | ◐ | "Do we … find … key?" / "Do we find the key?" (need 탈락) |
| S5-4 Look, JJ. I found another one. | Mikey | 5 | H1 ◐ | ◐ | "Look JJ. I found … one." / "Look, JJ. I fun the one." |
| S5-6 Oh, we got it. | Mikey | 2 | H3 ✓ | ✓ | "Oh we got it." |

- **사다리 5-a**: A door ✓ → There's a door ✓ → There's a door here ✓ → ④ Oh, there's a door here, but it's locked. ◐("…but it's lock."). **도달 ③, ④ 부분.** 이 사다리가 S5-1을 입에 붙이는 데 도움이 되었으나 N4의 H1에서는 여전히 `but`/`locked`가 흔들림.
- **D5**: `There's a lock on it.`은 소리로만 들려줌 → 못 알아듣고 "뭐라고?"(1회 다시 듣기) → ② Let's keep searching 대신 **짧고 아는 말** ① Let's try ✓ → "Oh, we got it."
- **M(장면 1~2, JJ→Mikey 고정)**: S1 JJ 줄(1·4·5): ✓ / ◐ ("Let's start … search") / ◐ ("This … huge"); S2 Mikey 줄(1·3·6): ◐ ("There's … there") / ✓ / ◐ ("Where we go?"). **성공 2, 부분 4.**

**(d)** 역할: **Mikey 쪽이 더 어려움**(S5-2 7단어, S5-4 두 문장). JJ는 S5-1 한 줄이 최대 난관이고 S5-3·S5-5는 쉬움. 사다리 ③(④ 부분).

**(e)** 집중: **약 10분째**(N2에서 S5-1을 4번 반복) "이거 왜 계속 해?"가 나옴. **약 20분째 M 직전에 "오늘은 여기까지"를 누르고 싶어 함** → 부모가 "한 번만 더" 해서 M을 진행했으나 목소리가 작아지고 누워서 함. 문 여는 이야기·`Please work` 장난은 신남. 1차 Day 5(22분)보다 시간이 늘었는데, 원인은 새 장치(M, 복습 6줄, 사다리)의 합이 설계 예상(19분)보다 5분 많이 걸린 것.

**밤새 잊는 것**: Please work / I think so / Oh, we got it 남음. S5-1 "There's a door … rock", S5-2 "Do we … key?", S5-4 "Look, JJ …".

---

## Day 6 — 장면 6 (Trap and escape) + 복습 + M(장면 3~4 이어 하기)

**(a)** 새 줄 6(약 28단어, **JJ 쪽 19단어 vs Mikey 쪽 9단어**), 새 단어 약 5(set, awesome, even, coming, find out), 복습 6줄, M 12줄(장면 3~4). **23분**(설계 19): W 1 / R 3 / N1 3 / N2 3.5 / N3 2.5 / N4 4.5 / N5 1 / **M 3** / E 1.5. 1차 Day 6은 약 30분이었음.

**(b)** 막힌 줄: **S6-2 Let's set up a trap and find out.**(8단어, `set up`·`find out` 구동사, 뜻도 "find out이 뭐야?") / **S6-4 All right, the trap is set.**(`All right`, `trap`→"트렙/터랩", `set`을 앞의 `set up`과 헷갈림). S6-6 `Awesome.`은 게임에서 들어 알고 `escape`는 Day 1 소개 덕에 ✓. S6-1 `even`은 빼먹음.

**(c)** 복습(시작은 Mikey 쪽):

| 복습 줄 | 시작 | 결과 | 아이가 한 말 |
|---|---|---|---|
| S5-6 Oh, we got it. | H2 | ✓ | "Oh we got it." |
| S4-2 Oh, sweet. That's great. | H2 | ✓ | "Oh sweet. That's great." |
| S4-6 That's the final key. | H2 | ✓ | "That's the final key." |
| S5-1 Oh, there's a door here, but it's locked. | H1 | ◐ | "There's a door … rocked." |
| S5-3 I think so. | H3 | ✓ | "I think so." |
| S3-5 Hmm. See? | H1 | ✓ | "Hmm. See?" |

새 줄(JJ를 고름):

| 줄 | 역할 | 시도 | 최고 성공 단계 | 결과 | 아이가 한 말 |
|---|---|---|---|---|---|
| S6-2 Let's set up a trap and find out. | JJ | 8 (N2 4+사다리 2+N4 2) | H1 ◐ | ◐ | "Let's set a trap." / "Let's set up trap and … out." / "Let's set up a trep and fine out." |
| S6-4 All right, the trap is set. | JJ | 5 | H1 ◐ | ◐ | "All light, trap set." |
| S6-6 Awesome. Now we can escape. | JJ | 4 | H2 ✓ | ✓ | "Awesome. Now we can scape." |
| S6-1 Can we even do that? | Mikey | 4 | H2 ✓ (H1 ◐) | ✓ | "Can we do that?"(even 탈락) |
| S6-3 Got it. | Mikey | 2 | **H4 ✓** | ✓ | "Got it." |
| S6-5 It's coming. | Mikey | 3 | H2 ✓ (H3 ◐) | ✓ | "It's coming." ; H3 "온다!"→"Monster!" |

- **사다리 6-a**: Set it up ✓ → Let's set it up here ✓ → Let's set up a trap ◐("Let's set a trap", up 탈락) → ④ Let's set up a trap and find out. ◐. **도달 ③ 부분, ④ 부분.**
- **D6**: `It's coming.` + `What do we do?` → "Run!"(또 Run!) → "It's chasing us." / 부모가 ① Over here!도 해 보자 하니 "오버 히어" ✓.
- **M(장면 3~4, Mikey→JJ)**: 장면 3 Mikey 줄: S3-2 ◐ / S3-4 ✓ / S3-6 ◐. 장면 4 JJ 줄: S4-1 ◐, S4-3 ✕ → **부모 허락으로 건너뜀(M 일부만)**. 성공 1, 부분 3, 실패 1, 미시도 1.

**(d)** 역할: **JJ 쪽이 훨씬 어려움**(JJ 19단어 vs Mikey 9단어). 아이가 JJ를 먼저 고르면 판 1에 어려운 줄이 몰리고, 판 2의 쉬운 Mikey 줄은 한 번에 끝남. 사다리 ③ 부분.

**(e)** 집중: **약 11분째**(N2·사다리에서 S6-2를 6번 가까이 반복) 시무룩, "나 이거 못 해". **약 20분째 M**에서 눕고 "그만". 복습 S5-1이 또 ◐라 "또야?" 한 번. 새 장면(덫을 놓고 탈출)은 이야기 재미가 좋음. 1차 Day 6(30분)보다는 짧음.

**밤새 잊는 것**: Got it / It's coming / Awesome 남음. S6-2 "Let's … trap", S6-4 "… trap … set", S6-1 "Can we …".

---

## Day 7 — 전체 두 판 + 다시 말하기

**(a)** 새 줄 0. **21분**(설계 18): W 1 / 전체 판 1(JJ) 6.5 / 전체 판 2(Mikey) 6 / 다시 말하기 4 / 마무리 3. 설계의 "판당 5분"은 36줄(아이 줄 18)을 H4로 말하기에 부족해서 6분 이상 걸림.

**(b)~(c) 힌트 없이(H4) 36줄 결과** — 컴퓨터 줄 소리는 들리고 아이 줄은 그림만 보이는 조건. 막히면 설계대로 H3→H2로 내려가지만 아래 판정은 **H4 첫 시도** 기준.

**JJ 역할 18줄**

| 장면-줄 | 문장 | 결과 | 아이가 한 말 |
|---|---|---|---|
| S1-1 | What's this? | ✓ | What's this? |
| S1-4 | Let's start searching. | ◐ | Let's start … 서치. |
| S1-5 | This place looks huge. | ◐ | This place … huge. |
| S2-2 | That's the monster. | ✓ | That's the monster. |
| S2-4 | It's chasing us. | ✓ | It's chasing us. |
| S2-5 | Hurry. | ✓ | Hurry! |
| S3-1 | Oh no, Mikey, don't move. | ◐ | Oh no, Mikey, no move. |
| S3-3 | No, Mikey, stop. | ✓ | No, Mikey, stop. |
| S3-5 | Hmm. See? | ✓ | Hmm. See? |
| S4-1 | Oh, we found the first key. | ◐ | Oh, we … first key. |
| S4-3 | Let's go find the other two. | ✕ | Let's go … (멈춤) |
| S4-5 | Okay, one more to go. | ◐ | Okay, one more go. |
| S5-1 | Oh, there's a door here, but it's locked. | ◐ | There's a door … it's rock. |
| S5-3 | I think so. | ✓ | I sink so. |
| S5-5 | Please work. | ✓ | Please work! |
| S6-2 | Let's set up a trap and find out. | ✕ | Let's … trap … (멈춤) |
| S6-4 | All right, the trap is set. | ◐ | Trap … set. |
| S6-6 | Awesome. Now we can escape. | ◐ | Awesome! … escape. |

→ **JJ: 성공 8 / 부분 8 / 실패 2** (성공 8줄은 전부 1~5단어, 대부분 ①).

**Mikey 역할 18줄**(판 2, 약 14분째 시작)

| 장면-줄 | 문장 | 결과 | 아이가 한 말 |
|---|---|---|---|
| S1-2 | A monster? | ✓ | A monster? |
| S1-3 | Let's get out of here. | ◐ | Let's get out here. |
| S1-6 | Oh, should we go that way? | ✕ | Oh … (무음) |
| S2-1 | There's something there. | ◐ | There's … there. |
| S2-3 | Oh, no. | ✓ | Oh no! |
| S2-6 | Where do we go? | ◐ | Where we go? |
| S3-2 | What do you mean? | ◐ | What you mean? |
| S3-4 | I died. | ✓ | I died! |
| S3-6 | Woah, it really works. | ✕ | Wow! (이후 멈춤) |
| S4-2 | Oh, sweet. That's great. | ✓ | Oh sweet. That's great. |
| S4-4 | We got the second key. | ◐ | We got … key. |
| S4-6 | That's the final key. | ✓ | That's the final key. |
| S5-2 | Do we need to find the key? | ✕ | Key? … (몰라) |
| S5-4 | Look, JJ. I found another one. | ✕ | Look, JJ. … (멈춤) |
| S5-6 | Oh, we got it. | ✓ | Oh, we got it. |
| S6-1 | Can we even do that? | ◐ | Can we … that? |
| S6-3 | Got it. | ✓ | Got it. |
| S6-5 | It's coming. | ◐ | Monster … coming. |

→ **Mikey: 성공 7 / 부분 7 / 실패 4.**

**합계 36줄: 성공 15 / 부분 15 / 실패 6.** 힌트 없이 말할 수 있는 줄: **JJ 8/18, Mikey 7/18.**
- Mikey 실패 4줄(S1-6, S3-6, S5-2, S5-4)은 **복습 일정에 한 번도 안 들어간 줄**이고, 판 2(후반)라 지친 상태에서 시작함.
- 복습 일정에 없던 줄: JJ는 S5-5 한 줄뿐(14/15 복습), Mikey는 S1-6·S2-3·S3-6·S4-4·S5-2·S5-4 6줄(9/15 복습). 장면 6은 Day 6 이후 복습이 없음.

**문장 사다리 최고 단계 — 아이가 실제로 만들 수 있는 문장**

- 7개 사다리를 해 봄(1-a, 2-a, 2-b, 3-a, 4-a, 5-a, 6-a). **④(두 문장·and/but 연결)는 7개 모두 완전 성공 못 함**(부분 6, 실패 1). **③은 완전 성공 4(1-a, 2-a, 3-a, 5-a), 부분 3(2-b, 4-a, 6-a).**
- 사다리 안에서 아이가 말할 수 있는 문장(③ 이하, 도움 후): "Let's get out of here." / "Let's run to the door!" / "Mikey, don't move." / "There's a door here." / "We got a key." / "Let's set a trap."(up 없이) / "The monster chasing us."(is 없이). **그 중 외운 줄이 아니라 사다리에서 새로 만든 문장은 3개**("Let's run to the door!", "We got a key.", "Let's set it up here."). 새 단어로 바꿔 말하는 일반화(예: "Let's run to the ___.")는 시험하지 않았고 설계에도 없음.
- 사다리 13개 중 **6개(1-b, 2-c, 3-b, 4-b, 5-b, 6-b)는 7일 동안 한 번도 안 나옴**(일정표는 D1·D3~D6 하루 1개, D2 2개). 설계 문장 "나머지는 복습 날에 한 개씩 다시 해요"는 일정표 복습(R)에는 반영 안 됨.

**다시 말하기(그림 6장, 요약 문장 `[요약]` 기준)**

| 그림 | 기대 요약 | 아이가 한 말 | 점수 | 틀린 부분 |
|---|---|---|---|---|
| 1 던전 | We are in a dungeon. | "We are in dungeon." | ★★ | a 탈락, 던전은 소리로 기억 |
| 2 괴물 | A monster chases us. | "Monster! … Run!" | ★ | 문장 못 만들고 대사 조각 |
| 3 조용히 | We have to be quiet. | (힌트 "We have to…" 후) "We have to … don't move." | ★ | `quiet`을 모름(대사에 없는 단어) |
| 4 열쇠 | We find three keys. | "We find three key." | ★★ | 복수 -s 탈락 |
| 5 문 | We open the door. | "Please work … open … door." | ★ | 문장 틀 없음, 대사 조각 |
| 6 덫·탈출 | We make a trap and we escape. | (힌트 "We make…" 후) "We make a trap … escape." | ★★ | and/we 탈락, 힌트 필요 |

- **합계 9/12점**, 요약 문장 틀에 가깝게 말한 것 3/6(2개는 힌트 필요), 나머지 3개는 대사 조각이나 외침. 1차(전부 1~3단어 외침, 이야기 연결 없음)보다 문장 틀이 3개 생겼지만, **아이가 "재구성"한 것이 아니라 W와 E에서 여러 번 들은 요약 문장을 기억에서 꺼낸 것에 가까움**(그림 3·5는 요약 문장을 못 꺼냄). 6문장을 이어 한 번 더 말하게 했을 때는 약 절반이 다시 조각으로 줄어듦("We are in dungeon. Monster. … Please work. … Escape!").

**(d)** 역할: **Mikey가 더 어려움**(7/7/4 vs 8/8/2). 이유는 (1) 복습에서 빠진 Mikey 줄이 많음, (2) 판 2가 후반이라 피로, (3) Mikey 줄이 장면 1·5에서 길다.
**(e)** 집중: **약 9분째**(판 1 중반, S4-3 막힘) 한 번, **약 15분째**(판 2 시작 직후, S1-6 무음) 한 번 끊김. 판 2 도중 "이거 시험이야?" 하며 소리가 작아짐. 다시 말하기 4분은 그림이 있어서 재미있게 했고 별 9점 → 부모 박수에 웃음. 1차보다 "끝에서 이야기를 말했다"는 성취감이 큼.

---

## 일별 요약 수치

| 날 | 새 줄 | 복습 줄 | 새 단어 | 설계 분 | 실제 분 | 집중 끊긴 지점 | 새 줄 JJ ✓/◐/✕ | 새 줄 Mikey ✓/◐/✕ | 사다리 도달 |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 6 | 0 | 약 9 | 17 | **19** | 약 9~10분(S1-5·S1-6 반복) | 2/1/0 | 1/1/1 | 1-a ③(④ ◐) |
| 2 | 6 | 3 | 약 4 | 19 | **20** | 약 11분(2-b ③) | 3/0/0 | 3/0/0 | 2-a ③·2-b ③ ◐ |
| 3 | 6 | 5 | 약 5 | 19 | **21** | 약 11분(복습 S1-3) | 3/0/0 | 2/1/0 | 3-a ③(④ ✕) |
| 4 | 6 | 6 | 약 7 | 19 | **20** | 약 10분(S4-3 반복) | 1/2/0 | 2/1/0 | 4-a ③ ◐ |
| 5 | 6 (+M 12) | 6 | 약 6 | 19 | **24** | 약 10분(S5-1), 약 20분(M) | 2/1/0 | 1/2/0 | 5-a ③(④ ◐) |
| 6 | 6 (+M 12) | 6 | 약 5 | 19 | **23** | 약 11분(S6-2), 약 20분(M) | 1/2/0 | 3/0/0 | 6-a ③ ◐ |
| 7 | 0 | 전체 | 0 | 18 | **21** | 약 9분·15분 | 8/8/2 (18줄) | 7/7/4 (18줄) | — |

- 20분 초과(> 20분): **Day 3(21), Day 5(24), Day 6(23), Day 7(21) = 4일**. 합계 초과분 9분.
- 하루 중 집중이 끊긴 곳은 거의 **9~11분 지점**(N2 후반~N3)이고, 사다리·고르기·소리 지르는 역할극에서 회복함. 1차처럼 **포기 선언까지 가는 날은 없음**(Day 6 S6-2, Day 5 S5-1에서 "이거 왜 계속 해?"까지).

---

## 1차(sim-C)와 비교

| 항목 | 1차(옛 코스) | 2차(새 코스) |
|---|---|---|
| 20분 초과 일수 | 4일(25·24·22·30분), 초과분 합계 21분, 최대 30분 | 4일(21·24·23·21분), **초과분 합계 9분, 최대 24분** |
| 평균 하루 시간 | 22.0분 | 21.1분(설계 예상 18.7분보다 약 2.4분 길게 걸림) |
| Day 7 힌트 없이 | JJ 19줄: **성공 8 / 부분 7 / 실패 4** (Mikey 줄은 시험 안 함) | JJ 18줄: **8 / 8 / 2**, Mikey 18줄: **7 / 7 / 4**, 합계 36줄 **15 / 15 / 6** |
| 성공한 줄의 길이 | 전부 1~3단어 | 1~5단어(S3-1 같은 5단어는 부분), 성공 15줄 대부분 1~3단어 → **긴 줄이 입에 안 붙는 점은 같음** |
| 다시 말하기 수준 | 6문장 모두 1~3단어 외침(요약 문장 없음) | 요약 문장 틀 3/6(2개는 힌트 필요), 9/12점. 나머지는 대사 조각 |
| 막힌 문장 상위 5 | ① S1-2 There's a drawing of a ladder here. ② S2-6 Let's run over to this side. ③ S3-6 Just do what I do. ④ S5-1 Let's head to a door. ⑤ S1-7 maze / S4-5 second key | ① **S6-2 Let's set up a trap and find out.** ② **S5-1 Oh, there's a door here, but it's locked.** ③ **S5-2 Do we need to find the key?** ④ **S4-3 Let's go find the other two.** ⑤ **S1-6 Oh, should we go that way?** |
| 포기 신호 | Day 1·3·6·7에 "그만하고 싶다" | "다음 거 해도 돼?"(D1), "이거 왜 계속 해?"(D5) 정도, 1차보다 약함 |
| 하루 새 정보량 | Day 1에 단어 15 + 그림 6 + 줄 7 | 매일 6줄 고정, Day 1 단어는 5개만 |

**나아진 점**: ① 1차의 최악 문장(drawing of a ladder, Just do what I do 등)이 사라져 Day 1~3 포기 신호가 줄었음. ② Day 6 폭주(30분)가 24분 이하로 줄고 최대 초과가 작아짐. ③ 사다리·고르기·소리 지르기 같은 놀이가 집중 회복 지점이 됨. ④ Day 7 실패 줄이 줄어듦(JJ 4→2). ⑤ 요약 문장 덕에 다시 말하기에서 문장이 나옴.
**그대로인 점**: 20분 초과가 4일로 같고(Day 5·6은 M 때문에 설계보다 4~5분 길게 걸림), **성공한 줄은 여전히 짧은 줄뿐**이며, 긴 줄(5~8단어)은 7일이 지나도 힌트 없이 입에서 안 나옴.

---

## 새 코스에서 아직 남은 문제 — 우선순위 5개

1. **장면 5 줄 1·2, 장면 6 줄 2(8·7·8단어)가 여전히 벽.** S5-1 `Oh, there's a door here, but it's locked.`(Day 5, N2·사다리·N4에서 7시도, 결과 ◐), S5-2 `Do we need to find the key?`(Day 5 Mikey, ◐ → Day 7 ✕), S6-2 `Let's set up a trap and find out.`(Day 6 JJ, 8시도 ◐ → Day 7 ✕). 이 세 줄이 Day 5·6을 24·23분으로 만들고 포기 신호를 만든 주범임. 설계에서 "③ 3줄만 있다"고 했지만 그 3줄이 Day 5·6 한가운데(N4 직전)에 있고 사다리 ③→④로 풀리지 않음.
2. **누적 복습 일정에 구멍 — Mikey 줄이 빠짐.** 복습 목록(§E-1)은 JJ 줄 14/15, Mikey 줄 9/15만 포함. 한 번도 복습 안 된 Mikey 줄 6(S1-6, S2-3, S3-6, S4-4, S5-2, S5-4)이 Day 7에서 4개 실패 + 2개 부분. 장면 6은 Day 6 이후 복습이 아예 없고, 설계가 "내일 다시"로 표시한 줄(S1-6, S4-3, S4-5)도 자동 복습에 안 들어가 있음.
3. **힌트 단계 H1·H3·H4가 이 아이에게는 맞지 않음.** (a) H1(글자)은 못 읽는 단어(`searching`, `second`, `there's`) 줄에서 힌트가 아님 → 오히려 H2(첫 2~3단어 소리)가 쉬움(S1-3·S4-1·S6-1 등에서 H2에서 갑자기 성공). (b) H3·H4에서 "그림만 + 소리 없음"이면 **한 장면 그림이 6줄에 모두 같아** 아이가 어떤 줄을 말할지 모름(S3-3 Day 3 H4에서 S3-1을 말함). (c) 부분 성공 시 단계 규칙이 없고, H2 성공은 "남은 부분만 말하면 되는" 약한 성공임.
4. **사다리 ④와 사다리 사용 범위.** ④(두 문장·but/and 포함 문장)는 7개 모두 부분/실패, 특히 3-a ④ `…The monster can hear us.`(hear/here 혼동, Day 3)와 2-a ④. ③은 대사 줄 자체와 겹쳐 새 문장이 거의 늘지 않음(새로 만든 문장 3개). 13개 중 6개 사다리(1-b, 2-c, 3-b, 4-b, 5-b, 6-b)는 일정표에 없어 한 번도 안 나옴.
5. **장면 3 이야기-요약 불일치와 이해 단절.** 요약 `We have to be quiet.`의 `quiet`이 장면 3 대사 어디에도 없음(Day 7 그림 3 ★1). S3-5 `Hmm. See?`(Day 3)는 살금살금 걷는 그림이 없어 "뭘 봐?"가 되고, S3-6 `Woah, it really works.`(Day 3·7)는 아이가 이유(조용히 걸었더니 안전)를 연결 못 해 ◐/✕.

---

## 설계에서 고치면 좋은 것

- **긴 줄 쪼개기**: S5-1을 `There's a door here.` + `It's locked.`(두 줄 또는 하나의 사다리 ④), S6-2를 `Let's set a trap.` 수준으로(`and find out`은 듣기 전용), S5-2는 `Where's the key?` 같은 짧은 질문으로 바꾸거나 컴퓨터 줄로 돌리기(아이가 말하지 않는 줄). 자막에 있는 줄만 써야 한다면 줄을 두 개로 나눠 `내일 다시`에서 한 줄씩 제공.
- **복습 목록 재설계**: 역할 균형(JJ/Mikey 각 3줄), "어제 내일 다시 표시된 줄 자동 포함", 장면 6 줄은 Day 7 전에 한 번(예: Day 6 끝 E 또는 Day 7 W). 일정표가 정한 줄 번호가 아니라 **기록 기반**(막힌 줄 상위 3개)으로 고르는 쪽이 더 안전.
- **힌트 순서 조정 또는 선택**: 못 읽는 아이는 H1 대신 H2를 먼저(첫 2~3단어 소리 → 글자 → 한국어 → 없음). H3·H4에도 **앞 줄 소리**를 들려주기(역할극은 앞 줄이 가장 큰 단서). 같은 장면 그림만 보여 줄 때는 "이 줄의 순서(3번째)" 표시나 줄 번호 아이콘 필요. 부분 성공은 "유지"라고 명시.
- **사다리 ④ 낮추기**: ④를 "한 단어 더 붙이기"(예: `…here, but it's locked`를 `It's locked.`로 분리) 또는 선택 칸으로 두고, ③에서 끝낸 날은 "성공"으로 보기. 안 쓴 사다리 6개를 R 일정에 하루 1개씩 넣거나 설계 문장을 "13개 중 7개만 사용"으로 고치기.
- **D1 질문 중복**: D1 질문은 아이가 Mikey로 방금 말한 S1-6과 같음 → 아이가 JJ일 때만 쓰거나 D1 질문을 다른 짧은 줄(`Which way?`)로. 고르기 선택지에서 아이는 **가장 짧은 말(Run!/Yeah!/Be careful)만 고름** → 긴 선택지는 부모 권유가 필요하니 짧은 쪽을 같은 길이로 맞추거나 두 번째 선택도 한 번 해 보기.
- **M(이어 하기)·시간**: Day 5·6 M이 설계 3분 → 실제 3~4분이고 20분째에 시작해 집중이 끊김. M은 R 앞쪽(10분 이전)으로 옮기거나 Day 7로 모으고, "오늘은 여기까지" 버튼이 있으면 아이가 M을 매번 건너뛸 위험이 있음(Day 5·6 모두 누르려 함). M 고정 역할(JJ→Mikey) 때문에 장면 1의 Mikey 줄(S1-3·S1-6)과 장면 2의 JJ 줄은 Day 5에서 입에 안 올림.
- **발음 비교 듣기**: Day 1에는 재미있으나 Day 3부터 내 소리를 들을 때 소리가 작아지고(S1-6, S3-6) 마이크를 가림. 틀린 줄에서는 "내 소리" 생략을 허용하고 정답만 두 번 들려주기. 녹음이 기기 안에서만 쓰인다는 설명이 아이 눈높이로 필요(§G-9는 홈 화면 앱 녹음 권한도 미확인).
- **요약 문장**: `quiet`처럼 대사에 없는 단어는 W에서 그림(손가락 입에)과 함께 소개하거나 `We have to be quiet.` 대신 대사에 있는 말(`Don't move.`)로 요약. W의 "그림 한 장당 첫 줄"(§0)과 "요약 문장 듣기"(§E-1) 설명이 달라서 하나로 통일.
- **S3-5 `Hmm. See?`**: 그림에 걷는 모습이 없으면 의미 없음(§J의 영상 확인 1건) → 선택 그림 "잡힌 마이키"와 "살금살금 JJ" 2장 권장.
- **Day 7 시간**: 판당 5분은 H4로 36줄을 하기에 짧음(실제 6~6.5분). 판 2를 Day 6 끝으로 일부 이동하거나 Day 7을 22분으로 인정.

---

*한 줄 주의: 이 결과는 AI가 아이를 흉내 낸 추정이라 실제 아이와 다를 수 있어요.*
