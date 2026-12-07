# JJ & Mikey 교재 — 상황별 분류 제안 (분석 보고)

조사일: 2026-12-07 · 자료: Maizen 채널(JJ & Mikey) 영상 **32개의 영어 자동 자막**(자막 텍스트만, 영상은 내려받지 않음) · 기존 교재 `courses/jjmikey`(Day 1~16, 64문장)를 **상황별 카드로 다시 나누기 위한 분석**이에요. 이 문서는 분석만 담고, 앱 코드와 교재 데이터는 바꾸지 않았어요.

## 0. 한눈에 보기
- 32개 영상 = 이전에 쓴 16개 + 새로 받은 16개(마인크래프트 건설 챌린지·100일 생존·호러 모드·좀비, 로블록스 아쿠아리움·브레인롯·젠가·타워 오르기 등)..
- 제안: **10개 상황**. 기존 64문장은 모두 한 곳에 들어가요(상황당 3~10개). 비어 있는 곳을 메울 **새 문장 후보 38개**를 정리했어요(§2 각 상황의 (d)).
- 기찬이 든 예 중 **몬스터·좀비, 건설, 일상 대화**는 자막에서 실제로 아주 많이 나와서 살렸어요. **마을 주민과 대화**(villager 4/32 영상, 24회)와 **사냥**(hunter는 "스피드러너 vs 헌터" 게임 이름이라 동물 사냥 대화가 아님)은 자막 근거가 약해서 독립 상황으로 만들지 않았어요(§4).

## 1. 상황 체계 (10개) — 한 표로

| 순서(공부) | 코드 | 상황 | 기존 문장 | 새로 필요 | 합계 | 기존 문장 평균 길이 |
|---|---|---|---|---|---|---|
| 1 | H | **도움·협동·의논** (Asking for help and teamwork) | 8 | 4 | 12 | 4.2단어 |
| 2 | I | **감탄·칭찬·성취** (Reactions, praise and success) | 8 | 3 | 11 | 3.4단어 |
| 3 | G | **길 찾기·이동** (Directions and moving around) | 8 | 4 | 12 | 4.6단어 |
| 4 | A | **몬스터·낯선 것 발견** (Spotting a mob or something strange) | 6 | 4 | 10 | 4.5단어 |
| 5 | B | **위험 피하기·도망·탈출** (Danger, warnings and escape) | 10 | 4 | 14 | 4.9단어 |
| 6 | C | **건설·제작** (Building and crafting) | 4 | 4 | 8 | 5.0단어 |
| 7 | D | **채굴·탐험·찾기** (Mining, exploring and finding) | 6 | 3 | 9 | 5.3단어 |
| 8 | E | **아이템·상자·상점** (Items, chests and shops) | 8 | 3 | 11 | 4.9단어 |
| 9 | F | **음식·먹기** (Food and eating) | 3 | 4 | 7 | 5.3단어 |
| 10 | J | **미션·게임 규칙·승패** (Challenge rules, points and winning) | 3 | 5 | 8 | 3.7단어 |
| | | 합계 | 64 | 38 | 102 | |

*순서는 §5의 "처음 공부할 상황 순서". 코드(A~J)는 문서 안에서 부르기 위한 이름일 뿐이에요.*

### 분류 방법(근거)
1. 32개 자막을 줄 단위로 정리(자동 자막의 겹침 제거)하고, **글자가 똑같은 문장이 아니라 패턴(정규식)** 으로 묶어 세었어요. 구조가 같으면 같은 문장으로 봐요(예: *There's a cow / There's a creeper* → **There's a + 명사**). 구동사는 이전과 같은 원칙으로 포함했어요.
2. 빈도는 **`영상 수/32 · 출현 횟수`**. 영상 수를 먼저 보고, 같으면 출현 횟수를 봐요.
3. 상황은 ① 영상마다 장면 어휘(몬스터, 블록·집, 광물·동굴, 음식, 상자·상점, 이동, 규칙·점수)가 얼마나 몰려 있는지 센 값과 ② 대사의 기능(도움 요청, 감탄)으로 정했어요. 표현이 한 상황에만 속하지 않는 경우(예: *Hang on*은 도망칠 때도, 건설할 때도 나와요)가 많아서 **가장 자연스러운 한 곳**에만 넣고, 이웃 상황은 표에 적었어요.
4. 제외: 구독·좋아요 멘트, 효과음 표기, 때리기·죽이기·욕 같은 거친 표현(die/dead 15/32, hit/attack 23/32, kill 등), 로블록스 "steal(훔치기)" 놀이 표현. 영상 원문은 길게 옮기지 않았고, 예문은 아이용으로 새로 쓴 문장이에요.
5. 한계: 자동 자막이라 인식 오류가 있고(예: *mine* 소유격과 *mine* 캐다가 섞임), 정규식 집계는 근사치예요. 영상 수·횟수는 "대략 이 정도 비중"으로 읽어 주세요. 회수가 낮은 표현(3/32 이하)은 표에서 빼고 §3의 "약한 근거"로만 남겼어요.

## 2. 상황별 상세

### H. 도움·협동·의논 — Asking for help and teamwork
**(a) 상황**: 기다려 달라, 도와 달라, 같이 계획하자, 고맙다·미안하다 같은 친구끼리의 말.  
*장면 근거*: 어휘 목록이 아니라 기능(대화) 표현 · Hang on 32/32, Thank you 32/32, You're right 26/32

**(b) 자주 나오는 표현·패턴 후보** (빈도 = 영상 수/32 · 출현 횟수)

| # | 표현·패턴 | 뜻 | 빈도 | 예문(새로 쓴 문장) |
|---|---|---|---|---|
| 1 | **Let's + 동사** | ~하자 | 32/32 · 1138 | Let's try it. |
| 2 | **Hang on! / Wait (for me)** | 잠깐만! / 기다려 | 32/32 · 291 | Hang on! Wait for me. |
| 3 | **Thank you / Thanks** | 고마워 | 32/32 · 148 | Thank you! |
| 4 | **I think we ... / I think so** | ~인 것 같아 | 30/32 · 137 | I think we can. |
| 5 | **We can ... / We should ...** | 우린 ~할 수 있어 | 26/32 · 298 | We can do it. |
| 6 | **You're right!** | 네 말이 맞아! | 26/32 · 99 | You're right! |
| 7 | **Do you want to ...?** | ~할래? | 26/32 · 81 | Do you want to try? |
| 8 | **We need to ... / We have to ...** | 우린 ~해야 해 | 23/32 · 102 | We need to make a plan. |
| 9 | **What do we do now?** | 이제 뭐 하지? | 17/32 · 52 | What do we do now? |
| 10 | **Good idea! / Great idea!** | 좋은 생각이야! | 17/32 · 33 | Good idea! |
| 11 | **Sorry / My bad** | 미안 | 15/32 · 31 | Sorry, my bad. |
| 12 | **Don't worry!** | 걱정 마! | 15/32 · 26 | Don't worry! |
| 13 | **Are you okay?** | 괜찮아? | 11/32 · 19 | Are you okay? |
| 14 | **Go ahead / Your turn** | 먼저 해 / 네 차례 | 10/32 · 17 | Go ahead! |
| 15 | **Together** | 같이 | 9/32 · 18 | Let's do it together. |

**(c) 기존 문장 매핑** (Day.번호)

- Day 1-1 · Hang on! Wait for me. — 잠깐만! 나 기다려 줘.
- Day 7-1 · Go ahead, you can go first. — 먼저 해, 네가 먼저 가도 돼.
- Day 7-2 · We need to come up with a plan. — 우리 계획을 생각해 내야 해.
- Day 7-3 · Don't worry! — 걱정 마!
- Day 9-3 · Are you okay? — 너 괜찮아?
- Day 9-4 · What do we do now? — 우리 이제 뭐 하지?
- Day 14-3 · You're right! — 네 말이 맞아!
- Day 16-3 · Let me try. — 내가 해 볼게.

**(d) 비어 있어 새로 필요한 문장**

| 영어 | 한국어 | 근거 |
|---|---|---|
| Thank you! | 고마워! | thank you 32/32 |
| Sorry, my bad. | 미안, 내 잘못이야. | sorry 15/32 |
| Can you help me? | 나 좀 도와줄래? | help 17/32 · can you 9/32 |
| Let's try it! | 그거 해 보자! | let's try 25/32 |

### I. 감탄·칭찬·성취 — Reactions, praise and success
**(a) 상황**: 와! 멋지다, 해냈다, 믿을 수 없다 같은 놀람과 칭찬의 말.  
*장면 근거*: 어휘 목록이 아니라 기능(반응) 표현 · Wow 32/32, No way 31/32, This is amazing 31/32

**(b) 자주 나오는 표현·패턴 후보** (빈도 = 영상 수/32 · 출현 횟수)

| # | 표현·패턴 | 뜻 | 빈도 | 예문(새로 쓴 문장) |
|---|---|---|---|---|
| 1 | **Wow! / Whoa!** | 우와! | 32/32 · 866 | Wow! |
| 2 | **This is amazing / awesome** | 이거 멋져 | 31/32 · 197 | This is amazing! |
| 3 | **No way!** | 말도 안 돼! | 31/32 · 143 | No way! |
| 4 | **Look at this! / Check this out!** | 이것 좀 봐! | 29/32 · 77 | Check this out! |
| 5 | **It's so + 형용사 (big/cool/cute)** | 정말 ~해 | 21/32 · 53 | It's so big! |
| 6 | **the best / so good** | 최고야 | 21/32 · 37 | This is the best! |
| 7 | **I did it! / We did it!** | 내가 해냈어! | 20/32 · 71 | I did it! |
| 8 | **Good job! / Nice one!** | 잘했어! | 15/32 · 29 | Good job! |
| 9 | **I can't believe it** | 믿을 수가 없어 | 13/32 · 20 | I can't believe it! |
| 10 | **That's crazy / insane** | 말도 안 돼 (놀람) | 11/32 · 19 | That's crazy! |
| 11 | **I love it / I like ...** | 정말 좋아 | 10/32 · 11 | I love it! |
| 12 | **That looks great / cool** | 멋있어 보여 | 9/32 · 15 | That looks great! |
| 13 | **so cute / funny** | 정말 귀여워 / 웃겨 | 7/32 · 15 | They're so cute! |
| 14 | **I can't wait** | 너무 기다려져 | 7/32 · 12 | I can't wait! |

**(c) 기존 문장 매핑** (Day.번호)

- Day 4-3 · This is amazing! — 이거 정말 멋져!
- Day 8-1 · Check out this orca! — 이 범고래 좀 봐!
- Day 8-3 · They're so cute! — 걔네 정말 귀여워!
- Day 10-4 · I can't wait! — 너무 기다려져!
- Day 12-1 · Come here! Look at this. — 이리 와! 이것 좀 봐.
- Day 12-2 · It's so big! — 정말 커!
- Day 12-4 · That looks great! — 그거 멋있어 보여!
- Day 13-4 · I did it! — 내가 해냈어!

**(d) 비어 있어 새로 필요한 문장**

| 영어 | 한국어 | 근거 |
|---|---|---|
| No way! | 말도 안 돼! | no way 31/32 |
| Good job! | 잘했어! | good job 15/32 |
| Wow! Look at that! | 우와! 저것 봐! | wow 32/32 |

### G. 길 찾기·이동 — Directions and moving around
**(a) 상황**: 어디로 가라고 안내하고, 따라오게 하고, 뛰고 올라가고 타는 말.  
*장면 근거*: 이동·길 어휘 557회, 9개 영상에서 밀집 · Over here/there 27/32, This way 21/32, Where is 22/32

**(b) 자주 나오는 표현·패턴 후보** (빈도 = 영상 수/32 · 출현 횟수)

| # | 표현·패턴 | 뜻 | 빈도 | 예문(새로 쓴 문장) |
|---|---|---|---|---|
| 1 | **Up here / Down here / In here** | 위에 / 아래에 / 안에 | 29/32 · 199 | Come up here! |
| 2 | **Over here / Over there** | 여기야 / 저기야 | 27/32 · 156 | Over there! |
| 3 | **Let's go!** | 가자! | 25/32 · 180 | Let's go! |
| 4 | **Come on! / Come here** | 어서 / 이리 와 | 23/32 · 75 | Come on, follow me! |
| 5 | **Where is ...?** | ~는 어디 있어? | 22/32 · 79 | Where is the door? |
| 6 | **This way! / That way** | 이쪽이야! | 21/32 · 67 | This way! |
| 7 | **Jump! / Climb!** | 점프해! / 올라가! | 19/32 · 94 | I can climb the tree. |
| 8 | **Almost there / We're here / We made it** | 거의 다 왔어 / 도착했어 | 17/32 · 51 | We're almost there. |
| 9 | **Keep going** | 계속 가 | 16/32 · 38 | Keep going! |
| 10 | **Follow me** | 따라와 | 15/32 · 33 | Follow me! |
| 11 | **Go in / out / up / down / back** | 들어가 / 나가 / 올라가 / 내려가 / 돌아가 | 13/32 · 21 | Go up the stairs. |
| 12 | **boat / ride / car** | 배 / 타기 / 차 | 11/32 · 44 | Get in the boat! |
| 13 | **Slow down / Speed up** | 천천히 / 빨리 | 6/32 · 8 | Slow down! |
| 14 | **Turn left / right** | 왼쪽 / 오른쪽 | 5/32 · 6 | Turn left. |
| 15 | **Get in / on / off (the boat)** | (배에) 타 / 내려 | 4/32 · 7 | Get in the boat! |

**(c) 기존 문장 매핑** (Day.번호)

- Day 2-1 · Come on, follow me! — 어서, 날 따라와!
- Day 4-2 · Keep going! We're almost there. — 계속 가! 거의 다 왔어.
- Day 5-1 · I'll catch up to you. — 금방 따라갈게.
- Day 5-4 · I can climb the tree. — 나는 나무에 올라갈 수 있어.
- Day 8-2 · Get in the boat! — 배에 타!
- Day 9-2 · Slow down! You're too fast. — 천천히! 너무 빨라.
- Day 10-3 · Do you see the door? — 문이 보여?
- Day 13-2 · Where is the door? — 문이 어디 있어?

**(d) 비어 있어 새로 필요한 문장**

| 영어 | 한국어 | 근거 |
|---|---|---|
| This way! | 이쪽이야! | this way 21/32 |
| Over there! | 저쪽이야! | over there 27/32 |
| Where are you? | 너 어디 있어? | where is/are 22/32 |
| Jump! | 점프해! | jump/climb 19/32 |

### A. 몬스터·낯선 것 발견 — Spotting a mob or something strange
**(a) 상황**: 뭔가 나타났을 때 "저게 뭐야?" "~가 온다!" 하고 알아채고 알려 주는 말.  
*장면 근거*: 몬스터·낯선 것 관련 어휘 895회(12개 영상에서 밀집, B와 합산) · There's a ~ 30/32, What's that 25/32

**(b) 자주 나오는 표현·패턴 후보** (빈도 = 영상 수/32 · 출현 횟수)

| # | 표현·패턴 | 뜻 | 빈도 | 예문(새로 쓴 문장) |
|---|---|---|---|---|
| 1 | **There's a + 명사** | ~가 있어 | 30/32 · 136 | There's a cow over there. |
| 2 | **Oh no!** | 이런! / 안 돼! | 26/32 · 143 | Oh no! It's so big. |
| 3 | **What's that (sound)?** | 저거 뭐야? / 저 소리 뭐야? | 25/32 · 49 | What's that sound? |
| 4 | **What is it? / What is that?** | 그게 뭐야? | 22/32 · 55 | What is it? |
| 5 | **It looks like a ...** | ~처럼 보여 | 20/32 · 54 | It looks like a big house. |
| 6 | **It's so + 형용사** | 정말 ~해 | 19/32 · 37 | It's so dark in here. |
| 7 | **What's this?** | 이거 뭐야? | 19/32 · 32 | What's this? It looks new. |
| 8 | **Watch out!** | 조심해! | 17/32 · 37 | Watch out! It's behind you. |
| 9 | **Is that/this a ...?** | 저거 ~야? | 15/32 · 31 | Is that a cow? |
| 10 | **scary / I'm scared** | 무서워 | 14/32 · 40 | It's scary. |
| 11 | **X is coming / Here comes X** | ~가 와요 / ~가 온다 | 9/32 · 14 | Here comes a big cow! |
| 12 | **It's chasing us** | 그게 우릴 쫓아와 | 8/32 · 11 | It's chasing us! |
| 13 | **Behind you!** | 네 뒤에! | 8/32 · 11 | Look! Behind you! |
| 14 | **Do you see / hear ...?** | ~가 보여? / 들려? | 8/32 · 8 | Do you see that? |

**(c) 기존 문장 매핑** (Day.번호)

- Day 1-2 · Watch out! A creeper is behind you. — 조심해! 네 뒤에 크리퍼가 있어.
- Day 3-3 · What's that sound? — 저 소리 뭐야?
- Day 3-4 · There's a creeper! — 크리퍼가 있어!
- Day 6-3 · I think it is a cow. — 소인 것 같아.
- Day 16-2 · Here comes a zombie! — 좀비가 와요!
- Day 16-4 · The zombies are coming! — 좀비들이 오고 있어!

**(d) 비어 있어 새로 필요한 문장**

| 영어 | 한국어 | 근거 |
|---|---|---|
| Oh no! It's so big! | 이런! 정말 커! | oh no 26/32 · it's so ~ 19/32 |
| What's this? | 이거 뭐야? | what's this 19/32 |
| It's chasing us! | 그게 우릴 쫓아와! | chasing 8/32 |
| Do you hear that? | 저 소리 들려? | do you see/hear 8/32 |

### B. 위험 피하기·도망·탈출 — Danger, warnings and escape
**(a) 상황**: 경고하고(조심해!), 서두르고, 도망치고, 숨고, 안전한 곳으로 가는 말.  
*장면 근거*: 위험 어휘와 합산 895회 · Oh no 26/32, Hurry up 18/32, Run away 20/32, Be careful 21/32

**(b) 자주 나오는 표현·패턴 후보** (빈도 = 영상 수/32 · 출현 횟수)

| # | 표현·패턴 | 뜻 | 빈도 | 예문(새로 쓴 문장) |
|---|---|---|---|---|
| 1 | **We have to ... (go/hurry/get out)** | 우린 ~해야 해 | 28/32 · 95 | We have to get out. |
| 2 | **Be careful (with ...)** | ~ 조심해 | 21/32 · 85 | Be careful with the lava. |
| 3 | **Run away! / Run!** | 도망쳐! | 20/32 · 93 | Run away! |
| 4 | **Stop!** | 멈춰! | 20/32 · 53 | Stop! Don't move. |
| 5 | **Hurry up!** | 서둘러! | 18/32 · 89 | Hurry up! It's late. |
| 6 | **Help! / Help me!** | 도와줘! | 17/32 · 56 | Help me! |
| 7 | **Get out (of here)!** | 나가! / 빠져나가! | 17/32 · 45 | Get out of here! |
| 8 | **Get away (from ...)** | ~에서 떨어져 | 14/32 · 28 | Get away from the lava! |
| 9 | **Hide!** | 숨어! | 13/32 · 24 | Hide behind the wall! |
| 10 | **Don't + 동사 (move/touch/fall)** | ~하지 마 | 12/32 · 16 | Don't touch it! |
| 11 | **Back up!** | 뒤로 물러서! | 10/32 · 16 | Back up! |
| 12 | **It's going to blow up!** | 터질 거야! | 8/32 · 13 | It's going to blow up! |
| 13 | **Go in(side) / close the door** | 안으로 들어가 | 7/32 · 18 | Go in the house! |
| 14 | **It's safe / a safe place** | 안전해 / 안전한 곳 | 6/32 · 13 | It's safe here. |
| 15 | **How do we get out?** | 어떻게 나가? | 4/32 · 6 | How do we get out? |

**(c) 기존 문장 매핑** (Day.번호)

- Day 3-2 · Let's look for a safe place. — 안전한 곳을 찾아보자.
- Day 4-1 · Get out of here! — 여기서 나가!
- Day 6-1 · Run away from the zombie! — 좀비한테서 도망쳐!
- Day 8-4 · We have to hurry. — 우린 서둘러야 해.
- Day 9-1 · Go in the house! — 집 안으로 들어가!
- Day 10-2 · Look out! Blocks are falling. — 조심해! 블록이 떨어져.
- Day 11-1 · Hurry up! It's getting dark. — 서둘러! 어두워지고 있어.
- Day 12-3 · Be careful with the lava. — 용암 조심해.
- Day 14-1 · Back up! The zombie is close. — 뒤로 물러서! 좀비가 가까이 있어.
- Day 15-3 · How do we get out? — 우리 어떻게 나가?

**(d) 비어 있어 새로 필요한 문장**

| 영어 | 한국어 | 근거 |
|---|---|---|
| Hide behind the wall! | 벽 뒤에 숨어! | hide 13/32 |
| Get away from it! | 그것에서 떨어져! | get away 14/32 |
| Don't touch it! | 그거 만지지 마! | don't + V 12/32 |
| It's going to blow up! | 터질 거야! | blow up 8/32 |

### C. 건설·제작 — Building and crafting
**(a) 상황**: 블록을 놓고, 만들고, 더 크게 고치고, 다 됐다고 말하는 말.  
*장면 근거*: 건설 어휘 771회, 15개 영상에서 밀집(가장 많은 영상) · Make a ~ 29/32, Place/Put 21/32

**(b) 자주 나오는 표현·패턴 후보** (빈도 = 영상 수/32 · 출현 횟수)

| # | 표현·패턴 | 뜻 | 빈도 | 예문(새로 쓴 문장) |
|---|---|---|---|---|
| 1 | **Make a ... / I'll make** | ~를 만들게 | 29/32 · 171 | I'll make a sword. |
| 2 | **I need more (blocks/wood)** | 더 필요해 | 29/32 · 142 | I need more wood. |
| 3 | **Use ...** | ~을 쓰다 | 28/32 · 165 | We can use this. |
| 4 | **house / wall / floor / roof / tower** | 집 / 벽 / 바닥 / 지붕 / 탑 | 23/32 · 196 | Put a wall here. |
| 5 | **Place / Put the block** | 블록을 놓아 | 21/32 · 109 | Put the block here. |
| 6 | **Build a ... / Let's build** | ~를 짓자 | 18/32 · 95 | Let's build a house. |
| 7 | **It's done / I finished** | 다 됐어 | 18/32 · 61 | It's done! |
| 8 | **Craft (a ...)** | (제작대에서) 만들다 | 13/32 · 76 | Let's craft a bed. |
| 9 | **Set up (a ...)** | ~를 차리다 / 설치하다 | 13/32 · 29 | I set up a camp. |
| 10 | **Fill (it) in / Break it** | 채우다 / 부수다 | 12/32 · 38 | Fill it in with stone. |
| 11 | **bigger / taller / higher** | 더 크게 / 높게 | 11/32 · 66 | Make it bigger! |
| 12 | **I'm going to build/make ...** | ~를 지을/만들 거야 | 10/32 · 31 | I'm going to build a tower. |
| 13 | **Open / Close the door** | 문을 열다/닫다 | 7/32 · 14 | Open the door. |
| 14 | **It looks (good/great)** | 보기 좋아 | 7/32 · 13 | It looks great! |

**(c) 기존 문장 매핑** (Day.번호)

- Day 1-4 · I'll make a sword. — 내가 칼을 만들게.
- Day 2-3 · I'm going to build a house. — 나는 집을 지을 거야.
- Day 6-2 · I set up a camp. — 내가 캠프를 차렸어.
- Day 11-2 · Can we build a boat? — 우리 배를 만들어도 돼?

**(d) 비어 있어 새로 필요한 문장**

| 영어 | 한국어 | 근거 |
|---|---|---|
| Put the block here. | 블록을 여기 놓아. | place/put 21/32 |
| Make it bigger! | 더 크게 만들어! | bigger 11/32 |
| We can use this. | 이걸 쓸 수 있어. | use 28/32 |
| It's done! | 다 됐어! | done/finished 18/32 |

### D. 채굴·탐험·찾기 — Mining, exploring and finding
**(a) 상황**: 동굴·광산에서 파고, 찾고, 안에 뭐가 있나 살펴보는 말.  
*장면 근거*: 채굴·탐험 어휘 611회, 11개 영상에서 밀집 · Check it out 27/32, I found 24/32

**(b) 자주 나오는 표현·패턴 후보** (빈도 = 영상 수/32 · 출현 횟수)

| # | 표현·패턴 | 뜻 | 빈도 | 예문(새로 쓴 문장) |
|---|---|---|---|---|
| 1 | **Check it out / Check out ...** | ~ 좀 봐 | 27/32 · 84 | Check this out! |
| 2 | **I found / Find a ...** | ~를 찾았어 / 찾다 | 24/32 · 111 | I found a diamond! |
| 3 | **diamond / gold / iron (ore)** | 다이아·금·철 | 21/32 · 208 | Look at all this gold! |
| 4 | **stone / wood / tree / lava** | 돌 / 나무 / 용암 | 19/32 · 97 | Be careful with the lava. |
| 5 | **Find out** | 알아내다 | 17/32 · 24 | Let's find out. |
| 6 | **Let's mine / mining** | 캐자 | 16/32 · 44 | I can mine stone. |
| 7 | **cave / tunnel** | 동굴 / 터널 | 14/32 · 65 | Let's go in the cave. |
| 8 | **Let's dig (down)** | (아래로) 파자 | 13/32 · 54 | Let's dig down. |
| 9 | **Look for ...** | ~를 찾다 | 13/32 · 35 | Let's look for diamonds. |
| 10 | **Let's see what's inside** | 안에 뭐 있나 보자 | 13/32 · 34 | Let's see what's inside. |
| 11 | **Let's explore / go to ...** | 탐험하자 / ~로 가자 | 12/32 · 26 | Let's go to the cave. |
| 12 | **Look at (all) ...** | ~을 봐 | 12/32 · 15 | Look at all this gold! |
| 13 | **Look around / inside** | 둘러봐 / 안을 봐 | 10/32 · 13 | Let's look around. |

**(c) 기존 문장 매핑** (Day.번호)

- Day 1-3 · Let's go to the cave. — 동굴로 가자.
- Day 2-4 · It looks like a big cave. — 큰 동굴처럼 보여.
- Day 3-1 · Look at all this gold! — 여기 금 좀 봐!
- Day 11-4 · I want to see the stars. — 별을 보고 싶어.
- Day 14-4 · I need to get more wood. — 나는 나무가 더 필요해.
- Day 15-2 · I found a diamond! — 나 다이아몬드를 찾았어!

**(d) 비어 있어 새로 필요한 문장**

| 영어 | 한국어 | 근거 |
|---|---|---|
| Let's dig down. | 아래로 파자. | dig 13/32 |
| Check it out! | 이것 좀 봐! | check it out 27/32 |
| Let's look around. | 둘러보자. | look around 10/32 |

### E. 아이템·상자·상점 — Items, chests and shops
**(a) 상황**: 얻고, 주고받고, 상자를 열고, 개수를 묻고, 사고파는 말.  
*장면 근거*: 아이템·상점 어휘 443회, 5개 영상에서 밀집(로블록스 상점·펫 영상 중심) · I need 29/32, Take this 23/32

**(b) 자주 나오는 표현·패턴 후보** (빈도 = 영상 수/32 · 출현 횟수)

| # | 표현·패턴 | 뜻 | 빈도 | 예문(새로 쓴 문장) |
|---|---|---|---|---|
| 1 | **I need ...** | ~가 필요해 | 29/32 · 136 | I need a sword. |
| 2 | **Give me ... / Take this** | ~ 줘 / 이거 받아 | 27/32 · 127 | Take this sword. |
| 3 | **I have / I don't have ...** | 나 ~ 있어 / 없어 | 24/32 · 65 | I don't have a sword. |
| 4 | **I got a ...!** | 나 ~ 얻었어! | 23/32 · 82 | I got a diamond! |
| 5 | **Pick up / Put on / Drop** | 줍다 / 입다 / 떨어뜨리다 | 20/32 · 44 | Pick up the apple. |
| 6 | **Here you go / Here's ...** | 자, 여기 있어 | 17/32 · 35 | Here you go. |
| 7 | **chest** | 상자 | 16/32 · 44 | Is that a chest? |
| 8 | **Open the chest** | 상자를 열어 | 15/32 · 33 | Open the chest. |
| 9 | **armor / sword / bow** | 갑옷 / 칼 / 활 | 12/32 · 80 | Put on the armor. |
| 10 | **How many / How much ...?** | 몇 개 / 얼마 | 12/32 · 23 | How many apples do you have? |
| 11 | **Upgrade / Equip** | 업그레이드 / 장착 | 8/32 · 25 | Let's upgrade the sword. |
| 12 | **shop / store / customer** | 가게 / 손님 | 6/32 · 48 | The shop is open. |
| 13 | **Buy / Sell** | 사다 / 팔다 | 6/32 · 42 | I'll buy one. |
| 14 | **coins / money / cash** | 동전 / 돈 | 5/32 · 57 | I have 10 coins. |

**(c) 기존 문장 매핑** (Day.번호)

- Day 2-2 · Let's find out what is in the chest. — 상자 안에 뭐가 있는지 알아보자.
- Day 6-4 · Is that a chest? — 저거 상자야?
- Day 7-4 · I got a diamond! — 나 다이아몬드 얻었어!
- Day 10-1 · Put down the sword. — 칼을 내려놓아.
- Day 11-3 · I don't have a sword. — 나는 칼이 없어.
- Day 15-1 · Pick up the apple. — 사과를 주워.
- Day 15-4 · How many apples do you have? — 사과가 몇 개 있어?
- Day 16-1 · Put on the armor. — 갑옷을 입어.

**(d) 비어 있어 새로 필요한 문장**

| 영어 | 한국어 | 근거 |
|---|---|---|
| Take this! | 이거 받아! | take this 23/32 |
| Here you go. | 자, 여기 있어. | here you go 17/32 |
| Open the chest! | 상자를 열어! | open 15/32 |

### F. 음식·먹기 — Food and eating
**(a) 상황**: 배고플 때, 요리할 때, 먹어도 되는지 말할 때 쓰는 말.  
*장면 근거*: 음식 어휘 341회지만 밀집 영상은 5개뿐 · Let's eat 17/32 (음식 전용 영상 몇 개에 몰림)

**(b) 자주 나오는 표현·패턴 후보** (빈도 = 영상 수/32 · 출현 횟수)

| # | 표현·패턴 | 뜻 | 빈도 | 예문(새로 쓴 문장) |
|---|---|---|---|---|
| 1 | **Let's eat / I'll eat** | 먹자 / 먹을게 | 17/32 · 109 | Let's eat! |
| 2 | **cake / cookie / pizza / burger / candy** | 케이크 / 과자 / 피자 / 햄버거 / 사탕 | 16/32 · 33 | I want a cookie. |
| 3 | **food** | 음식 | 15/32 · 54 | We need food. |
| 4 | **fish / steak / chicken** | 생선 / 스테이크 / 닭 | 9/32 · 69 | We can eat the fish. |
| 5 | **Eat the ... (apple, bread, fish)** | ~를 먹어 | 7/32 · 35 | Eat the apple. |
| 6 | **apple / bread** | 사과 / 빵 | 7/32 · 18 | I have an apple. |
| 7 | **drink** | 마시다 | 6/32 · 9 | Drink the water. |
| 8 | **It's delicious / yummy** | 맛있어 | 6/32 · 6 | It's so yummy! |
| 9 | **Cook / cooked** | 요리하다 | 5/32 · 9 | Let's cook the fish. |
| 10 | **I'm hungry** | 배고파 | 5/32 · 6 | I'm hungry. |
| 11 | **You can eat ...** | ~를 먹어도 돼 | 4/32 · 20 | You can eat the bread. |

**(c) 기존 문장 매핑** (Day.번호)

- Day 4-4 · You can eat the bread. — 빵을 먹어도 돼.
- Day 5-3 · We can eat the fish. — 우리 물고기를 먹을 수 있어.
- Day 14-2 · I have to feed the pig. — 나는 돼지에게 먹이를 줘야 해.

**(d) 비어 있어 새로 필요한 문장**

| 영어 | 한국어 | 근거 |
|---|---|---|
| Let's eat! | 먹자! | eat 17/32 |
| I'm hungry. | 배고파. | hungry 5/32 |
| Let's cook the fish. | 물고기를 요리하자. | cook 5/32 |
| It's so yummy! | 정말 맛있어! | yummy 6/32 |

### J. 미션·게임 규칙·승패 — Challenge rules, points and winning
**(a) 상황**: 로블록스·챌린지 영상의 규칙 설명, 점수, 시간, 이기고 지는 말.  
*장면 근거*: 미션·규칙 어휘 261회, 밀집 영상 2개(선생님 장난, 젠가) + 로블록스 영상들 · One more/Next 32/32, It's time to 20/32

**(b) 자주 나오는 표현·패턴 후보** (빈도 = 영상 수/32 · 출현 횟수)

| # | 표현·패턴 | 뜻 | 빈도 | 예문(새로 쓴 문장) |
|---|---|---|---|---|
| 1 | **One more time / Next one / Next level** | 한 번 더 / 다음 | 32/32 · 81 | One more time! |
| 2 | **It's time to ...** | ~할 시간이야 | 20/32 · 48 | It's time to go. |
| 3 | **Let's start / Let's play** | 시작하자 / 놀자 | 18/32 · 37 | Let's start! |
| 4 | **guard / security / cop / steal** | 경비 / 도둑질 놀이 | 17/32 · 233 | Don't let the guard see you. |
| 5 | **I lost / We lost / Lose** | 졌어 | 17/32 · 35 | We lost. |
| 6 | **You have to ... to win** | 이기려면 ~해야 해 | 11/32 · 20 | You have to be fast. |
| 7 | **Everything turns into ...** | 모든 게 ~로 변해 | 10/32 · 48 | Everything turns into lava. |
| 8 | **We won! / We're going to win!** | 우리가 이겼어 / 이길 거야 | 10/32 · 26 | We're going to win! |
| 9 | **If you ..., you ...** | 만약 ~하면 ~해 | 9/32 · 17 | If you touch it, you lose. |
| 10 | **level / stage / round** | 단계 | 7/32 · 43 | This is level two. |
| 11 | **I give up!** | 포기! | 5/32 · 14 | I give up! |
| 12 | **teacher / class / school** | 선생님 / 수업 | 4/32 · 37 | The teacher is coming. |
| 13 | **Time's up / time left / seconds** | 시간 / 초 | 4/32 · 5 | Ten seconds left! |

**(c) 기존 문장 매핑** (Day.번호)

- Day 5-2 · Everything turns into lava! — 모든 게 용암으로 변해요!
- Day 13-1 · I give up! — 나 포기!
- Day 13-3 · We're going to win! — 우리가 이길 거야!

**(d) 비어 있어 새로 필요한 문장**

| 영어 | 한국어 | 근거 |
|---|---|---|
| One more time! | 한 번 더! | one more/next 32/32 |
| I lost. | 내가 졌어. | lost 17/32 |
| It's time to go. | 갈 시간이야. | time to 20/32 |
| If you touch the lava, you lose. | 용암을 만지면 져. | if you ~ 9/32 |
| Let's start the game! | 게임을 시작하자! | let's start/play 18/32 |

## 3. 비고: 문장 수 균형과 약한 근거
- **B(위험 피하기·도망)** 는 기존 10 + 새 4 = 14개로 가장 커요. 앱에서는 카드 하나에 8개까지만 보이게 하고, 나머지는 "더 보기"나 "경고 / 도망" 두 장으로 나누는 게 좋아요. 경고 쪽: Watch out, Be careful, Look out, Don't touch it. 도망 쪽: Run away, Get out, Hurry up, Hide, Back up.
- **F(음식)** 은 음식 전용 영상(*EAT the WORLD*, 아쿠아리움, 레스토랑류)에 몰려 있어 전체 빈도는 낮아요. 아이에게 쉬운 단어라서 넣었지만 문장 수(3+4)가 가장 적은 편이에요.
- **J(미션·규칙)** 는 영상 수가 적은 대신 *One more/Next*(32/32), *It's time to*(20/32), *Let's start*(18/32) 같은 범용 표현이 많아요. "If you ~, you ~" 규칙 문장(9/32)이 새로 필요한 구조예요.
- 이번 집계에서 영상 3개 이하라 뺀 표현: *Look out*(2), *Can we build ~?*(2), *I want to see ~*(3), *Can I have ~?*(3), *Feed ~*(2), *pick up*(3), *put on*(2). 기존 교재에는 *Look out*, *Can we build a boat?*, *Pick up*, *Put on*, *I want to see the stars*, *I have to feed the pig* 가 들어 있는데, 근거가 약한 문장이라 해당 상황에서 "선택 문장"으로 두거나 뒤로 미루는 걸 권해요.

## 4. 기찬이 든 예시와 자막 근거 비교

| 기찬이 든 상황 | 자막 근거 | 결론 |
|---|---|---|
| 좀비·몬스터를 만났을 때 | zombie 12영상 107회, monster/mob 12영상 144회, creeper 9영상, *What's that* 25/32, *Here comes/is coming* 9/32 | **A + B 두 상황**으로 살림 |
| 건설할 때 | build 21영상 172회, place 23영상, make a 26영상, craft 13영상 | **C**로 살림(밀집 영상이 가장 많음) |
| 일상 대화 | *Thank you* 32/32, *Hang on* 32/32, *You're right* 26/32, *Sorry* 15/32, hello/hey 26영상(대부분 친구 이름 부르기) | 독립 상황이 아니라 **H(도움·협동·의논)** 로 흡수. 생활 인사(How are you? 5/32, good morning 7/32)는 근거가 약함 |
| 마을 주민과 대화 | villager 4/32 영상 24회, 거의 한 영상(*Built a House inside Friend's Legs*)에 몰림 | **독립 상황으로는 약함.** 필요하면 E(상점·거래)의 "주민과 거래" 미니 대화로 |
| 사냥할 때 | hunter 3/32 영상 40회 — 전부 "스피드러너 vs 헌터" 게임 모드 이름, 동물 사냥 대화는 거의 없음 | **상황 없음.** 대신 "쫓기고 도망치기"(B)로 반영 |

## 5. 제안 (공부 순서 · 앱 구성)

**처음 공부할 상황 순서**(쉬운 순 + 어디서나 쓰는 표현 먼저):
1. **도움·협동·의논** (H) — 가장 어디서나 나오는 말(Hang on·Let's·Thank you 32/32), 문장이 짧음
2. **감탄·칭찬·성취** (I) — 1~3단어 감탄, 말해 보기 쉽고 재미있음
3. **길 찾기·이동** (G) — This way·Over there·Come on, 동작과 함께 이해하기 쉬움
4. **몬스터·낯선 것 발견** (A) — 몬스터는 아이들이 좋아하는 소재, There's a ~ / What's that? 구조
5. **위험 피하기·도망·탈출** (B) — 긴급 상황 표현, 구동사(watch out·run away·get out) 집중
6. **건설·제작** (C) — 동사+명사 문장이 늘어남(build·make·put)
7. **채굴·탐험·찾기** (D) — look for·find out·check out 등 구동사 + 의문문
8. **아이템·상자·상점** (E) — I got / I need / How many 등 수량·소유 표현
9. **음식·먹기** (F) — 단어는 쉬우나 빈도가 낮음 — 부담 없는 쉬어가기
10. **미션·게임 규칙·승패** (J) — If you ~, you ~ 같은 규칙 문장, 가장 마지막

**앱 구성 제안**
1. 교재 안의 "Day 1~16"을 **"상황 카드 10장"** 으로 바꾸고(카드 = 상황 그림 + 한 줄 설명), 카드 하나에 **4~8문장 + 미니 퀴즈**(듣고 고르기·빈칸·상황 맞추기)를 넣어요. 지금 Day 데이터의 `focus`/`kind`는 그대로 쓰고 상황 필드(`situation`)만 새로 붙이면 돼요.
2. 기존 64문장은 그대로 쓰고 **새 문장 38개**(소리·그림 새로 필요)는 "필수"(빈도 15/32 이상: Oh no, What's this, Thank you, No way, One more time, Over there, This way, Take this 등)부터 만들고 나머지는 뒤로 미뤄요 → 카드당 6~8개가 돼요(B·H·I·G는 기존+필수만으로 이미 8개 안팎).
3. 카드를 끝낼 때 **"상황 맞추기"** 미니 퀴즈(영상 장면 설명 → 알맞은 한마디 고르기)와, 카드 사이 복습은 기존 간격 반복(복습) 방식에 상황 이름을 붙여 섞어 주면 좋아요.
4. 같은 표현이 두 상황에 걸칠 수 있으니(예: Hang on, Come on) 문장마다 **주 상황 1개 + 보조 상황(선택)** 을 두면 나중에 "도망칠 때 쓰는 말만 모아 보기" 같은 기능을 쉽게 만들 수 있어요.

## 6. 자료: 사용한 32개 영상

| 영상 ID | 제목(영상 원제목 일부) |
|---|---|
| -1vOCjTohAw | Mikey and JJ Played STEAL A BRAINROT In Roblox |
| -P03L9tDC2Q | JJ and Mikey Save FAMILY!! |
| 2-aPfodzXeE | JJ And Mikey EAT the WORLD!! |
| 2x0YfyrnZ_0 | JJ Pretended to Be a BABY CAT on an OP One Chunk! |
| 3bS-mjM_QCY | JJ Speedrunner VS 3 Hunters in Minecraft |
| 3nD819UnTrc | IF YOU CHOOSE THE WRONG MYSTERIOUS PIT, YOU DIE! |
| 4oNmKiDTFP4 | COPS and ROBBERS, But JJ has a SNEAKY |
| 9reQNmApNcg | NOOB vs PRO: ELECTRONIC STORE BUILD CHALLENGE |
| 9uyqCj-wOKE | Mikey vs. Security |
| AUQWJ_GLUAI | MIND FLAYER |
| Am0T36irKh0 | JJ and Mikey Built a House inside Friend's Legs in Minecraft |
| BCIEA_QMWmc | I BUILT A ZOO FOR EVERY HORROR MOB In Minecraft |
| BDsqIlRqVq8 | INFINITY GAUNTLET Speedrunner VS Hunter in Minecraft |
| CfmPOE67sD4 | JJ and Mikey OPENING FIRST AQUARIUM - Roblox |
| CghoGr7p3Zg | Minecraft, But JJ and Mikey Can Shapeshift |
| L8bfPugtsnE | Becoming the BIGGEST BALL - Roblox |
| NtKhKrJtabo | FUNNY GIANT JENGA MOMENTS - ROBLOX |
| UH1HSIN4L20 | Zombie Outbreak |
| XWmq_XG6aXM | Dinosaur Horror Mod |
| aSWwFHDEQA8 | Minecraft NOOB vs PRO: SAFEST GOLD SAFE BUILD CHALLENGE |
| babAtLLQznU | Zombie vs. Security System |
| dV2elK-qcjY | Minecraft, But Everything Turns Into the Nether! |
| ffjpQ_bxyx4 | I Cheated with BRAIN ROT in Minecraft Build Battle |
| hKdA7UtKtZM | Minecraft, But GRASS CAN KILL YOU! |
| hZONbRYdn5Y | TNT FACTORY BUILD CHALLENGE |
| kael-OrEoeM | MAKING TRILLIONS CLIMB and JUMP TOWER in Roblox!! |
| lHhE4D8uxw4 | Mikey And JJ STUCK on RAFT in Minecraft!! |
| lmIJmsgQ4h0 | Minecraft, but JJ and Mikey have OP DIRT Sword! |
| oX6Azwe5QLg | Minecraft, But Item Drops Are Multiplied Every Time!! |
| r495aWP7fIY | PRANKING TEACHER Until She QUITS!! |
| t5wy_OsuMvM | JJ and Mikey Survived 100 Days in an EXPANDING WORLD in Minecraft |
| yuM6o-8gz_4 | Mikey And JJ Survived 100 Days on ONE BLOCK of POKEMON |
