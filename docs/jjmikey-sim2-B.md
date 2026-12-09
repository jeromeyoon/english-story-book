# jjmikey BACKROOMS 새 코스(6장면·36줄) — 시뮬레이션 아이(B) 2차 기록

> **주의: 이 문서는 AI가 7살 아이를 흉내 낸 추정이며 실제 아이와 다를 수 있어요.** 앱·교재 데이터·코드는 바꾸지 않았고 커밋하지 않았어요. 비교 대상은 첫 번째 결과 `docs/jjmikey-sim-B.md`예요.

## 0. 설정과 가정

- 아이(1차와 동일): 학원 1년, 쉬운 단어 약 300개(what, this, no, oh, look, go, run, key, door, like, we, here, a, the …)를 알아듣고 I like… / This is… 정도를 조금 읽음. 발음은 서툴지만 말하기는 좋아함. 하루 15~20분 + 부모가 가끔(하루 2~3분).
- 아이는 그날 앱이 보여 주는 것만 알고, 밤새 문장의 일부만 기억해요. 옛 코스에서 이미 외운 줄은 없어요(새 아이처럼 시작).
- 앱 동작은 설계(`jjmikey-course7.md`) 그대로예요: 시작 때 캐릭터 고르기(아이는 항상 **Mikey를 먼저** 고름: 주황 후드, "Oh no!" 하는 게 웃겨서) → 판 2에서 JJ로 교대. 힌트 H1 글자 → H2 그림+첫 2~3단어 소리 → H3 한국어 → H4 없음, 실패 시 한 칸 내림, 한 줄 3번 실패 시 "내일 다시" 표시 후 넘어감. 아이 차례 판정은 소리 감지 + 아이가 직접 누르는 "했어요/조금 했어요/다시 들을래요". 이 가정 아래 7살 아이는 **자신 없을 때도 "했어요 👍"를 누르는 경향**이 있어서 별이 실제보다 후하게 나와요(부모 확인으로만 보정).
- 표기: `S장면-줄`(예: S4-3). 결과 = **성공**(어색한 발음은 있어도 문장이 들림) / **부분**(단어가 빠지거나 한국어·옹알이로 때움) / **실패**. "회" = 아이가 실제로 입을 연 횟수(N2 따라 말하기 / N4 역할극 합쳐 표기). 시간 단위는 분, 모두 AI 추정.
- 역할 배정: JJ = 1줄·4줄·5줄 식으로 장면마다 3줄, Mikey도 3줄(총 18/18). Mikey 먼저 → JJ 다음.

---

## Day 1 — 장면 1 "A new place" (설계 17분)

**(a) 새로 만난 것**: 새 줄 6(JJ 3: What's this? / Let's start searching. / This place looks huge. · Mikey 3: A monster? / Let's get out of here. / Oh, should we go that way?), 사다리 1-a 1개, 고르는 순간 D1 1개, W에서 뼈대 단어 5개(monster, dungeon, escape, trap, chase). 진짜 모르는 단어 약 7(dungeon, escape, trap, chase, huge, search, should). monster는 소리만 알고 철자는 모름. **실제 20분**(설계 17: W 2.5 + N1 3 + N2 5 + N3 2.5 + N4 4.5 + N5 1.5 + E 1; 발음 비교 듣기와 역할 교대 설명에 1~2분씩 더 듦).

**(b) 막힌 줄**
- S1-6 `Oh, should we go that way?` — **길이+뜻**(6단어, should를 "슈드"로 듣고 뜻을 모름, "that way"를 "저 길"로 짐작하는 건 그림 덕에 맞음).
- S1-4 `Let's start searching.` — **발음**(search/-ing 연속, "서칭"으로 굳음. start는 "스타트").
- S1-5 `This place looks huge.` — **발음+뜻**(huge의 h, 휴즈/후지; looks를 룩스로 읽음).
- 쉬움: What's this? / A monster? / Let's get out of here.(Let's go를 아는 상태라 잘 감).

**(c) 시도·힌트**

| 줄 | 따라 말하기+역할극 | 성공한 단계 | 아이가 실제로 말했을 법한 말 |
|---|---|---|---|
| S1-1 What's this? | 2+2 | H1~H4 성공 | "왓츠 디스" |
| S1-2 A monster? | 2+2 | H4까지 성공 | "어 몬스터?" |
| S1-3 Let's get out of here. | 3+3 | H1 성공, H2 성공, H3 부분 | "Let's get out… 히어", H3에서 "Let's go out" |
| S1-4 Let's start searching. | 4+4 | H1 부분, H2 성공(소리 힌트 "Let's start…") | "Let's 스타트… 서치… 서칭" |
| S1-5 This place looks huge. | 4+4 | H1 부분, H2 부분, H3 실패 | "This place… 룩스 휴지" → "This 플레이스 huge" |
| S1-6 Oh, should we go that way? | 5+4 | H1 부분, H2 부분, H3 실패 | "Oh, 슈드… we go… 웨이" → "Oh, we go that way?" |

- 사다리 1-a: ① Let's go ✓, ② Let's get out ✓, ③ Let's get out of here ✓(H2 소리 힌트로), ④ `A monster? Let's get out of here.` ✓ (**두 줄을 이은 칸이라 방금 말한 줄 둘을 잇는 것뿐**이어서 오히려 쉬움, 부분 성공으로 인정). → **사다리 ④까지**(1-a만).
- 고르는 순간 D1: 질문이 S1-6(Mikey의 줄)과 똑같음. 아이가 Mikey 역이라 S1-6을 직접 말해야 하는데 컴퓨터가 같은 질문을 또 해서 "내가 방금 말했는데?" 하고 어리둥절. ① `Yeah.`(1단어)를 말해 성공, ② `Let's check this way.`(5단어, 처음 봄)는 시도 안 함.

**(d) 두 역할**: 판 1 Mikey(성공 3/3줄이 H2 이내), 판 2 JJ(성공 1/3줄 H2 이내). **JJ가 더 어려움** — Mikey의 줄 2·3은 짧고 1줄은 어려운 반면, JJ는 "Let's start searching/This place looks huge" 둘 다 발음이 어려움. 판 2에서 처음 하는 JJ의 줄은 앞 줄을 방금 Mikey로 들은 직후라 소리는 기억나지만 "내 차례가 아니었던 줄"이라 틀림.

**(e) 집중·느낌**: W의 그림+뼈대 단어 5개는 재미있음("몬스터! 던전!"). 발음 비교 듣기에서 자기 목소리가 나오자 깔깔 웃고 두 번 더 듣고 싶어 함 → 시간 +1분. N2 5분쯤 S1-5 세 번째 시도에서 지루함. 역할 교대 때 "왜 바꿔?" 하고 한 번 투덜. 마지막 E에서 요약문 `We are in a dungeon.`을 따라 말하는 건 "던전"만 건지고 문장은 부모가 같이 말해 줌. 전반적으로 1차 Day 1(25~27분, "그만할래")보다 **훨씬 나음**.

---

## Day 2 — 장면 2 "Chased!" (설계 19분)

**전날 기억**: What's this? / A monster? / Let's get out. 정도. S1-4는 "Let's start… 서칭", S1-5는 "This place… huge", S1-6은 "Oh… that way?"로 흐려짐.

**(a) 새로 만난 것**: 새 줄 6(Mikey 3: There's something there. / Oh, no. / Where do we go? · JJ 3: That's the monster. / It's chasing us. / Hurry.), 사다리 2-a·2-b 2개, D2. 새 단어 약 4(something, chasing, hurry, monster의 That's 연결). **실제 20분**(설계 19: 복습이 3분으로 늘어남).

**복습 R(장면 1 줄 2·4·5, 시작 H2)**: A monster? → H2 성공. Let's start searching. → H2 성공("Let's start… 서칭"). This place looks huge. → H2 부분("This place… huge"), H1에서 겨우 성공. 복습을 어제와 **반대 역할**로 시작한다고 하지만 이 복습 줄 3개는 Mikey(1)·JJ(2)로 섞여 있어서 아이는 "역할 반대"를 못 느끼고 그냥 3줄을 순서대로 말함.

**(b) 막힌 줄**
- S2-1 `There's something there.` — **발음**(th 소리 두 번 + something; "데어스 썸띵 데어"로 뭉침, 뜻은 그림으로 쉬움).
- S2-4 `It's chasing us.` — **발음**(chasing을 "체이싱/채싱"; 처음엔 "쳐이싱"). us를 "어스"로 빼먹음.
- S2-5 `Hurry.` — 소리는 "허리"로 들려 한국어 '허리'와 겹쳐 깔깔 웃음 → 오히려 기억에 도움이 됨.
- 쉬움: Oh, no. / That's the monster. / Where do we go?

**(c) 시도·힌트**

| 줄 | 따라 말하기+역할극 | 성공한 단계 | 실제 말했을 법한 말 |
|---|---|---|---|
| S2-1 There's something there. (Mikey) | 3+3 | H1 성공, H2 부분, H3 실패 | "There's… 썸띵… 데어" → "There's 썸띵" |
| S2-2 That's the monster. (JJ) | 2+2 | H3까지 성공 | "댓츠 더 몬스터" |
| S2-3 Oh, no. (Mikey) | 1+2 | H4까지 성공 | "오 노" |
| S2-4 It's chasing us. (JJ) | 3+3 | H1 성공, H2 성공, H3 부분 | "It's 체이싱… 어스" / "It's chasing" |
| S2-5 Hurry. (JJ) | 2+2 | H4까지 성공 | "허리!" |
| S2-6 Where do we go? (Mikey) | 2+3 | H3 성공 | "Where… do we go?" |

- 사다리 2-a: ① Run! ✓ ② Let's run! ✓ ③ `Let's run to the door!` ✓ (H2) ④ `We have to run. The monster is chasing us.` 실패(두 문장, 9단어: "We have to run… 몬스터… chasing"). **③까지**.
- 사다리 2-b: ① Hurry ✓ ② It's chasing us ✓ ③ `The monster is chasing us.` 부분("The monster… chasing us") ④ `Hurry! The monster is chasing us.` 시도 안 함(시간). **②~③**.
- D2: 질문 `What do we do?`가 방금 외운 S2-6 `Where do we go?`와 거의 같음. 아이가 "Where do we go?"를 대답으로 말해 버림(두 질문이 헷갈림). ① `Run!`을 고르고 반응 `Hurry.` 후 신나 함. ② `Hide!`는 "하이드"를 시도해서 "I can barely see."가 들리자 웃음.

**(d) 두 역할**: Mikey(S2-1 that something there, 나머지 쉬움) vs JJ(chasing, Hurry). **Mikey 1줄이 가장 어렵지만 JJ가 평균은 더 어려움** — JJ의 It's chasing us가 H3에서도 부분. 사다리는 ③까지.

**(e) 집중·느낌**: "Run!" 외치기가 이날의 최고 순간. N3 사다리 ④에서 "너무 길어"라고 한 번 짜증, 부모가 "괜찮아 3까지 했어" 하고 넘김(설계에는 ④ 실패 처리 문구가 없음). 마지막 2~3분 N4 판 2에서 S2-1이 또 막혀 살짝 흐트러짐. 1차 Day 2(`Let's run over to this side` 4회 반복 후 "못해")보다 **좌절이 적음**.

---

## Day 3 — 장면 3 "Be quiet!" (설계 19분)

**전날 기억**: That's the monster. / Hurry(허리) / Run! / Where do we go? / It's chasing… 정도. There's something there는 "There's… 썸띵"만. 장면 1은 What's this? / A monster? / Let's get out.

**(a) 새로 만난 것**: 새 줄 6(JJ 3: Oh no, Mikey, don't move. / No, Mikey, stop. / Hmm. See? · Mikey 3: What do you mean? / I died. / Woah, it really works.), 사다리 3-a, D3. 새 단어 약 5(don't move의 move, mean, died, really, works). **실제 22분**(설계 19; R 5줄이 4분, N1에서 I died·Hmm. See? 뜻 설명에 부모 도움 필요).

**복습 R(장면 2 줄 2·4·5 + 장면 1 줄 1·3, 시작 한 칸 아래)**: That's the monster. ✓(H3) / It's chasing us. 부분→H2 성공 / Hurry. ✓ / What's this? ✓ / Let's get out of here. 부분("Let's get out… 히어", H2에서 성공). 5줄 중 완전 성공 3, 부분 2.

**(b) 막힌 줄**
- S3-3(`No, Mikey, stop.`)은 쉬움. **S3-1 `Oh no, Mikey, don't move.`** — **발음+길이**(don't의 t, "돈 무브/노 무브").
- **S3-2 `What do you mean?`** — **뜻**(mean=나쁜/의미? "왓 두 유 미인"까지는 되는데 뜻 이해는 한국어 "무슨 말이야?"로 확인). **발음**: you mean 연음.
- **S3-6 `Woah, it really works.`** — **발음+뜻**(really의 r, works의 "-ks" 연음, "작동해"의 뜻을 한국어 줄로 보고 알아도 'work'를 "일하다"로 알아서 "일해?"로 오해).
- S3-5 `Hmm. See?` — 소리는 쉬움, **뜻이 그림(웅크린 sc02)+부모 설명 없이는 안 통함**("쉿, 소리 안 나는 걸음" 설명이 필요: 부모가 와서 직접 살금살금 걸어 보여 줌, 이 1분이 시간 초과 원인).
- `I died.`은 짧고 웃겨서 가장 쉬움.

**(c) 시도·힌트**

| 줄 | 따라 말하기+역할극 | 성공한 단계 | 실제 말했을 법한 말 |
|---|---|---|---|
| S3-1 Oh no, Mikey, don't move. (JJ) | 4+4 | H1 성공, H2 부분, H3 실패 | "Oh no, Mikey, 돈 무브" → "Mikey, no move" |
| S3-2 What do you mean? (Mikey) | 3+3 | H1 성공, H2 성공, H3 부분 | "What do… 미인?" / "What you mean?" |
| S3-3 No, Mikey, stop. (JJ) | 2+2 | H3까지 성공 | "No, Mikey, 스탑" |
| S3-4 I died. (Mikey) | 2+2 | H4까지 성공 | "아이 다이드" (died를 '다이'로) |
| S3-5 Hmm. See? (JJ) | 2+3 | H3까지 성공 | "음… 씨?" |
| S3-6 Woah, it really works. (Mikey) | 4+4 | H1 부분, H2 부분, H3 실패 | "와우, it… 리얼리… 워크스" → "Wow, it works" |

- 사다리 3-a: ① Stop. ✓ ② Don't move. ✓ ③ `Mikey, don't move.` ✓(H2) ④ `Oh no, Mikey, don't move. The monster can hear us.` 실패(두 번째 문장 `The monster can hear us.`는 한 번도 안 들은 문장, "The monster… 히어"만). **③까지**.
- D3: 질문 `It's getting closer!`(아이는 뜻 모르고 소리의 긴박함으로 이해) → ① `Don't move!` 선택 → "We're safe." / ② 호기심에 `Run!`도 눌러 봄 → "I died." 웃음 → "다시!". 가장 재미있는 고르는 순간.

**(d) 두 역할**: Mikey 줄(mean, really works)이 더 어려움. JJ는 stop/see 같은 쉬운 줄이 있어 H3까지 가는 줄이 많음. 판 2에서 JJ를 하면 "Hmm. See?"를 연기하며 좋아함.

**(e) 집중·느낌**: 부모가 나서서 "소리를 내면 괴물이 와" 설명해 줘서 이야기가 이해되고 몰입이 높아짐(`quiet`라는 단어는 한 번도 안 나옴). S3-6 세 번째 시도에서 "이거 어려워" 하고 부모를 봄. 22분 막판 "그만"이 나와 E는 부모가 요약문 `We have to be quiet.`을 대신 읽어 줌(아이는 "퀘이엇"만 따라 함).

---

## Day 4 — 장면 4 "Find the keys" (설계 19분)

**전날 기억**: Don't move / No Mikey stop / I died / Hmm. See?. S3-2와 S3-6은 "What… 미인", "Wow… works"로 흐림. 장면 2는 There's something there가 거의 사라짐(S2-1 첫 줄이라 가장 약함). 장면 1 Let's start searching은 "Let's… 서치"만.

**(a) 새로 만난 것**: 새 줄 6(JJ 3: Oh, we found the first key. / Let's go find the other two. / Okay, one more to go. · Mikey 3: Oh, sweet. That's great. / We got the second key. / That's the final key.), 사다리 4-a, D4. 새 단어 약 6(found, first, other, second, final, sweet=사탕으로만 앎). **실제 19분**(설계 19).

**복습 R(장면 3 줄 1·3·4, 장면 2 줄 1·6, 장면 1 줄 3, 시작 한 칸 아래)**: Oh no, Mikey, don't move. 부분→H2 성공 / No, Mikey, stop. ✓ / I died. ✓ / There's something there. **실패**→H1에서 부분 / Where do we go? ✓ / Let's get out of here. ✓. 6줄 중 완전 4, 부분 1, 실패 1.

**(b) 막힌 줄**
- **S4-2 `Let's go find the other two.`** — **뜻+길이**(other two 구분 못함, "other"를 "아더/어더", "go find"는 "고 파인드"로 읽음). 6단어이고 한국어 힌트(`나머지 두 개를 찾으러 가자`)를 보고도 영어로 못 옮김.
- **S4-1 `Oh, we found the first key.`** — **뜻+발음**(found를 "파운드", first를 "퍼스트", `Oh, we …`로 시작하는 줄이 많아 H2의 "Oh, we…" 소리로는 어느 줄인지 구별이 안 됨).
- S4-4 `We got the second key.` — **발음**(second → "세콘/세컨").
- S4-3 `Oh, sweet. That's great.` — 두 문장짜리라 뒷문장 "great"가 약함. sweet을 "사탕?" 하며 의아해 함(부모 설명 필요).
- S4-5 `Okay, one more to go.` — **뜻**(one more to go를 숫자 읽기 "원 모어 투 고").
- S4-6 `That's the final key.` — final은 "파이널" 소리는 쉬워서 비교적 쉬움.

**(c) 시도·힌트**

| 줄 | 따라 말하기+역할극 | 성공한 단계 | 실제 말했을 법한 말 |
|---|---|---|---|
| S4-1 Oh, we found the first key. (JJ) | 4+4 | H1 성공, H2 부분(H2 소리 힌트 "Oh, we…"에서 "Oh, we got… key"로 엉뚱한 줄이 나옴), H3 실패 | "Oh, we 파운드… first key" → "Oh we got the key" |
| S4-2 Oh, sweet. That's great. (Mikey) | 3+3 | H2 성공, H3 부분 | "Oh, 스윗. 댓츠 그레이트" → "Oh sweet. great" |
| S4-3 Let's go find the other two. (JJ) | 5+5 | H1 부분, H2 부분, H3 실패 | "Let's go find… 아더… 투" → "Let's go find two" |
| S4-4 We got the second key. (Mikey) | 4+4 | H1 성공, H2 부분 | "We got… 세컨… key" → "We got second key" |
| S4-5 Okay, one more to go. (JJ) | 3+3 | H1 성공, H2 성공, H3 부분 | "Okay, one more… go" / "원 모어 투 고" |
| S4-6 That's the final key. (Mikey) | 2+3 | H3까지 성공 | "That's the 파이널 key" |

- 사다리 4-a: ① A key. ✓ ② We got a key. ✓ ③ `We got the second key.` 부분(second 흐림) ④ `We got the second key. One more to go.` 시도 안 함. **③ 부분**.
- D4: 질문 `Is there something in here?` → ① `Let's take a look.`(4단어) 대신 **② `Be careful.`**(2단어)을 고름("비 케어풀"); 반응 `I'm scared.`에 깔깔. ①은 부모가 권해서 한 번 해 보지만 "Let's take… look"으로 부분.

**(d) 두 역할**: JJ가 더 어려움(other two, one more to go, found the first key). Mikey 줄은 거의 2~3단어 중심으로 쉬움. 이날이 설계상 "② 6줄(4~6단어)"인데 실제로는 가장 어려운 줄(S4-1·S4-3·S4-4)이 많은 날 — 1차 Day 4가 "가장 편한 날"이었던 것과 **반대로 오히려 단어가 가장 모르는 것 많은 날**이 됨.

**(e) 집중·느낌**: 3개 열쇠를 찾는 그림이 재미있음. 따라 말하기에서 S4-3이 5번째 시도에서도 안 돼 "다음 줄" 안내(3번 실패 → 내일 다시)가 나옴; 아이는 안도하며 넘김. 복습에서 S2-1이 완전 실패해 "나 하나도 기억 안 나" 하고 기분이 가라앉음.

---

## Day 5 — 장면 5 "The locked door" + 이어 하기 M (설계 19분)

**전날 기억**: Oh sweet / We got second key / one more… 정도. S4-3 `Let's go find the other two.`는 "Let's go find…"만. S4-1은 "Oh we got key".

**(a) 새로 만난 것**: 새 줄 6(JJ 3: Oh, there's a door here, but it's locked. / I think so. / Please work. · Mikey 3: Do we need to find the key? / Look, JJ. I found another one. / Oh, we got it.), 사다리 5-a, D5, M(장면 1~2 이어 하기). 새 단어 약 4(locked, need, another, think는 소리만). **실제 21분**(설계 19: 복습 3.5 + N1 3 + N2 3 + N3 2.5 + N4 4 + N5 1.5 + M 3.5 + E 1).

**복습 R(장면 4 줄 1·3·5, 장면 3 줄 2·4, 장면 2 줄 6, 시작 한 칸 아래)**: S4-1 H2 성공 / S4-3 H1 부분(또 막힘) / S4-5 ✓ / S3-2 What do you mean? H2 성공 / S3-4 ✓ / S2-6 ✓. 6줄 중 완전 4, 부분 2.

**(b) 막힌 줄**
- **S5-1 `Oh, there's a door here, but it's locked.`** — **길이+연결+발음**(8단어, `but it's locked`가 한 덩어리; locked를 "락드/록트", but를 "벗"; `There's a door here`는 장면 1의 틀로 비교적 되지만 뒤에서 막힘).
- **S5-2 `Do we need to find the key?`** — **길이+뜻**(7단어, need to를 "니드 투", 질문이라 억양이 흔들림).
- S5-4 `Look, JJ. I found another one.` — **발음**(another one → "어나더 원", found는 어제 익힘).
- 쉬움: Please work(간절한 연기) / Oh, we got it. / I think so는 think가 "싱크"여서 부분.

**(c) 시도·힌트**

| 줄 | 따라 말하기+역할극 | 성공한 단계 | 실제 말했을 법한 말 |
|---|---|---|---|
| S5-1 Oh, there's a door here, but it's locked. (JJ) | 6+5 | H1 부분, H2 부분, H3 실패 | "Oh, there's a door here… 벗 잇츠 락" → "There's a door… 락" |
| S5-2 Do we need to find the key? (Mikey) | 5+5 | H1 부분, H2 실패 | "Do we… 니드… find key?" → "Do we find key?" |
| S5-3 I think so. (JJ) | 2+2 | H2 성공, H3 부분 | "아이 싱크 쏘" |
| S5-4 Look, JJ. I found another one. (Mikey) | 4+4 | H1 성공, H2 부분 | "Look JJ. I found 어나더… one" |
| S5-5 Please work. (JJ) | 2+2 | H4까지 성공 | "Please 워크" |
| S5-6 Oh, we got it. (Mikey) | 2+2 | H3까지 성공 | "Oh, we got it" |

- 사다리 5-a: ① A door. ✓ ② There's a door. ✓ ③ `There's a door here.` ✓ ④ `Oh, there's a door here, but it's locked.` — S5-1을 방금 힘들게 한 줄이 그대로 ④라서 **H2 소리 힌트가 있어야 부분 성공**. **③ 성공, ④ 부분**.
- D5: 질문 `There's a lock on it.`은 소리로만 들려 주지만 새 단어 `lock`이 처음 나옴(아이는 "rock?" 하고 의아). ① `Let's try.`는 N3에서 가르치지 않은 5-b 칸이라 처음 말하는 문장인데 2단어라 쉬움. ② `Let's keep searching.`은 안 고름.
- M(장면 1~2 이어 하기, 3분 설계 → **실제 3.5분**): 장면 1은 JJ(3줄: What's this? ✓ / Let's start searching. 부분 / This place looks huge. 부분), 장면 2는 Mikey(3줄: There's something there. 실패→힌트 후 부분 / Oh, no. ✓ / Where do we go? ✓). JJ→Mikey 순서 고정 때문에 아이가 "나 Mikey 하고 싶은데"라며 JJ 쪽을 투덜. 약한 줄이 몰려 있어서 중간에 "이건 다 까먹었어".

**(d) 두 역할**: JJ가 **훨씬 어려움**(S5-1이 너무 어려움). Mikey도 S5-2가 7단어지만 JJ의 S5-1(8단어, but) 정도는 아님. 사다리는 ③~④.

**(e) 집중·느낌**: 문 앞에서 "Please work!" 연기가 하이라이트. 하지만 S5-1에서 11번(6+5) 입을 열었는데도 안 돼서 N4 중반 "엄마가 해 줘"를 한 번. 이어 하기 M에서 장면 1·2의 약한 줄 때문에 기운이 빠짐. 21분 도달 때 "이제 끝?" 질문.

---

## Day 6 — 장면 6 "Trap and escape" + 이어 하기 M (설계 19분)

**전날 기억**: Please work / Oh we got it / There's a door here / Do we… find key?. S5-1은 "There's a door here… 락"까지.

**(a) 새로 만난 것**: 새 줄 6(Mikey 3: Can we even do that? / Got it. / It's coming. · JJ 3: Let's set up a trap and find out. / All right, the trap is set. / Awesome. Now we can escape.), 사다리 6-a, D6, M(장면 3~4). 새 단어 약 5(even, set up, trap, find out, escape는 Day 1에서 소개). **실제 23분**(설계 19: R 3.5 + N1 3 + N2 3.5 + N3 3 + N4 4 + N5 1.5 + M 4 + E 1; 장면 6의 새 그림(덫)은 처음 보는 그림이라 N1이 길어짐).

**복습 R(장면 5 줄 1·3·6, 장면 4 줄 2·6, 장면 3 줄 5, 시작 한 칸 아래)**: S5-1 H2 부분(하루 만에 또 부분) / S5-3 ✓ / S5-6 ✓ / S4-2 Oh, sweet. That's great. H2 성공 / S4-6 ✓ / S3-5 Hmm. See? ✓. 6줄 중 완전 5, 부분 1. 복습 줄 선정이 비교적 쉬운 줄 위주라 복습 자체는 잘 맞음.

**(b) 막힌 줄**
- **S6-2 `Let's set up a trap and find out.`** — **길이+뜻+연결**(8단어, `set up`과 `find out`을 한 덩어리로 못 씀, "and find out"의 뜻을 한국어 "해 보자/알아보자"로 확인해도 영어로 안 나옴; `Let's set up a trap`까지만 가능).
- **S6-1 `Can we even do that?`** — **뜻**(even을 "이븐"으로 읽어 숫자 'even'으로 오해하는 경우; 한국어 힌트 `우리가 정말 그걸 할 수 있을까?`는 이해하지만 영어로 "Can we do that?"으로 줄여서 말함).
- S6-4 `All right, the trap is set.` — **발음**("올 라이트", trap의 r 소리, is set 연음).
- S6-6 `Awesome. Now we can escape.` — **발음**(escape를 "이스케이프", 괜찮게 나옴). 첫 줄 Awesome은 쉬움.
- 쉬움: Got it. / It's coming.(coming이 이미 아는 단어 come의 -ing).

**(c) 시도·힌트**

| 줄 | 따라 말하기+역할극 | 성공한 단계 | 실제 말했을 법한 말 |
|---|---|---|---|
| S6-1 Can we even do that? (Mikey) | 4+4 | H1 부분, H2 부분, H3 실패 | "Can we… 이븐… do that?" → "Can we do that?" |
| S6-2 Let's set up a trap and find out. (JJ) | 6+5 | H1 부분, H2 부분, H3 실패 | "Let's set up a 트랩… and… 몰라" → "Let's set 트랩" |
| S6-3 Got it. (Mikey) | 1+2 | H4까지 성공 | "갓 잇" |
| S6-4 All right, the trap is set. (JJ) | 4+4 | H1 성공, H2 부분, H3 실패 | "All right, the 트랩… set" → "트랩 is set" |
| S6-5 It's coming. (Mikey) | 2+2 | H4까지 성공 | "It's 커밍" |
| S6-6 Awesome. Now we can escape. (JJ) | 4+4 | H1 성공, H2 부분 | "어썸. Now we can… 이스케잎" |

- 사다리 6-a: ① Set it up. ✓ ② Let's set it up here. ✓ ③ `Let's set up a trap.` 부분(trap 발음) ④ `Let's set up a trap and find out.` 실패(S6-2와 같은 줄이라 그대로 막힘). **③ 부분**.
- D6: 질문 `It's coming.`(S6-5와 같은 줄!) + `What do we do?` ① `Over here!`는 처음 보는 말인데 2단어라 쉽게 선택 → `Wow.`; ② `Run!`도 한 번 해 봄 → "It's chasing us."(장면 2에서 배운 줄이라 반가워함).
- M(장면 3~4 이어 하기, 4분 설계 3 → **실제 4분**): 장면 3은 Mikey, 장면 4는 JJ(Day 5와 반대 역할부터). 장면 3(What do you mean? 부분 / I died ✓ / Woah, it really works. 부분), 장면 4(Oh, we found the first key. 부분 / Let's go find the other two. 실패 / Okay, one more to go. 부분). 아이가 "엄마가 해 줘"를 한 번.

**(d) 두 역할**: JJ가 확실히 더 어려움(S6-2, S6-4, S6-6 모두 길거나 연결). Mikey는 Can we even do that?만 어렵고 나머지가 2단어 안팎이라 가볍지만, 그 줄은 JJ의 두 번째 줄을 이끌어 내는 질문이어서 둘이 연결됨.

**(e) 집중·느낌**: 덫 그림은 신나서 "나 이거 놓고 싶어" 하는 반응. 하지만 N4 판 1에서 S6-2에서 6+5회를 시도해도 안 돼서 판 2 JJ에서는 **S6-2 차례에 아예 입을 닫음**(3번 실패 → "내일 다시" 표시가 나옴, 그러나 내일은 시험일이라 내일 다시 기회가 없음). 총 23분, 마지막 M에서 지쳐서 "시간 몇 분 남았어?" 질문.

---

## Day 7 — 전체 36줄 두 판 + 다시 말하기 시험 (설계 18분)

**전날 기억**: 장면 6의 Let's set up a trap / escape, Please work, 장면 5·6 이미지와 열쇠·문·덫 그림은 선명. 가장 약한 것은 장면 1 줄 4·5·6, 장면 4 줄 1·3·5, 장면 2 줄 1.

**시간(실제 21분, 설계 18)**: W 1.5 + 판 1 7(Mikey, 36줄 중 아이는 18줄을 하며 컴퓨터 줄 듣기 포함) + 판 2 6(JJ) + 다시 말하기 4.5 + 마무리 2. 36줄이 5분에 안 들어감(줄당 ~8초가 아니라 ~12초).

### 힌트 없이(H4) 36줄 첫 시도 결과

**JJ 역할 18줄** (7 성공 / 9 부분 / 2 실패)

| 줄 | 문장 | 결과 | 아이 발화 |
|---|---|---|---|
| S1-1 | What's this? | 성공 | "What's this?" |
| S1-4 | Let's start searching. | 부분 | "Let's 스타트… 서치" |
| S1-5 | This place looks huge. | 부분 | "This place… huge" |
| S2-2 | That's the monster. | 성공 | "That's the monster" |
| S2-4 | It's chasing us. | 성공 | "It's 체이싱 us" |
| S2-5 | Hurry. | 성공 | "허리!" |
| S3-1 | Oh no, Mikey, don't move. | 부분 | "Oh no, Mikey, no move" |
| S3-3 | No, Mikey, stop. | 성공 | "No, Mikey, 스탑" |
| S3-5 | Hmm. See? | 성공 | "음… 씨?" |
| S4-1 | Oh, we found the first key. | 부분 | "Oh, we got… first key" |
| S4-3 | Let's go find the other two. | 실패 | "Let's go… 몰라" |
| S4-5 | Okay, one more to go. | 부분 | "Okay, one more… go" |
| S5-1 | Oh, there's a door here, but it's locked. | 부분 | "There's a door here… 락" |
| S5-3 | I think so. | 부분 | "아이 싱크 쏘" |
| S5-5 | Please work. | 성공 | "Please work" |
| S6-2 | Let's set up a trap and find out. | 실패 | "Let's set 트랩… 몰라" |
| S6-4 | All right, the trap is set. | 부분 | "All right, 트랩 set" |
| S6-6 | Awesome. Now we can escape. | 부분 | "Awesome. Now we can… 이스케잎" |

**Mikey 역할 18줄** (9 성공 / 7 부분 / 2 실패)

| 줄 | 문장 | 결과 | 아이 발화 |
|---|---|---|---|
| S1-2 | A monster? | 성공 | "A monster?" |
| S1-3 | Let's get out of here. | 성공 | "Let's get out of here" |
| S1-6 | Oh, should we go that way? | 부분 | "Oh, we go that way?" |
| S2-1 | There's something there. | 부분 | "There's… 썸띵" |
| S2-3 | Oh, no. | 성공 | "Oh no" |
| S2-6 | Where do we go? | 성공 | "Where do we go?" |
| S3-2 | What do you mean? | 부분 | "What you mean?" |
| S3-4 | I died. | 성공 | "I died" |
| S3-6 | Woah, it really works. | 부분 | "Wow, it works" |
| S4-2 | Oh, sweet. That's great. | 성공 | "Oh sweet. That's great" |
| S4-4 | We got the second key. | 부분 | "We got second key" |
| S4-6 | That's the final key. | 부분 | "That's final key" |
| S5-2 | Do we need to find the key? | 실패 | "Do we… key?" |
| S5-4 | Look, JJ. I found another one. | 부분 | "Look, JJ. I found… 어나더" |
| S5-6 | Oh, we got it. | 성공 | "Oh, we got it" |
| S6-1 | Can we even do that? | 실패 | "Can we… 몰라" |
| S6-3 | Got it. | 성공 | "Got it" |
| S6-5 | It's coming. | 성공 | "It's coming" |

- **합계(36줄, H4): 성공 16 / 부분 16 / 실패 4.** (JJ 7/9/2, Mikey 9/7/2)
- 단계를 내려가며 결국 성공할 수 있었던 줄: H3(한국어)에서 +3 → 누적 19, H2(그림+소리 힌트)에서 +11 → 30, H1(글자)에서 +5 → 35. **H1에서도 부분에 그친 줄 1개**(S6-2).
- 아이가 "했어요"를 누른 줄 수가 실제 성공 줄보다 많음(부분 성공 줄도 "다 했어요"로 누름). 별 계산이 후해질 위험.
- 판 1(Mikey)에서 장면 1·2 줄은 다소 막혔지만(컴퓨터가 JJ를 읽어 주는 소리가 힌트가 됨) 판 2(JJ)에서는 같은 줄의 컴퓨터 쪽 소리를 들은 직후라 거의 다 기억함 — **판 1의 컴퓨터 줄 듣기가 판 2의 힌트 역할을 해서 판 2가 쉽게 느껴짐**(측정 오염).

### 사다리 최고 단계에서 아이가 실제로 만들 수 있는 문장 (힌트 거의 없이)

1. Let's get out of here. (1-a ③) · 2. A monster? Let's get out of here. (1-a ④, 이은 줄)
3. Let's run to the door! (2-a ③) · 4. The monster is chasing us. (2-b ③, "The monster chasing us"로 부분)
5. Mikey, don't move. (3-a ③) · 6. We got the second key. (4-a ③, second 부분)
7. There's a door here. (5-a ③) · 8. Let's set up a trap. (6-a ③, trap 부분)
- 둘 이상의 문장을 이어 말하는 ④ 칸을 말로 끝낸 것은 1-a뿐. 2-a·3-a·4-a·6-a ④는 모두 실패 또는 미시도. **전이 시험**(안 배운 새 문장 만들기): "There's a door here." 틀에서 "There's a key here."는 말할 수 있었음(5-a의 틀). 그 외 새 문장은 없음.

### 그림 6장 다시 말하기 (요약 문장 `[요약]` 기준)

| 그림 | 기준 요약 문장 | 아이가 실제로 말한 것 | 별 |
|---|---|---|---|
| 1 던전 도착 | We are in a dungeon. | (H2 소리 힌트 "We are in…" 후) "We are in… 던전" | ★★(힌트 후) |
| 2 쫓아옴 | A monster chases us. | "Monster! Run! Monster chasing us." | ★★(같은 뜻, 문법 틀림) |
| 3 조용히 | We have to be quiet. | "Mikey, don't move! Stop!" | ★(대사 외침, 요약 문장 아님) |
| 4 열쇠 | We find three keys. | "We got three key! Second key, final key." | ★★ |
| 5 잠긴 문 | We open the door. | "Door… Please work! We got it." | ★★ |
| 6 덫·탈출 | We make a trap and we escape. | (H2 힌트 "We make…" 후) "We make 트랩… escape!" | ★ |

- 별 합계 **10/12**(힌트 쓴 그림 2, 요약 문장을 그대로 말한 그림 0~1, 같은 뜻의 영어 문장 4). 다시 말하기에 **영어 문장 단위가 나온 것**은 1차(단어 외침 6개)와 큰 차이. 하지만 요약 문장 자체(`We are in a dungeon.` / `We have to be quiet.`)는 대사에 없는 말이라 장면 1·3·6 그림에서는 대사로 말하거나 힌트가 필요.
- 이어서 6문장을 연결해 말하기는 문장 사이가 끊겨서 6개 문장이 아닌 "6개의 짧은 문단"이 됨(and then 같은 연결어 없음).

**(e) 집중·느낌**: 판 1은 36줄을 듣고 말하는 과정이 길어서 5~6분째 어깨를 처짐; 판 2에서 JJ를 하며 약간 신남. 다시 말하기에서 그림 6장 순서대로 훑는 건 가장 즐거워함("내가 이야기를 해!"). 마지막 부모 박수에 만족. 전반적 성취감은 1차(7일째 "나 영어 잘 못하나 봐")보다 **높음** — 이야기가 있고 문장 단위로 말했다는 느낌이 있음.

---

## 일별 요약 수치

| Day | 새 줄 | 새 단어(모름) | 설계 분 | 실제 분 | 20분 초과 | 사다리 최고 칸 | 집중 끊긴 지점 |
|---|---|---|---|---|---|---|---|
| 1 | 6 | 약 7 | 17 | 20 | 아니오(정각) | 1-a ④ | N2 5분쯤 S1-5 3번째 시도 |
| 2 | 6 | 약 4 | 19 | 20 | 아니오(정각) | 2-a ③, 2-b ② | N4 판 2 S2-1 |
| 3 | 6 | 약 5 | 19 | 22 | **예(+2)** | 3-a ③ | S3-6 3번째 시도, 마지막 E |
| 4 | 6 | 약 6 | 19 | 19 | 아니오 | 4-a ③(부분) | S4-3 5번째 시도 후 |
| 5 | 6 | 약 4 | 19 | 21 | **예(+1)** | 5-a ④(부분) | S5-1 11번째, M 중간 |
| 6 | 6 | 약 5 | 19 | 23 | **예(+3)** | 6-a ③(부분) | S6-2 판 2에서 입 닫음, M 후반 |
| 7 | 0 | — | 18 | 21 | **예(+1)** | — | 판 1 5~6분째 |

---

## 막힌 문장 상위 5개 (시도 횟수·힌트 하강 기준)

1. **S5-1** `Oh, there's a door here, but it's locked.` — 8단어 + but 연결 + locked. 11회 시도 후에도 부분(Day 5·6·7 모두 부분).
2. **S6-2** `Let's set up a trap and find out.` — 8단어 + set up/find out. 11회+ H1에서도 부분, Day 7 실패. 판 2에서 입 닫음.
3. **S5-2** `Do we need to find the key?` — 7단어 질문, need to. Day 7 실패.
4. **S4-3** `Let's go find the other two.` — other two, go find. Day 4~7 계속 막힘, "내일 다시" 표시도 이어서 계속 실패.
5. **S6-1** `Can we even do that?` — even 뜻. Day 7 실패.
(그 다음: S1-6 `Oh, should we go that way?` 부분, S3-6 `Woah, it really works.` 부분)

---

# 1차 시뮬레이션과의 비교

| 항목 | 1차(옛 코스, 40줄) | 2차(새 코스, 36줄) | 판단 |
|---|---|---|---|
| 20분 초과 일수 | 3일(Day 1 25~27, Day 3 22, Day 6 23~25) + Day 2가 거의 20 | **4일**(Day 3 22, Day 5 21, Day 6 23, Day 7 21) | 일수는 비슷하거나 약간 늘었지만 **초과 폭은 줄었음**(최대 +7 → +3). Day 1은 "그만할래" 없이 마침 |
| 평균 실제 분(Day 1~6) | 약 21.5 | 약 20.8 | 소폭 개선 |
| 하루 새 줄 | 7,6,7,6,7,7 + 훑기 | 6,6,6,6,6,6 | 쏠림 해소 |
| Day 7 힌트 없이 | JJ 19줄 중 **성공 8 / 부분 7 / 실패 4** (Mikey 줄은 안 해 봄) | **36줄 중 성공 16 / 부분 16 / 실패 4** (JJ 7/9/2, Mikey 9/7/2) | 성공 비율은 비슷(약 42~44%), **실패 줄은 4/19(21%) → 4/36(11%)로 감소**. 다만 줄이 쉬워진 효과도 섞여 있음 |
| 다시 말하기 수준 | 단어 위주 외침 6개("What's this? A monster!" / "Run!" / "We got key!"…), 별 환산 약 6/12 | 요약 문장 또는 같은 뜻의 문장 4개 + 대사 외침 2개, **10/12** | **크게 개선**(요약 문장이 있어서 이야기의 뼈대가 말로 나옴). 단 그림 1·3·6은 힌트 또는 대사로 때움 |
| 장면 순서·이야기 | 장면 3 제목-대사 불일치, 장면 5·6 중복 혼란 | 불일치 없음(아이가 "문이 또 열려?"라고 하지 않음) | 해결 |
| 막힌 문장 상위 5 | S1-2 ladder / S3-6 Just do what I do / S2-6 Let's run over to this side / S5-3 There's a lock on it / S1-7 maze | S5-1 / S6-2 / S5-2 / S4-3 / S6-1 | 어휘 문제(ladder·maze·관용구)는 사라지고 **길이(7~8단어)·연결(but, and)** 문제로 이동 |

핵심 해석: 새 코스는 "뜻을 몰라서 못 하는 줄"과 이야기 혼란을 거의 없앴고, 다시 말하기가 문장 단위로 올라갔어요. 하지만 일주일 후 H4 성공률은 비슷하고, 남은 어려움은 **7~8단어 ③ 줄 4개와 두 번째 Day 5·6의 몰림**이에요.

---

# 새 코스에 남은 문제 우선순위 5개

1. **장면 5·6의 ③ 줄 4개(S5-1, S5-2, S6-2, S6-1)와 Day 5·6의 시간 몰림** — Day 5는 ③ 줄 둘(S5-1·S5-2) + 복습 6줄 + 이어 하기 M이 겹쳐 21분, Day 6은 ③ 줄(S6-2) + 새 그림 + M으로 23분. S5-1은 11회, S6-2도 11회 이상 시도하고도 H1에서 부분 성공. 설계는 ③을 "②처럼" 취급하지만 아이에게는 사다리 ④ 수준. → 이 줄들은 **두 문장으로 쪼개거나(There's a door here. / But it's locked.) 사다리에서만 쓰고 역할극에서는 ② 길이로** 줄이기.
2. **고르는 순간(D1·D2·D5·D6)의 설계 충돌** — D1 질문이 Mikey의 줄 S1-6과 같아서 Mikey 역 아이가 같은 질문을 두 번 말하거나 듣는 꼴, D2의 `What do we do?`는 S2-6 `Where do we go?`와 혼동, D5는 새 단어 `lock`(rock 혼동)이 질문에, D6 질문은 S6-5와 같은 `It's coming.` + 가르친 적 없는 `Over here!`. 아이는 항상 **더 짧고 아는 쪽(Yeah / Be careful / Run!)**만 골라 두 번째 선택지는 거의 안 쓰임. → 질문을 줄 배정이 안 겹치게 바꾸고, 선택지 ②가 그날 N3 사다리 칸(예: 5-b `Let's try.`)과 이어지게.
3. **H2 "줄의 첫 2~3단어 소리"가 줄을 구별하지 못하는 경우** — `Oh, we…`로 시작하는 S4-1(`Oh, we found the first key.`)과 S5-6(`Oh, we got it.`), `Let's …`로 시작하는 S1-3·S1-4·S4-3·S6-2, `Oh no…` S2-3·S3-1. Day 4·5에서 H2 힌트 "Oh, we…"를 듣고 엉뚱한 줄(Oh, we got the key)이 나옴. → H2는 **줄마다 그림 한 컷(첫 단어 + 핵심 단어 소리)**이나 핵심 단어(found / first key, other two, but locked)를 소리로 주기.
4. **장면 4의 S4-3 `Let's go find the other two.`와 S4-1·S4-4 서수 문장(first/second/other)** — 설계는 "② 6줄(4~6단어)로 가벼움"이라 했지만 실제로 새 단어가 6개(found, first, other, second, final, sweet)여서 Day 4~7 내내 S4-3이 가장 약한 줄. Day 4에서 이 줄을 "내일 다시"로 넘긴 뒤에도 복습 목록에 S4-3이 다시 들어와(Day 5) 실패 반복. → S4-3을 **사다리에서만 쓰고 역할극 줄은 `Let's find the other keys.`처럼 단어가 더 흔한 말로**, 또는 서수(first/second/final)를 손가락으로 먼저 소개하는 1분을 N1에 고정.
5. **요약 문장 어휘가 대사에 없음(`dungeon`, `quiet`)** — Day 7 그림 1·3에서 요약 문장 대신 H2 소리 힌트나 대사 외침(`Mikey, don't move!`)이 나옴. 매일 E에서 요약 문장 한 줄을 말하게 해도 그림과 연결이 약함(Day 3 E는 부모가 대신 읽음). → 장면 1·3·6의 **요약 문장에 쓰는 단어를 그날 W/N1에서 그림과 함께 한 번 더 말해 보게** 하거나, 요약 문장을 대사 한 줄과 묶기(예: 장면 3 요약 `We have to be quiet.` ↔ 줄 `Don't move.`).

---

# 설계에서 고치면 좋은 것 (우선순위 밖 포함)

- **사다리 ④ 칸은 선택 도전(별 보너스)으로**: 2-a·3-a·4-a·6-a ④(두 문장·8~9단어)는 한 번도 말로 끝낸 적이 없고 1-a ④만 "이미 말한 두 줄을 잇는 것"이라 성공. ④ 실패가 "너무 길어" 짜증을 부름(Day 2·3·6). 실패 시 문구(예: "여기까지도 멋져요!")를 설계에 넣기.
- **"3번 실패 → 내일 다시"가 Day 7에는 갈 곳이 없음**: S6-2는 Day 6에서 "내일 다시"로 넘어가고 Day 7 판 1·2 때 다시 실패. Day 6의 "내일 다시" 줄은 Day 7 시작에 **쉬운 단계로 먼저 복습**하는 규칙을 명시.
- **Day 7의 힌트 단계 규칙이 비어 있음**: 전체 36줄을 H4로 보는지 단계 내림을 쓰는지 설계가 모호함. 시험은 H4 첫 시도만 기록하고, 이후 단계는 "연습"으로 분리해야 측정이 깨끗해짐. 또 판 1에서 컴퓨터가 읽어 준 줄이 판 2의 힌트가 되므로 **판 2 줄 순서를 섞거나 판 2는 컴퓨터 줄 소리를 줄이기**.
- **복습 R의 "반대 역할로 시작"이 의미 없음**: 복습 줄이 Mikey·JJ 줄을 섞어 정해져 있어 아이는 역할을 바꾸는 느낌이 없음. 복습 줄을 역할별로 묶어(어제 JJ 줄 3 + 어제 Mikey 줄 2 식) 보여 주기.
- **시간 설계에 현실 계수**: 발음 비교 듣기(+1분), 역할 교대 설명(+1분), 새 그림(+1분), 부모 설명(Day 3 +2분)이 설계 합계에 없어서 Day 3·5·6·7이 20분을 넘김. 설계 합계를 17~18분으로 낮추거나 "18분이 되면 M·E 줄이기" 자동 규칙을 기본값으로.
- **아이 체크("했어요 👍")의 신뢰성**: 7살은 부분 성공도 "다 했어요"로 누름. 별을 앱 판정이 아니라 **부모 확인**(하루 마무리 화면에 막힌 줄 3개만 보여 주고 별 주기)으로 보정.
- **이어 하기 M 역할 고정이 불만**: Day 5·6 M에서 "JJ→Mikey 고정"이 아이가 좋아하는 Mikey를 뒤로 미룸. 아이가 순서를 고르되 두 역할 비율만 맞추기.
- **Day 3 장면의 뜻 의존**: S3-5 `Hmm. See?`와 S3-1·S3-3의 상황(소리 내면 괴물이 옴)은 sc02 그림만으로는 안 통하고 부모 설명이 꼭 필요(+2분). 설계의 부모 한 줄(§I)을 **앱 화면에 장면 소개 문구로 직접 띄우기**.

---

**한 줄 면책**: 이 문서는 AI가 7살 아이를 흉내 낸 추정이어서 실제 아이의 성공률·소요 시간·발음과 다를 수 있어요.
