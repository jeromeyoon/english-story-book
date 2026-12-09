# jjmikey BACKROOMS 코스 v2 — 시뮬레이션 아이(B) 3차 기록

> **주의: 이 문서는 AI가 7살 아이를 흉내 낸 추정이며 실제 아이와 다를 수 있어요.** 앱·교재 데이터·코드는 바꾸지 않았고 커밋하지 않았어요. 설계는 `docs/jjmikey-course7.md`(v2), 비교 대상은 `docs/jjmikey-sim2-B.md`(v1 설계의 2차 결과, 같은 아이 설정)예요.

## 0. 설정과 가정

- 아이(sim2-B와 동일): 학원 1년, 쉬운 단어 약 300개(what, this, no, oh, look, go, run, key, door, like, we, here, a, the …)를 알아듣고 I like… / This is…를 조금 읽음. 발음은 서툴지만(th→ㄷ/ㅆ, r/l 혼동, 끝소리에 "으" 붙임: 스탑, 락트) 말하기는 좋아함. 하루 15~20분, 부모는 가끔(하루 2~3분).
- 아이는 그날 앱이 보여 주는 것만 알고, 밤새 줄의 일부만 기억. **항상 Mikey를 먼저 고르고**(주황 후드가 웃겨서) 판 2에서 JJ를 함. 재미있는 쪽·짧은 쪽·아는 쪽을 고르는 아이.
- **판정은 1단계**: ① 소리 감지(줄 단어 수 × 0.25초 이상) ② 아이 체크 `영어로 말했어요(영)` / `한국어로 말했어요(한)` / `잘 모르겠어요(모)` ③ 하루 끝 부모 확인. 아이 체크 행동 가정: 한국어 문장이나 "몰라"가 나오면 대체로 정직하게 `한`/`모`를 누름(70%). **한국어 단어가 섞인 영어("Let's 스타트 서치")나 발음·단어가 틀린 줄은 자기는 영어라고 믿으니 `영`을 누름.** 지치면(Day 3 이후 후반부) 소리만 내고 `영`을 누르는 일이 생김.
- 표기: `S장면-줄`, J=JJ 줄·M=Mikey 줄, ✓ 성공(어색한 발음은 있어도 줄 전체가 들림) / △ 부분(단어 빠짐·바뀜·한국어 섞임) / ✗ 실패(한국어·침묵·웅얼거림). 체크 열은 아이가 누른 버튼. "시도"는 입을 연 횟수(N2 + N4/R). 시간은 모두 AI 추정.
- 힌트 단계는 설계 그대로: H1 그림 + 전체 소리 한 번 → H2 첫 2~3단어 소리(2단어 이하 줄은 건너뜀) → H3 상대 앞 줄 소리 + 아이콘 → H4 그림 + 줄 번호 점 + 앞 줄 소리. 영어 시도만 승급, 2번 연속 0이면 한 칸 내림, 한 줄 3번까지, 부분 성공은 단계 유지 + ☆.

---

## 일별 시간표 (설계 vs 실제, 분)

| Day | 새 장면 | S | W | R | N1 | N2 | N3 | N4 | N5 | E | **설계** | **실제** | 차이 | 20분 초과 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 1.5 | 2.3 | — | 2.2 | 3.8 | 2.2 | 4.2 | 1.2 | 1.6 | 16.0 | **19.0** | +3.0 | 아니오 |
| 2 | 2 | 0.6 | 1.2 | 2.8 | 2.0 | 2.7 | 2.8 | 4.0 | 1.2 | 1.7 | 17.5 | **19.0** | +1.5 | 아니오 |
| 3 | 3 | 0.6 | 1.8 | 2.8 | 3.0 | 3.4 | 2.8 | 4.0 | 1.0 | 1.6 | 18.5 | **21.0** | +2.5 | **예(+1.0)** |
| 4 | 4 | 0.5 | 1.7 | 2.8 | 2.2 | 3.6 | 2.8 | 4.3 | 0.9 | 1.6 | 18.5 | **20.4** | +1.9 | **예(+0.4)** |
| 5 | 5 | 0.5 | 2.2 | 2.8 | 2.0 | 2.8 | 2.8 | 4.3 | 0.9 | 1.5 | 18.5 | **19.8** | +1.3 | 아니오(0.2 남김) |
| 6 | 6 | 0.5 | 2.3 | 2.8 | 2.4 | 3.0 | 2.8 | 4.5 | 1.0 | 1.6 | 18.5 | **20.9** | +2.4 | **예(+0.9)** |
| 7 | — | 0.5 | (포함) | 2.8 | — | — | 2.2 | 판1 5.5 + 판2 5.0 | — | 다시말하기 3.8 + 마무리 1.7 | 18.5 | **21.5** | +3.0 | **예(+1.5)** |

- 설계보다 평균 **+2.2분** 길어요(설계가 이미 약 1.5분 여유를 뒀는데도). 늘어난 곳: S의 마이크·캐릭터 설정(Day 1 +0.5), 발음 비교 듣기(+0.5~0.8/일, 자기 목소리에 웃음), N4의 "이제 나는 JJ!" 교대 화면과 재시도(+0.3~0.8), Day 3 부모 설명(N1 +0.5), Day 6 새 덫 그림(N1 +0.4), Day 7 판당 36줄(+1.0).
- **17분 규칙이 거의 소용없었어요.** 활동 순서가 S→W→R→N1→N2→N3→N4→N5→E라서 17분이 되는 때(Day 2·3·4·5·6은 N4 끝~N5 시작)는 R·N3가 이미 끝난 뒤예요. 건너뛸 수 있는 것 중 **N5 판 2 반대쪽 시도만 남아** 하루 0.3~0.5분만 줄었어요. "오늘은 여기까지" 버튼도 같은 이유로 의미가 작았어요(부모가 누르지 않아도 되는 시점에 이미 늦음).

---

## Day 1 — 장면 1 "A new place" (설계 16.0분 → 실제 19.0분)

**(a) 새 것**: 새 줄 6(J: What's this? / Let's start searching. / This place looks huge. · M: A monster? / Let's get out of here. / Should we go that way?), 사다리 1-a 1개, 고르는 순간 D1, 단어 카드 `dungeon`·`monster`, 요약 `We are in a dungeon.`. **모르는 단어 4**(dungeon, huge, searching, should; monster는 소리만 알고 철자는 모름). 캐릭터 고르기 → Mikey. W에서 그림 6장을 한꺼번에 봄(장면 2~6은 그냥 구경).

**(b) 막힌 곳**
- S1-6 `Should we go that way?`(M) — **뜻+억양**: should=슈드, 평서문처럼 "We go that way"로 끝이 안 올라감(5단어).
- S1-4 `Let's start searching.`(J) — **발음**: searching → "서치/서칭", start → 스타트.
- S1-5 `This place looks huge.`(J) — **발음+뜻**: huge → "휴지"(한국어 휴지와 같아서 웃음), looks → 룩스.
- 쉬움: What's this? / A monster? / Let's get out of here(Let's go를 앎).

**(c) 시도·힌트**

| 줄 | 시도(N2+N4) | 단계 흐름 | 실제 말 | 체크 |
|---|---|---|---|---|
| S1-1 What's this? (J) | 1+1 | H1 ✓ → H3 ✓ | "왓츠 디스" | 영 |
| S1-2 A monster? (M) | 1+1 | H1 ✓ → H3 ✓ | "어 몬스터?" | 영 |
| S1-3 Let's get out of here. (M) | 2+1 | H1 △ → H1 ✓ → H2 ✓ | "Let's get out of… 히어" | 영 |
| S1-4 Let's start searching. (J) | 2+2 | H1 △(영 통과) → 판 2 H2 △ | "Let's 스타트… 서치" → "Let's start… 서칭" | 영, 영 (△인데 승급 처리됨) |
| S1-5 This place looks huge. (J) | 2+3 | H1 △ → H2 △ → H2 △ | "This place… 룩스 휴지" → "This 플레이스 huge" | 영, 영, 모 |
| S1-6 Should we go that way? (M) | 3+2 | H1 △ → H2 ✗(웨이만) → H2 △ | "슈드 위 고 댓 웨이" → "We go that way?" | 영, 모, 영 |

- 사다리 **1-a**: ① Let's go ✓ ② Let's get out ✓ ③ Let's get out of here ✓(S1-3과 같아 쉬움) ④(도전) `A monster? Let's get out of here.` — 방금 한 두 줄을 잇는 것이라 부분 성공(△). 이날만 ④를 해 봄("도전" 배지가 반짝여서). **최고 ④(△)**.
- D1 `Which way?`: ① `This way.`(this를 아는 말) 선택 → `Okay, let's go.` 판 2에서 **`Over here.`가 반짝**하자 눌러서 "오버 히어" ✓(영) → ★0.5 보너스에 신남. 이날만 반대쪽 유도가 실행됨(N5가 16.2분에 시작, 17분 전).
- 소리 감지: 모든 시도 통과. 체크가 거짓인 줄은 S1-4·S1-5(△인데 영)뿐이고 악의는 없음.

**(d) 두 역할**: 판 1 Mikey: S1-2 ✓, S1-3 ✓, S1-6 △. 판 2 JJ: S1-1 ✓, S1-4 △, S1-5 △. **JJ가 더 어려움**(두 줄이 발음 부담). 사다리는 1-a ④까지.

**(e) 집중·느낌**: 그림 6장 훑기와 카드 `monster`는 "몬스터다!" 하며 재미있어 함. 발음 비교 듣기에서 자기 목소리에 웃어 두 번 더 들음(+0.8분). N2 3.3분째 S1-5 두 번째에서 시들했지만 H2 소리 힌트로 이어짐. "이제 나는 JJ!" 교대 화면은 캐릭터 그림이 있어 불평 없이 넘어감(sim2의 "왜 바꿔?" 없음). 요약 `We are in a dungeon.`은 W 카드 덕분에 "We are in a… 던전"까지 따라 함(부모 도움 없음). sim2 Day 1(20분, 7개 모르는 단어)보다 **편함**.

---

## Day 2 — 장면 2 "Chased!" (설계 17.5분 → 실제 19.0분)

**전날 기억**: What's this? / A monster? / Let's get out. S1-4는 "Let's… 서치", S1-5는 "This place… 휴지", S1-6은 "Should… 몰라".

**(a) 새 것**: 새 줄 6(M: There's something there. / Oh, no. / Where do we go? · J: That's the monster. / It's chasing us. / Hurry.), 사다리 2-a(새)·1-b(복습), D2. **모르는 단어 3**(something, chasing, hurry). 요약 `A monster chases us.`은 줄 안 단어라 카드 없음. 누적 W: Day 1 요약 + 오늘 요약 따라 말하기(1.2분).

**복습 R(JJ S1-1·S1-4, Mikey S1-3·S1-6)**: S1-1 H3 ✓(영) / S1-4 H2 △ "Let's start… 서칭"(영, 승급 처리) / S1-3 H2 ✓ / **S1-6 H2 ✗✗**: "뭐였더라" (모) → "Should… 몰라"(모) → 2번 연속 0이라 H1로 내려가 소리를 듣고 △ "Should we go… 웨이"(영). R이 2.8분(설계 2.5).
- R이 "JJ 2줄 → Mikey 2줄" 이름표로 묶여 나옴. 아이는 "JJ부터네"라고 한 번 중얼거렸지만 괜찮았음(Mikey를 먼저 하고 싶어 함).

**(b) 막힌 곳**
- S2-1 `There's something there.`(M) — **발음**: th 두 번 + something → "데어스 썸띵 데어".
- S2-4 `It's chasing us.`(J) — **발음**: chasing → "체이싱/쳐이싱", us 탈락.
- S2-5 `Hurry.`(J) — "허리"(한국어 허리와 겹쳐 웃음, 기억엔 도움).
- 쉬움: That's the monster. / Oh, no. / Where do we go?

**(c) 시도·힌트**

| 줄 | 시도(N2+N4) | 단계 흐름 | 실제 말 | 체크 |
|---|---|---|---|---|
| S2-1 There's something there. (M) | 3+2 | H1 △ → H1 △ → H2 ✓ | "데어스 썸띵 데어" → "There's something there" | 영, 영, 영 |
| S2-2 That's the monster. (J) | 1+1 | H1 ✓ → H3 ✓ | "댓츠 더 몬스터" | 영 |
| S2-3 Oh, no. (M) | 1+1 | H1 ✓ → H3 ✓ | "오 노" | 영 |
| S2-4 It's chasing us. (J) | 3+2 | H1 △ → H1 ✓ → 판 2 H2 ✓ | "It's 체이싱" → "It's chasing 어스" | 영 |
| S2-5 Hurry. (J) | 2+1 | H1 ✓ → H3 ✓ | "허리!" | 영 |
| S2-6 Where do we go? (M) | 2+2 | H1 ✓ → H2 ✓ → H3 △ | "Where… do we go?" | 영 |

- 사다리 **2-a**: ① Run! ✓ ② We got to run. △("We got run") ③ `We got to run. Hurry.` ✓ ④(도전, 8단어 3문장) `We got to run. It's chasing us. Hurry.` 시도 → "We got to run… 몬스터… hurry" ✗. 설계의 "여기까지도 멋져요!" 문구가 나와서 짜증 없이 넘어감("어려워" 한 마디, sim2의 짜증보다 약함). **최고 ③**.
- 사다리 **1-b**(복습): ① Huge! ✓ ② This place is so huge. △ ③ `This place looks huge.` △("This place… huge"). **최고 ③ △**.
- D2 `Behind you.`: ① `Run!` 선택(항상 외치기 좋아함) → `Come on.`. **판 2 반대쪽 유도 건너뜀**(N5가 16.1분에 시작해 17분 넘음): `Hide!`는 못 해 봄.
- 체크 관련: S2-4·S2-1 △를 `영`으로 눌러 승급(앱은 성공으로 봄). `모`는 R의 S1-6에서만 눌렀음.

**(d) 두 역할**: Mikey(S2-1만 어려움), JJ(S2-4 chasing). **비슷함**(어려운 줄 1개씩). 사다리는 2-a ③, 1-b ③(△).

**(e) 집중·느낌**: "Run!" "Hurry!" 외치기가 최고 순간. R에서 S1-6이 막혀 잠깐 시무룩했지만 H1으로 내려가 바로 성공해서 회복(sim2 "나 하나도 기억 안 나"까지는 안 감 — **한 칸 내림 규칙이 효과**). N4 판 2 마지막에 하품. 총 19.0분.

---

## Day 3 — 장면 3 "Be quiet!" (설계 18.5분 → 실제 21.0분)

**전날 기억**: That's the monster / Hurry(허리) / Run! / Where do we go / It's chasing… S2-1은 "There's… 썸띵"만.

**(a) 새 것**: 새 줄 6(J: Oh no, Mikey, don't move. / No, Mikey, stop. / Let's keep crouching. · M: What do you mean? / I died. / Woah, it really works.), 사다리 3-a(새)·2-b(복습), D3, 단어 카드 `quiet`. **모르는 단어 5**(died, crouching, quiet, mean, really). 부모가 와서 "게임에서 잡혔어 + 소리 내면 안 돼"를 설명하고 같이 쪼그려 걸어 봄(N1 3.0분, 설계 2.5).

**복습 R(JJ S2-5·S1-4(2번째), Mikey S2-1·S2-6)**: Hurry H3 ✓ / S1-4 H2 △ "Let's start… 서치"(영) / S2-1 H2 ✓ / S2-6 H2 ✓. 4줄 중 완전 3. 어제 ☆/내일 다시 줄이 없어서(아이가 △를 모두 `영`으로 눌러서) **고정 목록 그대로** 나옴.

**(b) 막힌 곳**
- S3-6 `Woah, it really works.`(M) — **발음+뜻**: really의 r, works의 -ks, work를 "일하다"로 알아 "일해?" 오해. 4단어지만 이날 가장 어려움.
- S3-1 `Oh no, Mikey, don't move.`(J) — **발음+길이**: don't → 돈, "Mikey, no move"로 단축(5단어).
- S3-2 `What do you mean?`(M) — **뜻**: 역할극 중 **한국어로 "무슨 말이야?"**라고 연기해 버림.
- S3-5 `Let's keep crouching.`(J) — 쪼그려 걷기 동작과 같이 하면 오히려 쉬움. crouching → "크라우칭".
- 쉬움: No, Mikey, stop. / I died.(웃겨서 가장 쉬움)

**(c) 시도·힌트**

| 줄 | 시도(N2+N4) | 단계 흐름 | 실제 말 | 체크 |
|---|---|---|---|---|
| S3-1 Oh no, Mikey, don't move. (J) | 3+3 | H1 △ → H1 △ → 판 2 H2 △ | "Oh no, Mikey, 돈 무브" → "Oh no, Mikey, no move" | 영, 영, 영 |
| S3-2 What do you mean? (M) | 3+2 | H1 ✗(한국어 연기) → H1 △ → H1 ✓ → H2 ✓ | "무슨 말이야?" → "What do… 미인?" → "What you mean?" | **한**(정직), 영, 영, 영 |
| S3-3 No, Mikey, stop. (J) | 1+1 | H1 ✓ → H3 ✓ | "No, Mikey, 스탑" | 영 |
| S3-4 I died. (M) | 1+1 | H1 ✓ → H3 ✓ | "아이 다이드" | 영 |
| S3-5 Let's keep crouching. (J) | 2+2 | H1 △ → H1 ✓ → 판 2 H2 ✓ | "Let's keep… 크라우칭"(동작과 함께) | 영 |
| S3-6 Woah, it really works. (M) | 3+3 | H1 ✗ → H1 △ → H2 △ → **H3 소리만 + `영`** | "Wow… 몰라" → "Wow it… 웍스" → (소리만) "음 음 음~" | 모, 영, 영, **영(소리만 낸 거짓)** |

- S3-6의 N4 판 1 세 번째 시도는 **소리만 내고 `영`을 누른** 첫 사례예요. 그 줄은 "음 음 음~"(약 1.4초, 임계 4단어×0.25=1.0초 통과)이었고, 앱이 H3 성공으로 기록해 **H4로 승급**. 이 줄은 다음 날 R이 "H4의 한 칸 아래 = H3"에서 시작해 실패가 나는 것을 보게 돼요(Day 4).
- 사다리 **3-a**: ① Stop. ✓ ② Don't move. ✓ ③ Mikey, don't move. ✓ ④(도전) `Don't move. Let's keep crouching.`을 시도, 자기가 좋아하는 쪼그려 걷기 동작으로 "Don't move. Let's keep… 크라우칭" △. **최고 ④(△)**. 사다리 **2-b**(복습): ① Hurry ✓ ② It's chasing us ✓ ③ `That's the monster. It's chasing us.` ✓(두 줄 다 최근에 한 줄). **최고 ③**.
- D3 `It's getting closer.`: ① `Hang on.`은 hang(매달리다)이라 뜻을 몰라 건너뜀, ② `Watch out.` 선택("워치 아웃") → `That was close.`(close를 "닫아"로 오해해서 한 번 갸웃). **판 2 반대쪽은 건너뜀**(17분 넘음).

**(d) 두 역할**: Mikey가 더 어려움(S3-2 한국어 연기, S3-6 3번째에서 거짓 체크). JJ의 S3-1은 발음 부담이지만 S3-3·S3-5는 쉬움. 사다리는 3-a ④(△), 2-b ③.

**(e) 집중·느낌**: 부모와 같이 쪼그려 걷기·"쉿!"이 이날 최고 순간(`quiet` 카드가 동작과 연결되어 "콰이엇"을 기억). `I died.`는 웃으며 반복. N4 판 1 후반 S3-6에서 "이거 어려워" 하며 부모를 쳐다보고, 소리만 내고 지나감. 17분째가 N4 중간이라 D3 판 2 반대쪽만 건너뜀. 총 21.0분(+1.0 초과), 마지막 E의 누적 요약("We are in a dungeon. A monster chases us. We have to be quiet.")은 `quiet`을 건짐.

---

## Day 4 — 장면 4 "Find the keys" (설계 18.5분 → 실제 20.4분)

**전날 기억**: Don't move / No Mikey stop / I died / "Let's keep… 크라우치". S3-2는 "What… 미인", S3-6은 "Wow… 몰라". 장면 2는 There's something there가 "There's… 썸띵"으로 흐림.

**(a) 새 것**: 새 줄 6(J: We found the first key. / Let's try the next one. / Okay, one more to go. · M: Oh, sweet. That's great. / We got the second key. / That's the final key.), 사다리 4-a(새)·3-b(복습), D4. **모르는 단어 6**(found, first, second, final, sweet, `one more to go` 숙어). 손가락으로 1·2·마지막 세기는 N1에서 함(부모 안내문대로).

**복습 R(JJ S3-1·S3-5, Mikey S3-2·S3-6)**: S3-1 H2 ✓ "Oh no, Mikey, 돈 무브" / S3-5 H2 ✓ "Let's keep crouching"(동작) / S3-2 H2 ✓ / **S3-6은 앱 기록이 H4라서 H3에서 시작**: 앞 줄 `Let's keep crouching.` 소리만 듣고 "Woah… 몰라"(모) → 또 "Wow… 몰라"(모) → 2번 연속 0 → H2로 내려가 "Woah, it…" 소리 듣고 "Wow it… 웍스" △(영). R 3.0분(+0.5, 거짓 승급 때문에 한 번 더 말함).

**(b) 막힌 곳**
- S4-5 `Okay, one more to go.`(J) — **뜻(숙어)**: "원 모어 투 고"를 숫자 읽기("1 더 2 가")로 외움. 가장 큰 막힘(5단어).
- S4-1 `We found the first key.`(J) — **발음+뜻**: found=파운드, first=퍼스트, 그리고 **S4-4와 섞임**: "We got the first key".
- S4-4 `We got the second key.`(M) — **발음**: second=세컨.
- S4-2 `Oh, sweet. That's great.`(M) — **뜻**: sweet=사탕으로 앎(부모 안내문 필요), 두 문장.
- 쉬움: That's the final key.(final=파이널을 앎), Let's try the next one.(try, next를 앎 — v1의 `other two`보다 훨씬 쉬움).

**(c) 시도·힌트**

| 줄 | 시도(N2+N4) | 단계 흐름 | 실제 말 | 체크 |
|---|---|---|---|---|
| S4-1 We found the first key. (J) | 3+3 | H1 △ → H1 ✓ → 판 2 H2 ✓ → H3 **△(got 바뀜)** | "We 파운드 the 퍼스트 키" → "We got the first key" | 영 ×3 |
| S4-2 Oh, sweet. That's great. (M) | 2+2 | H1 ✓ → H2 ✓ → H3 ✓ | "Oh 스윗. That's great" | 영 |
| S4-3 Let's try the next one. (J) | 2+2 | H1 △ → H1 ✓ → 판 2 H2 ✓ | "Let's try… next… 원" → "Let's try the next 원" | 영 |
| S4-4 We got the second key. (M) | 3+2 | H1 △ → H1 ✓ → H2 ✓ | "We got the 세컨 키" | 영 |
| S4-5 Okay, one more to go. (J) | 4+3 | H1 ✗ → H1 ✗ → H1 ✗ → **내일 다시 표시**, 판 2 H1 △ | "Okay… 몰라" → "Okay one more… 음" → "아 몰라" → "Okay 원 모어 투 고" | 모, 모, 모, 영 |
| S4-6 That's the final key. (M) | 2+2 | H1 ✓ → H2 ✓ → H3 ✓ | "That's the 파이널 key" | 영 |

- 사다리 **4-a**: ① A key. ✓ ② We got the key. ✓ ③ `We got the second key.` △(second 흐림) ④ 시도 안 함("길어"). **최고 ③(△)**. 사다리 **3-b**(복습): ① I died. ✓ ② It got me. ✓ ③ The monster got Mikey. ✓ ④(도전) `The monster got Mikey. I died.` — **I died가 재미있어서** 스스로 시도, ✓. **최고 ④(✓)**.
- D4 `There are more lockers here.`(lockers를 모름): ① `Look.` 대신 ② `Careful.` 선택("케어풀") → 반응 `I'm scared.`에 깔깔. 반대쪽 `Look.`은 건너뜀(17.9분).
- S4-5가 3번 실패해 **"내일 다시"** 표시(설계대로 작동: 정답 소리 한 번 더 듣고 넘어감). 아이는 안도.
- 하루 끝 **부모 확인 화면**: 막힌 줄은 S4-5(내일 다시), S3-2(한국어 연기, 어제 `한`을 눌렀으므로 목록에 있음 — 오늘 표시는 아님)였고, **어제 S3-6에서 소리만 내고 `영`을 누른 건 화면에 안 나타남**. 부모는 취소할 근거가 없어 그대로 확인(통과 취소 0건).

**(d) 두 역할**: **JJ가 더 어려움**(S4-1·S4-5 막힘, 둘 다 5단어). Mikey 줄은 sweet·second만 약간. 사다리 4-a ③(△), 3-b ④(✓).

**(e) 집중·느낌**: 열쇠 세 개를 찾는 그림과 손가락 세기가 재미있음. S4-5 세 번째 실패에서 "나 이거 몰라" → "내일 다시" 표시가 뜨자 곧바로 기분 회복(sim2 S4-3 5번 시도보다 좌절이 짧음). R의 S3-6이 두 번 몰라 나왔을 때 "나 하나도 기억 안 나" 하고 가라앉았으나 H2로 내려가 해결. 14분 무렵 "엄마 아직도 해?" 한 번. 총 20.4분.

---

## Day 5 — 장면 5 "The locked door" (설계 18.5분 → 실제 19.8분)

**전날 기억**: Oh sweet / We got second key / one more… / "Let's try the next one"(일부). S4-1은 "We got… key", S4-5는 "원 모어".

**(a) 새 것**: 새 줄 6 중 **말하기 5개**(J: Oh, there's a door here. / There it is! / Please work. · M: But it's locked. / I found another one.) + **듣고 따라만 1개**(S5-6 `Oh, we got it.`; 설계에 5장면의 어느 줄이 감탄 줄인지 적혀 있지 않아 앱이 S5-6으로 처리한다고 가정). 사다리 5-a(새)·4-b(복습), D5, 단어 카드 `open`. **모르는 단어 3**(locked, another, open). 새 그림에 열쇠가 둘 보여서 `another one`이 통함.

**복습 R(JJ S4-1·S4-5, Mikey S4-2·S4-4)**: S4-1 H2 ✓ "We found… the first key" / **S4-5 H2: "Okay, one…" 소리 → 아이가 "으음~"(1.3초)만 내고 `영` 누름(거짓)** — "그냥 눌러도 되네" 하며 웃음 / S4-2 H3(어제 H3 성공 → 한 칸 아래 H2) ✓ / S4-4 H2 ✓ "We got second key".

**(b) 막힌 곳**
- S5-2 `But it's locked.`(M) — **발음**: locked → "락/락트", **rock로 들려 굳음**(부모 안내문의 오해 그대로).
- S5-4 `I found another one.`(M) — **발음**: another → "어나더 원", found는 Day 4 덕분에 쉬움.
- S5-1 `Oh, there's a door here.`(J) — th·there's 정도, 5단어지만 "There's a door here" 틀이 쉬움.
- S4-5(복습) — 여전히 막힘.
- 쉬움: There it is! / Please work.(가장 신나는 줄)

**(c) 시도·힌트**

| 줄 | 시도(N2+N4) | 단계 흐름 | 실제 말 | 체크 |
|---|---|---|---|---|
| S5-1 Oh, there's a door here. (J) | 2+2 | H1 ✓ → 판 2 H2 ✓ → H3 △ | "Oh, 데어즈 a door… 히어" | 영 |
| S5-2 But it's locked. (M) | 2+2 | H1 △ → H1 ✓ → H2 ✓ | "벗 잇츠 락" → "But it's **rock**" | 영 (틀린 단어인데 자기는 맞다고 믿음) |
| S5-3 There it is! (J) | 1+1 | H1 ✓ → H3 ✓ | "데어 잇 이즈!" | 영 |
| S5-4 I found another one. (M) | 2+2 | H1 △ → H1 ✓ → H2 ✓ | "I 파운드 어나더 원" | 영 |
| S5-5 Please work. (J) | 1+2 | H1 ✓ → H3 ✓ (연기) | "Please 워크!" | 영 |
| S5-6 Oh, we got it. (M) | 듣고 따라 1 | H1 ✓ | "Oh, we got it!" | 영 |

- 사다리 **5-a**: ① A door. ✓ ② There's a door. ✓ ③ There's a door here. ✓ ④(도전) `Oh, there's a door here, but it's locked.`(S5-1+S5-2 합친 8단어) → "Oh, there's a door here… 벗 락" △. **최고 ④(△)**. 사다리 **4-b**(복습): ① Next one ✓ ② Try the next one ✓ ③ `Let's try the next one.` ✓. **최고 ③**.
- D5 `Maybe this is the exit.`: ① `Let's go.`(아는 말) 선택 → `Yay.`. `Oh, wait.`는 못 봄(N5 판 2 반대쪽은 17.4분이라 건너뜀).

**(d) 두 역할**: Mikey가 약간 더 어려움(`locked`→rock, another). JJ의 S5-1은 길이가 5단어지만 틀이 쉬움. sim2의 8단어 `Oh, there's a door here, but it's locked.`(11번 시도)에 비해 **이 장면은 눈에 띄게 편해짐**.

**(e) 집중·느낌**: `open` 카드를 문 여는 동작과 함께 하면서 "Please work!" 연기가 하이라이트. 8~9분째 R의 S4-5에서 거짓 체크를 하고 "별 나와!"라고 말함 → **이날부터 "일단 영 누르기"를 발견**(Day 6에 반복). 총 19.8분, 20분 안.

---

## Day 6 — 장면 6 "Trap and escape" (설계 18.5분 → 실제 20.9분)

**전날 기억**: Please work / Oh, we got it / There's a door here / "But it's rock". 열쇠·문 그림은 선명.

**(a) 새 것**: 새 줄 6 중 **말하기 5개**(J: Let's set up a trap. / The trap is set. / Awesome. Now we can escape. · M: Got it. / It's coming.) + **듣고 따라 1개**(S6-5 `Wow.`). 사다리 6-a(새)·5-b(복습), D6(장면 중간), 새 덫 그림. **모르는 단어 3**(trap, set up, escape; awesome은 소리로 앎). 누적 W에 6문장이 쌓여 2.3분.

**복습 R(JJ S5-1·S5-3, Mikey S5-2·S5-4)**: S5-1 H2 ✓ / S5-3 H3 ✓ / **S5-2 H2: "But it's rock."**(영, 단어가 틀렸는데 자기는 맞다고 믿음, 앱은 통과시킴) / S5-4 H2 ✓. → **틀린 단어가 굳어짐**(체크로는 못 잡음).

**(b) 막힌 곳**
- S6-6 `Awesome. Now we can escape.`(J) — **길이+발음**: 두 문장 5단어, escape → "이스케이프/이스케잎".
- S6-1 `Let's set up a trap.`(J) — **뜻**: `set up`의 up을 빼고 "Let's set a trap".
- S6-3 `The trap is set.`(J) — 발음 괜찮음(trap이 이야기에서 가장 재미있는 단어).
- 쉬움: Got it. / It's coming.(come의 -ing) / Wow.
- **JJ 줄은 14단어, Mikey 줄은 5단어**로 이 장면에서 길이 불균형이 가장 큼.

**(c) 시도·힌트**

| 줄 | 시도(N2+N4) | 단계 흐름 | 실제 말 | 체크 |
|---|---|---|---|---|
| S6-1 Let's set up a trap. (J) | 2+2 | H1 △ → H1 ✓ → 판 2 H2 ✓ | "Let's set a 트랩" → "Let's set up a trap" | 영 |
| S6-2 Got it. (M) | 1+1 | H1 ✓ → H3 ✓ | "갓 잇" | 영 |
| S6-3 The trap is set. (J) | 2+2 | H1 ✓ → 판 2 H2 ✓ | "더 트랩 이즈 셋" | 영 |
| S6-4 It's coming. (M) | 1+1 | H1 ✓ → H3 ✓ | "잇츠 커밍" | 영 |
| S6-5 Wow. (M) | 듣고 따라 1 | H1 ✓ | "와우!" | 영 |
| S6-6 Awesome. Now we can escape. (J) | 2+3 | H1 △ → H1 ✓ → 판 2 H2 **소리만 + `영`** | "어썸. Now we… 이스케잎" → (소리만) "어썸 으… 나우 위 캔…(웅얼)" | 영, 영, **영(거짓)** |

- **S6-6 판 2에서 소리만 내고 지나감**: 18분째, 지쳐서 "어썸 으… 나우 위 캔…"을 얼버무리고 `영`을 눌러 "해결". 2.0초(5단어×0.25=1.25 통과)였고 앱은 H2 성공으로 처리.
- 사다리 **6-a**: ① Set it up ✓ ② Let's set it up here ✓ ③ Let's set up a trap ✓(up 약함) ④ 안 함. 사다리 **5-b**(복습): ① Try ✓ ② Let's try ✓ ③ `Let's try. Please work.` ✓ ④(도전) `Let's try. Please work. Oh, we got it.` — "Please work!"를 좋아해서 스스로 시도, ✓. **최고: 5-b ④(✓)**, 6-a ③.
- D6 `What do we do?`: ① `Over here!`(Day 1에서 아는 말, "어 이거 아까 그거!") 선택 → `Okay.`. 반대쪽 `This way!`는 건너뜀(N5가 18.3분).
- 하루 끝 부모 확인: 화면에 S4-5(내일 다시는 Day 4 것이라 Day 5에서 해소로 처리, 오늘 목록엔 없음), `한국어 뜻 버튼`을 쓴 줄 없음. 거짓 체크 S6-6·S5-2(rock)는 목록에 없음.

**(d) 두 역할**: **JJ가 확실히 더 어려움**(S6-6 거짓 체크, S6-1 up 탈락). Mikey 줄은 1~2단어 3개라 가벼움. 사다리 6-a ③, 5-b ④.

**(e) 집중·느낌**: 덫 그림을 보고 "나 이거 놓고 싶어"로 가장 신남(N1 +0.4). N4 판 1(Mikey)은 가볍게 끝나고 판 2(JJ)는 17분 이후라 집중이 뚝: "엄마 몇 분 남았어?"(16분째 한 번, 18분째 한 번). 마지막 E의 요약 6문장은 한 번에 못 이어 부모가 2문장 대신 말해 줌. 총 20.9분(+0.9 초과).

---

## Day 7 — 전체 36줄 두 판 + 다시 말하기 (설계 18.5분 → 실제 21.5분)

**전날 기억**: 덫 그림·Please work·열쇠 그림 선명. 흐린 것은 장면 1의 S1-4·S1-5·S1-6, S3-6, S4-5, "found/got" 섞임.

**복습 R(장면 6: JJ S6-1·S6-3, Mikey S6-4·S6-2)**: 모두 H2 ✓(S6-1은 "Let's set up a trap"까지). 사다리 **6-b**: ① We did it ✓ ② Now we can escape ✓ ③ Awesome. Now we can escape. ✓ / **2-c**: ① Where? ✓ ② Where do we go? ✓ ③ Oh, no. Where do we go? ✓. ④는 시간 때문에 안 함.

**시간(실제 21.5분)**: 판 1 5.5분(설계 4.5) + 판 2 5.0분(설계 4.5). 컴퓨터 줄 소리 + 아이 줄 + 재시도로 한 줄당 평균 약 8~9초. 설계가 36줄을 4.5분(줄당 7.5초)에 넣은 것이 부족.

### Day 7 시험 구조에서 이상한 점 (아이 입장)
- 설계 E-3: **판 1은 H3부터, 판 2는 H4**. 아이는 늘 Mikey를 먼저 고르므로 **Mikey는 H3(아이콘 보임), JJ는 H4(아이콘 숨김)**로 시험됨. 두 역할을 같은 기준으로 비교할 수 없음.
- H3와 H4는 "앞 줄 소리를 들려 주는 것"이 같고 **아이콘 보임/숨김만 달라서** "힌트 없이"가 사실은 "앞 줄 소리 있음"이에요.
- 판 2를 4→5→6→1→2→3 순서로 돌려도 **판 1에서 들은 JJ 소리의 최신 기억은 장면 4~6**이라, 판 2가 바로 그 장면 4~6으로 시작하면 소리가 힌트가 돼요. 순서를 돌린 효과는 오히려 반대(최근 소리를 먼저 쓰게 함).
- Mikey 판 1에서도 같은 역할 연속 줄(S1-2→S1-3, S6-4→S6-5)은 "앞 줄 소리"가 **아이 자신이 방금 말한 줄**이라 단서가 없음.

### 판 2: JJ 18줄 (H4 첫 시도) — 성공 9 / 부분 8 / 실패 1

| 줄 | 문장 | 결과 | 아이가 말한 것(체크) |
|---|---|---|---|
| S4-1 | We found the first key. | △ | "We got the first key"(found→got, 영) |
| S4-3 | Let's try the next one. | ✓ | "Let's try the next 원"(영) |
| S4-5 | Okay, one more to go. | **✗** | 앞 줄 S4-4 `We got the second key.` 소리에 끌려 **"We got… the key"**를 말함(영, 자기 줄이 아닌 앞 줄을 따라 함) |
| S5-1 | Oh, there's a door here. | △ | "Oh, there's a door"(here 빠짐, 영) |
| S5-3 | There it is! | △ | "Here it is!"(Day 4 반응이 아니라 장면 5 줄이지만 here/there 혼동, 영) |
| S5-5 | Please work. | ✓ | "Please work!"(영) |
| S6-1 | Let's set up a trap. | △ | "Let's set 트랩"(영) |
| S6-3 | The trap is set. | ✓ | "더 트랩 이즈 셋"(영) |
| S6-6 | Awesome. Now we can escape. | ✓ | "어썸. Now we can 이스케이프"(영, 6-b 사다리 직후라) |
| S1-1 | What's this? | ✓ | "왓츠 디스"(영) |
| S1-4 | Let's start searching. | △ | "Let's start… 서치"(영, 4일째 계속 △) |
| S1-5 | This place looks huge. | △ | "This place… 휴지"(영) |
| S2-2 | That's the monster. | ✓ | "댓츠 더 몬스터"(영) |
| S2-4 | It's chasing us. | ✓ | "It's 체이싱 어스"(영) |
| S2-5 | Hurry. | ✓ | "허리!"(영) |
| S3-1 | Oh no, Mikey, don't move. | △ | "Oh no, Mikey, no move"(영) |
| S3-3 | No, Mikey, stop. | ✓ | "No, Mikey, 스탑"(영) |
| S3-5 | Let's keep crouching. | △ | "Let's keep… crouch"(쪼그려 앉으며, 영) |

### 판 1: Mikey 18줄 — **H3로 시험됨**: 성공 14 / 부분 4 / 실패 0 (아이콘을 숨긴 H4로 환산하면 성공 11 / 부분 6 / 실패 1)

| 줄 | 문장 | H3 결과 | H4 환산 | 아이가 말한 것 |
|---|---|---|---|---|
| S1-2 | A monster? | ✓ | ✓ | "A monster?" |
| S1-3 | Let's get out of here. | ✓ | ✓ | "Let's get out of 히어" |
| S1-6 | Should we go that way? | △ | △ | "We go that way?"(should 탈락, 평서문 억양) |
| S2-1 | There's something there. | △ | △ | "There's… 썸띵"(첫 줄이라 앞 줄 소리 없음) |
| S2-3 | Oh, no. | ✓ | ✓ | "Oh no" |
| S2-6 | Where do we go? | ✓ | ✓ | "Where do we go?" |
| S3-2 | What do you mean? | △ | △ | "What you mean?" |
| S3-4 | I died. | ✓ | ✓ | "I died" |
| S3-6 | Woah, it really works. | △ | **✗** | "Wow, it… 웍스" (아이콘 😮✨ 없으면 "Wow… 몰라") |
| S4-2 | Oh, sweet. That's great. | ✓ | ✓ | "Oh sweet. That's great" |
| S4-4 | We got the second key. | ✓ | △ | "We got the second key"(아이콘 🥈 없으면 first/second 혼동) |
| S4-6 | That's the final key. | ✓ | ✓ | "That's the 파이널 key"(W 대표 줄이라 매일 말함) |
| S5-2 | But it's locked. | ✓ | △ | "But it's **rock**" → 앱은 ✓(소리·체크 통과), **내용은 틀림** — 아이콘 🔒 없으면 "But it's… 몰라" |
| S5-4 | I found another one. | ✓ | △ | "I found another one" (아이콘 🔑➕ 없으면 "I found… one") |
| S5-6 | Oh, we got it. | ✓ | ✓ | "Oh, we got it!" |
| S6-2 | Got it. | ✓ | ✓ | "Got it" |
| S6-4 | It's coming. | ✓ | ✓ | "It's coming" |
| S6-5 | Wow. | ✓ | ✓ | "Wow!" |

- **합계(설계가 기록하는 방식)**: JJ(H4) 9/8/1 + Mikey(H3) 14/4/0 = **성공 23 / 부분 12 / 실패 1**. 두 역할을 모두 H4로 환산하면 **성공 20 / 부분 14 / 실패 2**(JJ 9/8/1, Mikey 11/6/1).
- 판 1의 JJ 컴퓨터 소리(장면 4~6)가 판 2 첫 3장면에 힌트로 작용했을 가능성: S4-3·S5-5·S6-3·S6-6이 성공한 데에 일부 기여(오염).
- 체크 면: 36줄 중 **거짓 또는 오해로 `영`을 누른 줄 약 13개**(△ 12 + 소리만 낸 줄 0, Day 7엔 소리만 내는 건 없었음). 앱 기준 성공 비율은 실제보다 높게 보여요(`rock`처럼 내용이 틀려도 통과).

### 사다리 최고 단계에서 아이가 실제로 만들 수 있는 문장 (힌트 거의 없이)
1. `A monster? Let's get out of here.` (1-a ④, 자기 줄 둘을 이은 것)
2. `That's the monster. It's chasing us.` (2-b ③)
3. `Don't move. Let's keep… crouching.` (3-a ④ △)
4. `The monster got Mikey. I died.` (3-b ④ ✓, 웃겨서)
5. `Let's try the next one.` (4-b ③)
6. `There's a door here.` (5-a ③) / ④는 △
7. `Let's try. Please work. Oh, we got it.` (5-b ④ ✓, 연기)
8. `Let's set up a trap.` (6-a ③) / `Awesome. Now we can escape.` (6-b ③)
- ④ 칸을 말로 끝낸 것은 1-a(△), 3-b(✓), 5-b(✓) — **줄 둘이 모두 방금 말한 줄이고 재미있는 칸**일 때만 성공. 처음 보는 두 번째 문장이 있는 칸(2-a ④, 4-a ④, 6-a ④)은 시도하지 않거나 실패.
- **전이 시험**(안 배운 문장 만들기): `There's a key here.` ✓(5-a 틀), `I found a key.` ✓(S5-4 틀), `Hurry. It's coming.` ✓(S2-5 + S6-4를 합침, 아이가 스스로), `Let's keep running.` △("Let's keep run"), `We got the second door.` △(문장은 만들었으나 의미가 어색). 새 문장을 만들 수 있었던 건 **틀 3개(There's a ~ here / I found ~ / Let's keep ~)** 정도.

### 그림 6장 다시 말하기 (요약 문장 `[요약]` 기준)

| 그림 | 기준 요약 문장 | 아이가 실제로 말한 것 | 별 |
|---|---|---|---|
| 1 던전 도착 | We are in a dungeon. | "We are in a… 던전." (매일 따라 말해 봄, 힌트 없이) | ★★ |
| 2 쫓아옴 | A monster chases us. | "Monster! It's chasing us!"(S2-4 줄을 빌린 문장, 뜻 같음) | ★★ |
| 3 조용히 | We have to be quiet. | 처음엔 "Let's keep crouching."(그림이 쪼그린 모습이라 줄이 먼저 나옴) → 힌트 "We have…" 후 "We have to be… 콰이엇" | ★(처음) → ★★(힌트 후) |
| 4 열쇠 | We find three keys. | "We got three key! First key, second key, final key." | ★★ |
| 5 잠긴 문 | We open the door. | "We open… the door!"(open 카드 덕분) | ★★ |
| 6 덫·탈출 | We make a trap and we escape. | "Trap! … Awesome! Escape!"(7단어를 한 문장으로 못 잇고 낱말로 나눔, 힌트 "We make…" 후에도 "We make 트랩… 몰라") | ★ |

- **별 합계 11 / 12**(그림 3 힌트 사용, 그림 6은 낱말). sim2의 10/12(힌트 사용 2, 요약 문장 그대로 0~1)보다 소폭 높고, 이번엔 **요약 문장을 힌트 없이 그대로 말한 그림이 1·5**(두 장). 그림 3은 대사로, 그림 6은 낱말로 때움.
- 6문장 이어 말하기: "We are in a dungeon. A monster… chasing us. We have to be quiet. We got three key. We open the door. Trap! Escape!"로, 문장 사이에 연결어는 없지만 **매일 W에서 누적으로 따라 말한 덕분에 1~5문장은 끊김이 적고**, 6번째에서 끊김. 부모가 마지막 칸을 "We make a trap. We escape."로 나눠서 같이 말하자 성공.
- 요약 6의 `We make a trap and we escape.`(7단어, 연결어 and)는 이 아이에게 하루 한 번 따라 말하기로는 안 붙음.

**(e) 집중·느낌**: 판 1은 5.5분(6분째까지 괜찮음). 판 2는 11~16분째, 장면 4→5→6→1→2→3 순서로 마지막 두 장면(2·3)에서 피곤해 "이거 언제 끝나?"(판 2 장면 2). 다시 말하기는 가장 신남("내가 이야기 해!"). 마지막 부모 박수에 만족. 성취감은 sim2보다 높고 "한 문장씩 말했다"는 느낌이 더 또렷함.

---

## 일별 요약 수치

| Day | 새 줄(말하기) | 새 단어(모름) | 설계 분 | 실제 분 | 20분 초과 | 사다리 최고 칸 | 두 역할 중 더 어려운 쪽 | 집중 끊긴 지점 |
|---|---|---|---|---|---|---|---|---|
| 1 | 6 | 4 | 16.0 | 19.0 | 아니오 | 1-a ④(△) | JJ | N2 3.3분째 S1-5 |
| 2 | 6 | 3 | 17.5 | 19.0 | 아니오 | 2-a ③, 1-b ③(△) | 비슷 | R의 S1-6 실패 직후, N4 판 2 끝 |
| 3 | 6 | 5 | 18.5 | 21.0 | **예(+1.0)** | 3-a ④(△), 2-b ③ | Mikey | N4 S3-6(소리만 낸 사례) |
| 4 | 6 | 6 | 18.5 | 20.4 | **예(+0.4)** | 4-a ③(△), 3-b ④(✓) | JJ | S4-5 3번 실패, 14분째 |
| 5 | 5+1(듣기) | 3 | 18.5 | 19.8 | 아니오 | 5-a ④(△), 4-b ③ | Mikey(약간) | R의 S4-5 거짓 체크 |
| 6 | 5+1(듣기) | 3 | 18.5 | 20.9 | **예(+0.9)** | 5-b ④(✓), 6-a ③ | JJ | 판 2 S6-6 소리만, 16·18분째 |
| 7 | 0 | — | 18.5 | 21.5 | **예(+1.5)** | 6-b ③, 2-c ③ | JJ(단 측정 단계가 다름) | 판 2 장면 2 |

---

## 막힌 줄 상위 5 (Day 1~7 합산)

1. **S4-5** `Okay, one more to go.`(J, 장면 4) — Day 4 3번 실패·"내일 다시" → Day 5 R에서 소리만 내고 `영` → Day 7 H4에서 앞 줄 S4-4 소리를 따라 함(✗). 뜻(숙어)이 원인.
2. **S3-6** `Woah, it really works.`(M, 장면 3) — Day 3 소리만 내고 `영`(거짓 H4) → Day 4 R 실패 2번 → Day 5·7 △, H4 환산 ✗. 발음+뜻.
3. **S1-6** `Should we go that way?`(M, 장면 1) — Day 1·2 ✗/△, Day 7 △. should + 억양.
4. **S4-1** `We found the first key.`(J, 장면 4) — S4-4와 found/got 혼동, Day 4·5·7 △.
5. **S1-4** `Let's start searching.`(J, 장면 1) — Day 1·2·3·7 계속 △(searching). 근소하게 다음: S1-5 `This place looks huge.`(Day 1·2·7 △), S5-2 `But it's locked.`(rock로 굳음).

---

# v1(sim2) 대비 비교

| 항목 | v1 (sim2-B) | v2 (sim3-B) | 판단 |
|---|---|---|---|
| 20분 초과 일수 / 초과 분 | **4일**(Day 3 22, Day 5 21, Day 6 23, Day 7 21) / **+7분**(최대 +3) | **4일**(Day 3 21.0, Day 4 20.4, Day 6 20.9, Day 7 21.5) / **+3.8분**(최대 +1.5) | 일수는 같고 **초과 폭은 거의 절반**. 평균 실제 분 Day 1~6: 20.8 → 20.0. 단 설계 합계 대비 +2.2분 차이는 남음 |
| Day 7 힌트 없이(H4 첫 시도) | 36줄: **성공 16 / 부분 16 / 실패 4**(JJ 7/9/2, Mikey 9/7/2) | **설계 방식**(JJ H4 + Mikey H3): **23 / 12 / 1**. **둘 다 H4 환산**: **20 / 14 / 2**(JJ 9/8/1, Mikey 11/6/1) | 실패 4→1~2, 성공 16→20(H4 기준 +4). 줄이 짧아진 효과. 단 측정이 H3/H4로 갈려 비교가 완전하진 않음 |
| 다시 말하기 별 / 수준 | **10/12**, 영어 문장 4 + 대사 외침 2, 힌트 사용 2 | **11/12**, 영어 문장 5(힌트 없이 4: 1·2·4·5) + 힌트 후 1(3) + 낱말 1(6) | 별은 +1이지만 **요약 문장을 힌트 없이 그대로 말한 그림이 0~1 → 2장**. 그림 6(7단어 문장)은 여전히 낱말 |
| 막힌 줄 상위 5 | S5-1(8단어) / S6-2(8단어) / S5-2(7단어) / S4-3(other two) / S6-1(even) | S4-5(one more to go) / S3-6(really works) / S1-6(should…?) / S4-1(found·first/got 혼동) / S1-4(searching) | **7~8단어 줄이 사라지고** 막힘이 "숙어·발음·한두 단어" 문제로 이동. 막힌 줄 어느 하나도 11번 시도하지 않음(최다 4번) |
| 하루 새 모르는 단어 | 7,4,5,6,4,5 | 4,3,5,6,3,3 | 소폭 감소 |
| 두 역할 | JJ가 어려운 날 4일 | JJ 4일(Day 1·4·6·7), Mikey 1일(Day 3), 비슷 1일(Day 2) | 같은 경향. **장면 6은 JJ 14단어 vs Mikey 5단어**로 길이 불균형이 가장 큼 |
| 정서 | Day 6 판 2에서 입 닫음, "내일 다시"가 갈 곳 없음 | 입 닫음 없음, 거짓 체크로 지나가는 일이 대신 생김 | 좌절은 줄고, 대신 **판정의 허점**이 새 문제로 |

핵심 해석: v2는 sim2가 지적한 **길이(7~8단어)·Day 5·6 시간 몰림·고르는 순간 충돌·사다리 ④ 짜증·요약 어휘**를 상당히 해결했어요(막힘이 짧게 끝나고, "내일 다시"와 한 칸 내림 규칙이 실제로 작동, 단어 카드와 매일 누적 요약이 효과). 남은 것은 **시간 설계의 실제 +2.2분 차이, 판정(1단계)의 구멍으로 단계가 부풀려지는 것, 약한 줄이 복습 1번에 머무는 것, Day 7 측정의 비대칭**이에요.

---

# v2에서 아직 남은 문제 우선순위 5개

1. **Day 7 시험 구조(E-3의 5번, §E-1 Day 7)** — 판 1 H3(Mikey) / 판 2 H4(JJ)로 갈려서 두 역할 비교가 안 되고(아이는 항상 Mikey 먼저), H3·H4는 "앞 줄 소리 있음"이 같고 아이콘만 달라 "힌트 없이"가 사실 아님. 판 2 순서 4→5→6→1→2→3은 판 1 직후 가장 최근 소리(장면 4~6의 JJ 줄)가 힌트가 돼 순서 효과가 반대. 36줄 두 판이 설계 9분(4.5×2)이 아니라 실제 10.5분, Day 7 총 21.5분. 같은 역할의 연속 줄(S1-2→S1-3, S1-4→S1-5, S2-4→S2-5, S6-4→S6-5)은 H3 "앞 줄 소리"가 아이 자신의 줄이라 단서가 없음.
2. **판정이 아이 체크에 의존해 단계가 부풀려짐(E-2 규칙 1·2, §G-1)** — △인 줄을 `영`으로 눌러 승급(S1-4, S1-5, S3-1, S4-1 거짓 아님이지만 △), 소리만 내고 `영`(Day 3 S3-6 H3→H4, Day 5 R의 S4-5, Day 6 판 2 S6-6), **틀린 단어를 맞다고 믿음**(S5-2 `rock`, S4-1 `got`). 한 칸 내림은 `한`/`모`를 눌러야만 작동해서, 정직한 아이가 더 자주 내려가고 거짓 체크는 H4에서 계속 올라감. (자세한 허점은 아래 별도 절)
3. **S4-5 `Okay, one more to go.`(장면 4, N2 H1·R H2·Day 7 H4)와 장면 4의 S4-1/S4-4 혼동** — 숙어라 "원 모어 투 고"로 외움(Day 4 3번 실패 → 내일 다시 → Day 5 거짓 → Day 7 앞 줄을 따라 함). S4-1(`We found the first key.`)과 S4-4(`We got the second key.`)는 H2에서 `found`/`got`로 구분했지만 H3/H4에서 아이콘이 🥇🥈만이라 Day 4·7에서 섞임. H4에서 아이콘이 숨으면 더 심함.
4. **약한 줄이 복습 1~2번에 머무름(E-4의 고정 목록)** — 장면 1의 S1-4·S1-5·S1-6은 Day 2(·3) 이후 R에 안 나오고 Day 7까지 4~5일 비어서 계속 △. S3-6은 거짓 승급으로 Day 4~5 R에서 H3부터 시작해 헛수고. 하루 4줄 R이 36줄을 한 바퀴 돌리지만, ☆·"내일 다시"는 **아이가 `모`/`한`을 눌렀을 때만** 생기므로 우선순위 규칙이 거의 발동하지 않음(Day 3~7 R은 모두 고정 목록 그대로). 반대로 R 줄 수가 4로 고정이라 약한 줄이 5개 이상이어도 순서만 있고 규칙이 없음.
5. **고르는 순간 판 2 반대쪽 유도(D1~D6, §D 원칙 4)가 시간 규칙에 밀려 6일 중 1일(Day 1)만 실행** — N5가 늘 17분 부근이라 "판 2 반대쪽 시도"가 건너뜀 대상. 12개 선택지 중 아이가 말한 것은 7개(This way/Over here/Run!/Watch out./Careful./Let's go./Over here!), **안 말한 것: Hide!, Hang on., Look., Oh, wait., This way!**(모두 새 단어나 덜 재미있는 쪽). 또 D3의 반응 `That was close.`는 close를 "닫아"로 오해, D4의 반응 `Oh, here it is.`는 S5-3 `There it is!`와 거의 같음(이번엔 안 들었지만 `Look.`을 고르는 아이는 Day 5에서 혼동).

---

# 1단계 판정(소리 감지·아이 체크·부모 확인)의 허점

1. **소리 감지 임계가 너무 낮음**: 줄 단어 수×0.25초는 5단어 줄에서 1.25초. "음 음 음~"(Day 3 S3-6, 1.4초)·"어썸 으… 나우 위 캔…"(Day 6 S6-6)·"으음~"(Day 5 S4-5, 1.3초) 모두 통과. 방 안 소음(의자, 형제, 부모 목소리, 화면을 두드리는 소리)도 통과할 것. 1단어 줄(`Hurry.`, `Wow.`)은 0.25~0.5초라 사실상 침묵만 아니면 통과.
2. **체크 버튼이 문서마다 다름**: §E-2 규칙은 `영어로/한국어로/잘 모르겠어요`(3개), §G-1은 `영어로 말했어요 / 조금 했어요 / 한국어로 / 다시 들을래요`(4개). 3개면 **부분 성공(☆ (b) '일부만 영어')을 앱이 알 수 없어서** 반 별 규칙이 작동하지 않고(△는 모두 `영`으로 통과), 4개면 아이가 '조금'을 누를 동기가 약함(전체 별이 더 나오는 `영`이 눈에 띔).
3. **유혹**: 아이는 Day 5에 "그냥 영 누르면 별 나와"를 발견했고 Day 6 판 2에서 반복. `영`은 승급+별, `모`는 보상 없음(다시 듣기)이라 **정직한 쪽이 손해**. 높은 단계에서 막히는 불이익이 있어도 아이는 "일단 통과"를 택함.
4. **내림이 정직한 `모`/`한`에만 반응**: 2번 연속 0이 기록되려면 아이가 `모`를 눌러야 함. 계속 `영`을 누르면 H3·H4에서도 내려가지 않고, 반대로 정직하면(Day 4 R S3-6) 한 줄에 2번 더 말하는 시간 +0.5분이 듦.
5. **틀렸는데 맞다고 믿는 경우를 못 잡음**: `But it's rock.`(S5-2), `We got the first key.`(S4-1), 평서문 억양 `Should we go that way`(S1-6)는 정직한 `영`이라 체크로도, 소리 길이로도 안 잡힘. 부모만이 잡을 수 있는데…
6. **부모 확인 화면의 정보 부족**: 화면에는 ☆·"내일 다시"·한국어 뜻 버튼을 쓴 줄만 나오고, 이는 **아이가 스스로 신고한 줄**이라 거짓 `영`으로 통과한 줄은 한 번도 안 나옴(Day 4 부모 화면 → S3-6 거짓 통과가 안 보임). 부모가 취소할 근거(소리)도 없음(녹음은 N2 발음 비교 듣기에서만 있다고 가정). "통과 취소"가 사실상 작동하지 않음.
7. **한국어 뜻 버튼이 도피로**: 누른 줄은 승급 제외라 지친 아이가 눌러 "승급 없이 안전하게" 버틸 수 있음(이번엔 안 눌렀지만 Day 6 후반 같은 상황에서 가능).
8. **연속 같은 역할 줄·2단어 이하 줄의 단계 규칙이 비어 있음**: R 시작 단계가 H2인데 2단어 이하(9줄: S1-1, S1-2, S2-3, S2-5, S3-4, S5-5, S6-2, S6-4, S6-5)는 H2가 없어서 H1/H3 중 어디서 시작하는지 불명.

---

# 설계에서 고치면 좋은 것

- **Day 7을 같은 기준으로**: 판 1·2 모두 H4(아이콘 숨김)로 하거나, H3를 따로 "연습", H4만 "시험"으로 분리(sim2 지적 그대로, 아직 안 풀림). 판 1에서 컴퓨터가 읽은 줄이 판 2 힌트가 되니 **판 2는 장면 순서를 섞기보다 컴퓨터 줄 소리를 아이 차례 직전에는 생략**하는 쪽이 낫다. 36줄 두 판은 실제 10.5분이므로 **Day 7 상한을 22분**으로 표기하거나 판당 3장면씩 나눠 측정.
- **17분 규칙을 앞쪽 활동에 적용**: 현재 건너뛰기 대상(R 4번째 줄, 복습 사다리, N5 판 2)은 모두 17분 전에 끝나는 활동이라 효과가 없다. **N2의 새 줄 말하기 횟수 상한, N4 판 2에서 아이 줄 일부를 H1 한 번으로 마무리, W 단축**처럼 15~17분에 걸치는 활동이 대상이어야 한다. 또 설계 합계에 **+2분 현실 계수**(발음 비교 듣기, 교대 화면, 재시도)를 미리 넣어 16~17분을 목표로 한다.
- **체크 버튼 통일 + 부분 표현**: `영어로 / 조금 / 모르겠어요`. 그리고 **소리 감지 기준**을 `단어 수×0.4초 + 소리 구간(끊김) 수 ≥ 단어 수의 절반`으로 올려 "음 음 음~" 같은 한 덩어리 소리를 거르고, 임계 미달이면 `영` 체크 대신 "다시 말해 볼까요?"를 먼저 보여 준다.
- **정직 보상**: `모`를 누르면 별은 안 주되 **"솔직하게 말해 줘서 고마워요 ★(반짝)"** 같은 작은 보상(별 계산과 무관, 하루 상한 있음)을 줘서 "정직 = 손해"를 줄인다.
- **부모 확인에 실제 소리 샘플**: 하루 끝 화면에 **승급된 줄 중 무작위 2~3줄의 아이 소리를 재생**하는 버튼(N2에서 녹음한 소리를 재활용, 별도 녹음 불필요)을 둔다. 지금은 아이가 신고한 줄만 보여서 부모가 거짓 통과를 못 본다.
- **"내일 다시"·☆ 규칙을 약한 줄 자동 추적으로 보강**: 아이 체크 외에 **같은 줄이 R에서 2번 연속 △ 또는 한 단계 내림**이면 자동으로 약한 줄로 표시(아이 신고 불필요). R 4줄 안에서 약한 줄이 3개를 넘으면 오래된 순으로 쓴다는 규칙을 적는다.
- **줄 교체/조정 후보(확인 필요)**:
  - S4-5 `Okay, one more to go.` → 자막 12:31의 `Okay, one more.`(3단어)로 줄이거나 `to go`를 사다리에서만(숙어를 줄에서 뺌). 자막에 있는지 다시 확인 필요.
  - S3-6 `Woah, it really works.` → `Woah, it works.`(really 제거)나 `It really works.`(3단어). 자막 표기 확인 필요.
  - 장면 6 JJ 14단어 vs Mikey 5단어 불균형: S6-2 `Got it.`(2) 앞에 JJ·Mikey 줄을 한쪽으로 옮기거나, S6-5 `Wow.`를 말하기 줄로 넣어 균형을 맞춤.
  - 서수 줄(S4-1/S4-4/S4-6): H3/H4에서도 🥇🥈🏁 대신 **숫자(1·2·F)를 아이콘에 남겨 두기**(H4 아이콘 숨김의 예외).
  - 요약 6 `We make a trap and we escape.`(7단어, and 연결) → `We make a trap. We escape.` 두 문장.
- **감탄 줄 지정**: Day 5·6의 "듣고 따라만 하는 줄"을 설계 §B에서 명시(Day 6은 S6-5 `Wow.`로 명확하지만 Day 5는 안 적혀 있음).
- **D4 반응 `Oh, here it is.`**: S5-3 `There it is!`와 거의 같음. D4 반응을 다른 문장으로 바꾸거나 S5-3과 한 번에 비교해서 가르침. D2 반응 `I can barely see.`의 barely, D3 `That was close.`의 close(닫다 오해)도 뜻을 한 번 설명.
- **판 2 반대쪽 유도는 시간 규칙에서 제외**하거나 **판 1에서 두 선택지를 모두 한 번씩** 말하게 바꿔 시간(0.3분)을 확보.
- **2단어 이하 줄의 복습 시작 단계**를 H3로 고정(H2가 없으므로), 같은 역할 연속 줄의 H3 단서는 "앞 줄 소리" 대신 **그 앞의 상대 줄 소리**(S1-3이면 S1-1)로 정의.

---

**한 줄 면책**: 이 문서는 AI가 7살 아이를 흉내 낸 추정이어서 실제 아이의 성공률·소요 시간·발음·체크 습관과 다를 수 있어요.
