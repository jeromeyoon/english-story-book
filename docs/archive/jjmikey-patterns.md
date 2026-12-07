# JJ & Mikey 영상 영어 — 구동사 · 문장 패턴 근거 (교재 `jjmikey`)

조사일: 2026-12-07 · 자료: Maizen 채널(JJ & Mikey) 영상 **16개의 영어 자동 자막**(`docs/jjmikey-phrases.md`와 같은 영상, 자막만 사용·영상은 내려받지 않음, 약 2만 8천 단어). 이 자막은 모두 자동 자막이라 인식 오류가 조금 있을 수 있어요.

## 방법
- 자막을 소문자로 정리한 뒤 **글자가 똑같은 문장이 아니라 "패턴"(정규식)** 으로 묶어 셌어요. 예) *Something is coming*, *The monster is coming* → 패턴 **X is coming**.
- 빈도 표기 `영상 수/16 · 출현 횟수`. 영상 수를 먼저, 출현 횟수를 다음으로 순위를 매겼어요.
- 자막 원문은 길게 옮기지 않고 영상에서 나온 짧은 표현만 적었어요. 구독·좋아요 멘트, 효과음 표기(music 등), 무서운/부적절한 표현(죽이기·욕 등)은 뺐어요.
- 앱의 대표 문장·변형 예문은 아이가 이해하기 쉬운 깨끗한 문장으로 **새로 쓴 것**이고, "영상 속 표현" 열이 실제로 자막에서 나온 짧은 조각이에요. 변형 예문은 `courses/jjmikey/data.js`의 `alt`(소리 없음)에 들어 있어요.

## 결과로 알게 된 점
- 사용자가 예로 든 `pick up, get out, hang on, give up, go back, run away, watch out, hold on, turn on` 중 이 16개 영상에서는 **hang on(16/16), watch out(9), get out(5), run away(3), give up(1), pick up(1)** 만 나왔고, **go back, hold on, turn on, come back, get up, sit down, stand up, wake up, let go, jump off** 는 **0번**이었어요 → 빈도 근거가 없어 이번 교재에서는 뺐어요(필요하면 다음 Day로 추가 가능).
- `pick up`, `put on`, `give up`, `back up` 은 1영상에서만 나왔지만 게임에서 아주 쉽고 쓸모가 커서 남겼어요(표에 ※로 표시).
- 패턴 **X is coming** 은 3영상(4번)뿐이지만 요청에 따라 포함했어요. `Look at + 명사` 는 구동사 표에 `look at`으로 들어 있어요.
- 패턴 1위는 **Let's + 동사**(300번, 16/16), **I'll + 동사**(287번), **We can + 동사**(99번)예요.

## 1. 구동사 26개 (Day당 1~2개, 문장 안에서 함께 나옴)
| # | 구동사 | 뜻 | 빈도 | 영상 속 표현(짧게) | 앱 문장(Day) |
|---|---|---|---|---|---|
| 1 | **hang on** | 잠깐 기다려 | 16/16 · 42번 | hang on / hang on, I forgot | Hang on! Wait for me. (Day 1) |
| 2 | **watch out** | 조심해 | 9/16 · 17번 | watch out / watch out, take this | Watch out! A creeper is behind you. (Day 1) |
| 3 | **come on** | 어서 / 자 | 9/16 · 15번 | come on, let's go / come on, I got it | Come on, follow me! (Day 2) |
| 4 | **find out** | 알아내다 | 7/16 · 9번 | let's find out / to find out what | Let's find out what is in the chest. (Day 2) |
| 5 | **look at** | ~을 보다 | 6/16 · 7번 | look at all this gold / look at it | Look at all this gold! (Day 3) |
| 6 | **look for** | ~을 찾다 | 5/16 · 10번 | let's look for a safe place / look for diamonds | Let's look for a safe place. (Day 3) |
| 7 | **get out** | 나가다 | 5/16 · 9번 | get out of here / to get out of | Get out of here! (Day 4) |
| 8 | **keep going** | 계속 가다 | 5/16 · 6번 | let's keep going / just keep going | Keep going! We're almost there. (Day 4) |
| 9 | **catch up** | 따라잡다 | 4/16 · 11번 | catch up to him / to catch up to you | I'll catch up to you. (Day 5) |
| 10 | **turn into** | ~로 변하다 | 3/16 · 10번 | turn into the nether / can turn into a wolf | Everything turns into lava! (Day 5) |
| 11 | **run away** | 도망치다 | 3/16 · 6번 | let's run away / to run away from | Run away from the zombie! (Day 6) |
| 12 | **set up** | 세우다 · 준비하다 | 3/16 · 3번 | i set up an ice cream (shop) | I set up a camp. (Day 6) |
| 13 | **go ahead** | 먼저 해 / 어서 해 | 3/16 · 3번 | yeah, go ahead / i'll go ahead and | Go ahead, you can go first. (Day 7) |
| 14 | **come up (with)** | (생각을) 떠올리다 | 3/16 · 3번 | come up with a plan | We need to come up with a plan. (Day 7) |
| 15 | **check out** | 살펴보다 | 3/16 · 3번 | check out the orca / i'll check out | Check out this orca! (Day 8) |
| 16 | **get in** | 안으로 타다 · 들어가다 | 2/16 · 3번 | can't get in | Get in the boat! (Day 8) |
| 17 | **go in** | 안으로 들어가다 | 2/16 · 3번 | go in here | Go in the house! (Day 9) |
| 18 | **slow down** | 속도를 늦추다 | 2/16 · 2번 | slow down | Slow down! You're too fast. (Day 9) |
| 19 | **put down** | 내려놓다 | 2/16 · 2번 | put down as much as | Put down the sword. (Day 10) |
| 20 | **look out** | 조심해(위험!) | 2/16 · 2번 | look out, whoa | Look out! Blocks are falling. (Day 10) |
| 21 | **hurry up** | 서두르다 | 2/16 · 2번 | to hurry up and fix it | Hurry up! It's getting dark. (Day 11) |
| 22 | **come here** | 이리 와 | 2/16 · 2번 | come here, look | Come here! Look at this. (Day 12) |
| 23 | **give up** | 포기하다 | 1/16 · 3번 ※ | i give up | I give up! (Day 13) |
| 24 | **back up** | 뒤로 물러나다 | 1/16 · 2번 ※ | head back up | Back up! The zombie is close. (Day 14) |
| 25 | **pick up** | 집어 올리다 | 1/16 · 1번 ※ | can pick up pieces | Pick up the apple. (Day 15) |
| 26 | **put on** | 입다 · 착용하다 | 1/16 · 1번 ※ | to put on display | Put on the armor. (Day 16) |

## 2. 문장 패턴 38개 (패턴 단위로 다시 센 빈도, 많은 순서로 Day에 배치)
| # | 패턴 | 빈도 | 영상 속 표현(짧게) | 대표 문장 (뜻) | 변형 예문 | Day |
|---|---|---|---|---|---|---|
| 1 | **Let's + V** | 16/16 · 300번 | let's see / let's try / let's do / let's get / let's keep | Let's go to the cave. (동굴로 가자.) | Let's see what is inside. / Let's try it. | 1 |
| 2 | **I'll + V** | 16/16 · 287번 | i'll try / i'll make / i'll get / i'll use | I'll make a sword. (내가 칼을 만들게.) | I'll get it. / I'll try. | 1 |
| 3 | **You can + V** | 16/16 · 44번 | you can check / do / eat / have / craft | You can eat the bread. (빵을 먹어도 돼.) | You can have it. / You can craft a sword. | 4 |
| 4 | **What's + N** | 16/16 · 40번 | what's that / what's this / what's next / what's happening | What's that sound? (저 소리 뭐야?) | What's this? / What's next? | 3 |
| 5 | **I think + 절** | 15/16 · 40번 | i think i'll / i think we | I think it is a cow. (소인 것 같아.) | I think we are lost. / I think I'll try. | 6 |
| 6 | **There's a + N** | 15/16 · 36번 | there's a creeper / there's a chest / there's a way | There's a creeper! (크리퍼가 있어!) | There's a chest. / There's a way. | 3 |
| 7 | **This is + adj** | 14/16 · 71번 | this is amazing / great / awesome / incredible | This is amazing! (이거 정말 멋져!) | This is great. / This is awesome. | 4 |
| 8 | **I'm going to + V** | 14/16 · 68번 | i'm going to try / eat / catch / use | I'm going to build a house. (나는 집을 지을 거야.) | I'm going to try. / I'm going to eat. | 2 |
| 9 | **Don't + V** | 14/16 · 57번 | don't worry / don't have / don't want | Don't worry! (걱정 마!) | Don't move. / Don't worry about it. | 7 |
| 10 | **I got + N** | 14/16 · 56번 | i got a / i got it / i got some | I got a diamond! (나 다이아몬드 얻었어!) | I got it! / I got some. | 7 |
| 11 | **They're + adj** | 14/16 · 49번 | they're so / they're really / they're cute | They're so cute! (걔네 정말 귀여워!) | They're really fast. / They're not here. | 8 |
| 12 | **It looks like + 절** | 14/16 · 41번 | it looks like we / it looks like the | It looks like a big cave. (큰 동굴처럼 보여.) | It looks like we won. / It looks like it is dark. | 2 |
| 13 | **Is that/this/it ...?** | 14/16 · 38번 | is that you / is this the / is that item | Is that a chest? (저거 상자야?) | Is this the door? / Is it safe? | 6 |
| 14 | **We can + V** | 13/16 · 99번 | we can eat / get / use / make / craft | We can eat the fish. (우리 물고기를 먹을 수 있어.) | We can make a house. / We can use it. | 5 |
| 15 | **I can + V** | 13/16 · 67번 | i can get / eat / use / make / climb | I can climb the tree. (나는 나무에 올라갈 수 있어.) | I can get it. / I can use it. | 5 |
| 16 | **Are you ...?** | 13/16 · 26번 | are you okay / are you making / are you doing | Are you okay? (너 괜찮아?) | Are you making a bridge? / Are you doing it? | 9 |
| 17 | **What do/did ...?** | 13/16 · 20번 | what do we / what do you / what did you | What do we do now? (우리 이제 뭐 하지?) | What do you see? / What did you do? | 9 |
| 18 | **We have to + V** | 12/16 · 33번 | we have to do / be / we need to get / we got to hurry | We have to hurry. (우린 서둘러야 해.) | We have to be careful. / We need to get out. | 8 |
| 19 | **Do you + V?** | 12/16 · 28번 | do you see / think / have / know / want | Do you see the door? (문이 보여?) | Do you have a boat? / Do you want to play? | 10 |
| 20 | **I can't + V** | 12/16 · 28번 | i can't believe / i can't wait / i can't get | I can't wait! (너무 기다려져!) | I can't believe it! / I can't get out. | 10 |
| 21 | **I don't + V** | 12/16 · 21번 | i don't have / want / think / know | I don't have a sword. (나는 칼이 없어.) | I don't want to. / I don't know. | 11 |
| 22 | **You're + adj** | 11/16 · 28번 | you're right / you're so fast / you're not | You're right! (네 말이 맞아!) | You're so fast. / You're not here. | 14 |
| 23 | **Be + adj** | 10/16 · 19번 | be careful / be nice / be quick | Be careful with the lava. (용암 조심해.) | Be nice. / Be quick. | 12 |
| 24 | **That looks + adj** | 9/16 · 26번 | that looks great / nice / different | That looks great! (그거 멋있어 보여!) | That looks nice. / That looks different. | 12 |
| 25 | **I want to + V** | 9/16 · 22번 | i want to try / see / make / get / go | I want to see the stars. (별을 보고 싶어.) | I want to try. / I want to go. | 11 |
| 26 | **Can we/I ... ?** | 9/16 · 18번 | can we beat / can i eat / can we make | Can we build a boat? (우리 배를 만들어도 돼?) | Can I eat it? / Can we beat it? | 11 |
| 27 | **I did it / We did it** | 8/16 · 21번 | i did it / we did it | I did it! (내가 해냈어!) | We did it! | 13 |
| 28 | **Where is/are ...?** | 8/16 · 18번 | where are you / where is it / where are the | Where is the door? (문이 어디 있어?) | Where are you? / Where are the diamonds? | 13 |
| 29 | **We're going to + V** | 8/16 · 15번 | we're going to need / do / have / play | We're going to win! (우리가 이길 거야!) | We're going to play. / We're going to need it. | 13 |
| 30 | **I have to + V** | 8/16 · 13번 | i have to do / try / give / aim | I have to feed the pig. (나는 돼지에게 먹이를 줘야 해.) | I have to try. / I have to be fast. | 14 |
| 31 | **It's so + adj** | 7/16 · 12번 | it's so easy / cute / big / fast | It's so big! (정말 커!) | It's so cute. / It's so fast. | 12 |
| 32 | **How do/can ...?** | 7/16 · 9번 | how do you / how do we / how did you | How do we get out? (우리 어떻게 나가?) | How do you do it? / How did you do that? | 15 |
| 33 | **I need to + V** | 6/16 · 12번 | i need to make / get / do / start | I need to get more wood. (나는 나무가 더 필요해.) | I need to make a bed. / I need to start. | 14 |
| 34 | **I found + N** | 6/16 · 9번 | i found a / some / it | I found a diamond! (나 다이아몬드를 찾았어!) | I found some gold. / I found it! | 15 |
| 35 | **How many/much ...?** | 6/16 · 7번 | how many more / how much dirt | How many apples do you have? (사과가 몇 개 있어?) | How much dirt do we need? | 15 |
| 36 | **Here comes / Here's + N** | 5/16 · 11번 | here comes some / here it comes / here's another | Here comes a zombie! (좀비가 와요!) | Here it comes! / Here's another one! | 16 |
| 37 | **Let me + V** | 4/16 · 5번 | let me try / climb / have / eat | Let me try. (내가 해 볼게.) | Let me have it. / Let me climb. | 16 |
| 38 | **X is/are coming** | 3/16 · 4번 | zombies are coming / it's coming | The zombies are coming! (좀비들이 오고 있어!) | It's coming! / Something is coming. | 16 |

> 변형 예문 중 영상에서 실제로 나온 표현을 우선 썼고(위 "영상 속 표현" 참고), 나머지는 같은 패턴으로 새로 만든 쉬운 문장이에요.

## 3. Day 구성 (16일 × 4문장 = 64문장: 구동사 문장 26 + 패턴 문장 38)
Day 1~10은 구동사 2 + 패턴 2, Day 11~16은 구동사 1 + 패턴 3. 많이 쓰이는 것부터 앞 Day에 두었어요.
| Day | 제목 | 문장 |
|---|---|---|
| 1 | Wait and Go (기다려! 가자!) | **Hang on! Wait for me.** · **Watch out! A creeper is behind you.** · Let's go to the cave. · I'll make a sword. |
| 2 | Come On! (어서 와!) | **Come on, follow me!** · **Let's find out what is in the chest.** · I'm going to build a house. · It looks like a big cave. |
| 3 | Look! (저기 봐!) | **Look at all this gold!** · **Let's look for a safe place.** · What's that sound? · There's a creeper! |
| 4 | Keep Going (계속 가자) | **Get out of here!** · **Keep going! We're almost there.** · This is amazing! · You can eat the bread. |
| 5 | Catch Up! (따라잡아!) | **I'll catch up to you.** · **Everything turns into lava!** · We can eat the fish. · I can climb the tree. |
| 6 | Run Away! (도망쳐!) | **Run away from the zombie!** · **I set up a camp.** · I think it is a cow. · Is that a chest? |
| 7 | Go Ahead (먼저 해) | **Go ahead, you can go first.** · **We need to come up with a plan.** · Don't worry! · I got a diamond! |
| 8 | Check It Out (이것 좀 봐) | **Check out this orca!** · **Get in the boat!** · They're so cute! · We have to hurry. |
| 9 | What Do We Do? (우리 뭐 하지?) | **Go in the house!** · **Slow down! You're too fast.** · Are you okay? · What do we do now? |
| 10 | Look Out! (조심해!) | **Put down the sword.** · **Look out! Blocks are falling.** · Do you see the door? · I can't wait! |
| 11 | Hurry Up! (서둘러!) | **Hurry up! It's getting dark.** · Can we build a boat? · I don't have a sword. · I want to see the stars. |
| 12 | So Big! (정말 커!) | **Come here! Look at this.** · It's so big! · Be careful with the lava. · That looks great! |
| 13 | I Did It! (내가 해냈어!) | **I give up!** · Where is the door? · We're going to win! · I did it! |
| 14 | Back Up! (뒤로 물러서!) | **Back up! The zombie is close.** · I have to feed the pig. · You're right! · I need to get more wood. |
| 15 | Pick It Up (주워 보자) | **Pick up the apple.** · I found a diamond! · How do we get out? · How many apples do you have? |
| 16 | Here It Comes (온다!) | **Put on the armor.** · Here comes a zombie! · Let me try. · The zombies are coming! |

(굵은 글씨 = 구동사 문장, 보통 글씨 = 패턴 문장)
