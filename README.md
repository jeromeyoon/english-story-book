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
