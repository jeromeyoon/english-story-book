# 영어 그림책

학교에서 배운 단어를 엄마와 아이의 동화로 읽고 퀴즈로 익히는 웹앱. 빌드 없는 정적 HTML/CSS/JS (iPad 우선).

- `index.html` 공유 페이지: 교재(교과과정) 선택
- `play.html?c=<교재id>` 학습 화면 / `js/app.js` 화면 로직 / `css/`
- `courses/<id>/` 교재별 데이터(`data.js`, `story.js`)와 그림(`img/`) — 교재 목록은 `courses/courses.js`
- `tools/` 그림 지시서 생성·그림 용량 줄이기 / `docs/WORKFLOW.md` 새 교재 만드는 순서 / `art/` 그림 스타일 가이드와 원본

실행: `python3 -m http.server` 후 http://localhost:8000

## 강세(액센트) 표시
- 2음절 이상 단어의 강세 음절을 **굵게+빨강+밑줄**로, 음절 사이에 작은 점(·)으로 보여줍니다. (예: Kev·in, a·**round**)
- 켜고 끄기: 위쪽 "강세" 버튼(기억됨) · 주소 `?stress=0`/`?stress=1` · 콘솔 `Stress.set(false)`
- 데이터는 `js/stress.js`(자동 생성). 새 단어를 추가한 뒤 `pip install cmudict` → `python3 tools/gen_stress.py` 로 다시 만들고 출력되는 "불확실" 목록을 확인하세요. 고칠 단어는 `tools/stress_overrides.json` (`"word": "FAR-mer"`, 빈 문자열이면 표시 안 함).

## JJ and Mikey 에피소드 교재 (jjmikey)
- 구조: 교재 `jjmikey` → 에피소드(영상 1편) → **레벨 4단계**(Lv1 3~6단어 / Lv2 7~9 / Lv3 10~14 / Lv4 15+) → 상황 카드(1~2씬) → 씬(그림 1장 + 이어지는 약 4문장). 문장은 **자막에서 찾은 실제 문장**(후보 목록·제외 기준: `docs/jjmikey-leveled-sentences.md`)이고, 새로 지어내지 않아요. 문장마다 영상 시간(`time`)은 데이터에는 남기되 화면에는 표시하지 않아요. 카드 별 기록 키는 `L<레벨>-<번호>`(개편 전 `c1~c7` 기록은 지우지 않고 그대로 둠), 문장 기록은 문장 id 그대로(같은 뜻으로 바뀐 문장은 `ID_ALIAS` 로 이어받음). 긴 문장(9단어 초과)은 글자를 줄여 줄바꿈하고, 순서 맞추기는 8단어 초과부터 덩어리 단위로 해요. 씬에 `img` 가 있으면 다른 씬의 그림 파일을 다시 써요.
- 에피소드 추가(예: BACKROOMS, CURSED TUNNEL): ① `courses/jjmikey/episodes/<id>/data.js` 만들기(`backrooms/data.js` 를 본보기로: DAYS → scenes → 문장 `[id, en, ko, emoji, time, focus]`) ② `courses/jjmikey/episodes.js` 목록에 한 줄 + `courses/courses.js` 의 jjmikey 문장 수 갱신 ③ `node tools/gen_audio.js jjmikey/episodes/<id>` ④ `node tools/gen_manifest.js jjmikey/episodes/<id>` (그림 지시서 art/BRIEF-jjmikey.md) ⑤ `python3 tools/gen_stress.py` ⑥ `sw.js` 캐시 버전 올리기. 그림(`img/story/<씬 id>.jpg`)이 준비되면 data.js 의 `READY` 에 씬 id 를 추가하세요.
- 학습 기록 키는 에피소드마다 `oq:jjmikey-<id>` (예전 `oq:jjmikey` 는 읽지 않고 그대로 둡니다). 옛 교재는 git 기록(커밋 63f0c5e 이전)에 남아 있어요.

## BACKROOMS 4주 코스 (v3.1: 문장 주고받기 + 사다리)
- 에피소드 고르기 화면 맨 위 카드 → `play.html?c=jjmikey&e=backrooms&m=week`. 설계는 `docs/jjmikey-v3-plan.md`(v3.1), 코드는 `js/week.js` + `css/week.css`, 데이터는 `courses/jjmikey/episodes/backrooms/v31.js`(상황 6 · 대화 18세트(4줄) · 사다리 12 · Lv4 원문 24줄 · 점검 문항 풀 80줄(7일마다 새 20줄) · 28일 일정), 기록 키는 `oq:jjmikey-backrooms-v31`(예전 7일 코스 키와 달라요).
- 소리: `node tools/gen_audio_v31.js` → `backrooms/v31-audio/`(대화 줄은 JJ·Mikey 목소리 `jj_`/`mikey_`, 줄의 단어별 시간표 포함) + `v31-audio.js`. 기존 `backrooms/audio/`는 그대로 써요.
- 장면 6 그림 자리: `backrooms/img/story/sc15.jpg`(Codex가 추가, 없으면 안내 판이 보여요). 말하기 판정은 소리 감지만 해요(음성 인식 없음). 성공 기록은 모방 완료 / 글자·정답 도움 / 독립 회상 / 미확인 넷으로 나누고, 복습은 학습일 기준 전날 2줄 + 3일 전 1줄 + 7일 전 1줄(최대 4줄)이에요. 줄 이해율 숫자는 `python3 tools/line_rate.py --vtt <자막.vtt>`로 다시 계산해요(‘단어 지식 상한 추정’, 80%/90% 기준).

## BACKROOMS 빠른 이해 (문장 은행 + 3지선다 + 간격 반복)
- 홈의 BACKROOMS 카드 → `play.html?c=jjmikey&e=backrooms&m=fast`(기록 키 `oq:jjmikey-backrooms-fast`, 28일 코스 기록은 그대로). 설명·알고리즘·한계: `docs/jjmikey-10x-app.md`, 코드 `js/fast.js` + `css/fast.css`.
- 은행 만들기: `python3 tools/build_bank.py --vtt <Zi7_j7uCtHE.en-orig.vtt>` (뜻은 `tools/bank_data/ko-*.txt`, 직접 번역·검수 전) → `node tools/gen_audio_bank.js`(TTS, 없는 것만) → `sw.js` 캐시 버전 올리기. 원음은 영상 파일 없이 YouTube 공식 임베드로만 재생해요.
- 시뮬레이션: `node tools/sim_fast.js 21`(헤드리스 Chrome, 날짜를 옮기며 오류·404·간격 검사). 그림 부품은 `courses/jjmikey/img/parts/manifest.json` 이 있으면 자동으로 써요(없으면 이모지).
