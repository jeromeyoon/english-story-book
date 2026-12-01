# 새 단어로 교재 만들기 (Claude ↔ Codex 협업 순서)

역할: **Claude** = 기획·대사·앱 코드·마무리 / **Codex** = 그림 (Orca의 `art-codex` worktree 터미널에서 눈에 보이게 작업)

0. **새 교재 폴더**: `courses/<id>/`를 만들고(`data.js`, `story.js`, `img/`), `courses/courses.js`에 교재 한 줄을 추가합니다. 그러면 공유 페이지(`index.html`)의 교재 선택에 자동으로 나타납니다. (기존 `courses/opposites-g1/`를 복사해 시작)
1. **Claude**: 새 단어를 `courses/<id>/data.js`(PAIRS/UNITS)에 넣고, 엄마–아이 대사를 `courses/<id>/story.js`에 씁니다. (대사는 앞 쪽에 이어지게, 같은 상황 안의 반대말)
2. **Claude**: `node tools/gen_manifest.js <id>` → `art/BRIEF-<id>.md`에 **아직 없는 그림만** 정리됩니다. 커밋합니다.
3. **Claude → Codex**: `art-codex` worktree를 `main`으로 최신화(`git merge main`)한 뒤, Codex 터미널에 "art/BRIEF-<id>.md를 읽고 작업하라"는 지시를 보냅니다. Orca 화면에서 진행 과정을 볼 수 있고, 중간에 직접 지시해도 됩니다.
4. **Codex**: `courses/<id>/img/`에 그림을 만들고 파일 목록을 보고, 커밋합니다.
5. **Claude**: `main`에서 `art-codex`를 merge → `python3 tools/optimize_images.py <id>`(용량 줄이기) → `node tools/gen_manifest.js <id>`로 누락 확인 → 앱 점검 → 링크 재게시.

주의: 캐릭터(Mimi, Mom) 그림은 그대로 재사용합니다. 새 교재에서도 스타일을 맞추려면 Codex에 항상 `courses/<기존id>/img/mimi.png`, `mom.png`를 참고하게 하세요.

6. **공유**: `git push`하면 GitHub Pages가 갱신됩니다. 공유 주소는 `https://<계정>.github.io/<저장소>/` 입니다.


## 날짜별 문장 외우기 교재 (예: 리딩게이트)
동화 교재와 다른 유형입니다. `courses/courses.js`에 `type: "daily"` 로 등록하면 `js/daily.js` 가 열립니다.

1. `courses/<id>/data.js` 에 `DAYS` 를 씁니다. 한 Day = 문장 2~3개, 문장마다 `en`(영어), `ko`(뜻), `emoji`(임시), `scene`(Codex에게 줄 장면 설명). 형식은 `courses/readinggate/data.js` 참고.
2. `courses/courses.js` 에 `days`(Day 수), `sentences`(문장 수)를 맞춰 적습니다.
3. `node tools/gen_manifest.js <id>` → `art/BRIEF-<id>.md` (없는 그림만). Codex에게 전달 → `courses/<id>/img/story/d<Day>-<번호>.png`.
4. 병합 후 `python3 tools/optimize_images.py <id>` → `node tools/gen_audio.js <id>`(문장 · 천천히 읽기 · 낱말 소리) → push.
5. 새 Day를 추가해도 같은 순서입니다. 소리와 그림은 없는 것만 새로 만듭니다.

앱 동작: Day마다 ①듣고 따라 말하기(3번, 🎙️녹음해서 비교 가능) → ②빈칸 → ③순서 맞추기 → ④한국어 보고 떠올리기(🎙️녹음 비교 가능) → ⑤단어 바꿔 말하기(`swap`이 있는 문장만). 끝내면 문장이 복습 목록에 들어가 1·3·7·14·30일 뒤 홈 화면에 "복습하기"로 나타납니다. 진행은 기기의 localStorage에 저장됩니다(기기마다 따로).

## 문법 교재 (`type: "grammar"`, 예: grammar-be-have)
- 데이터: `courses/<id>/data.js` 의 `GRAM` — `RAW` 에 문장 한 줄(동사, 주어, 사람 p, 대답 대명사 pr, 나머지 말, 한국어 긍정/부정/의문, 이모지)만 적으면 부정문·의문문(Is/Are/Do/Does)·짧은 대답·틀린 보기가 규칙으로 자동 생성돼요. 레슨은 `LESSONS` 에서 고르는 문장(ids)과 규칙 표(rows)를 적어요.
- 소리: `node tools/gen_audio.js grammar-be-have` (문장 + 짧은 대답 + 낱말). 화면: `js/grammar.js`.
- 그림: be·have 문장은 주어 카드 7장(`img/subj/<i|you|he|she|it|we|they>.jpg`)을 자동으로 써요(이름 주어는 대답 대명사로 연결). RAW 11번째 칸에 1 을 적은 문장(can)은 전용 그림 `img/story/<문장id>.jpg` 를 써요. 부정문에는 🚫, 의문문에는 ❓ 표시가 그림 위에 얹혀요. Codex 로 그릴 때는 worktree 를 나눠 병렬로 돌려요(주어 카드 / can 1~6 / can 7~12).

## 소리 점검 (부모용)
- `check.html?c=<교재id>` 를 열어 문장을 눌러 들어 보고, 이상한 문장은 ⚑ 로 표시 → "표시한 문장 복사"를 Claude 에게 붙여 넣으면 그 문장의 m4a 를 지우고 다시 만들어요(`node tools/gen_audio.js <id>`). 아이용 화면에서는 링크되지 않아요.

## 세션 길이 · 복습
- 리딩게이트 Day: "오늘의 한 판"(듣기 → 순서 맞추기 → 떠올리기, 약 5분) 후 "더 해 볼까요?"(빈칸 · 바꿔 말하기). 한국어 뜻은 "뜻 보기"를 눌러야 보여요.
- 틀린 문장은 다음 날 다시 나와요(리딩게이트=복습 상자 1로, 문법=「틀렸던 문장 다시 해 보기」 1·3·7·14·30일 간격).

## 함께 읽기 · Mimi와 이야기해요
- **함께 읽기**(리딩게이트 듣기 화면): 소리가 나는 동안 읽는 단어가 노랗게 켜지고, 단어를 누르면 그 단어 소리가 나요. "따라가기 끄기"로 혼자 읽기도 돼요. 단어별 시간은 `courses/<id>/timings.js`(자동 생성). 새 문장을 넣으면 `node tools/gen_audio.js readinggate` 가 소리와 시간표를 같이 만들어요. (Kokoro 가 단어 시간(start_ts/end_ts)을 줘요)
- **Mimi와 이야기해요**(문법 코스 홈 아래): `courses/grammar-be-have/data.js` 의 `DIALOGS` 에 질문(q) · 대답(yes/no) · Mimi 맞장구(rYes/rNo/rAny)를 적어요. 1단계 따라 말하기 → 2단계 골라서 말하기 → 3단계 내 말로. 마이크(`js/talk.js`)는 소리 크기로 "말했는지"만 확인하고 녹음 · 저장 · 전송 · 평가를 하지 않아요. 마이크를 못 쓰면 "말했어요" 버튼으로 대신해요.
