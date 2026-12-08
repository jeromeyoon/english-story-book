// 교재(교과과정) 목록. 새 교재를 만들면 courses/<id>/ 폴더를 만들고 여기에 한 줄을 추가합니다.
const COURSES = [
  {
    id: "opposites-g1",
    grade: "초등 1학년",
    subject: "영어",
    title: "반대말 친구들",
    en: "Opposite Friends",
    desc: "반대말 30쌍을 엄마와 Mimi의 하루 동화 5권으로 읽고, 퀴즈와 말하기로 연습해요.",
    books: 5,
    pairs: 30,
    cover: "courses/opposites-g1/img/story/1-cover.jpg",
    color: "#ff8fa3",
  },
  {
    id: "readinggate",
    type: "daily",                       // daily = 날짜(Day)별 문장 외우기 교재
    grade: "초등 1학년",
    subject: "영어",
    title: "리딩게이트 오늘의 문장",
    en: "Daily Sentences",
    desc: "매일 2~3문장을 듣고, 따라 말하고, 빈칸 · 순서 맞추기로 외워요. 외운 문장은 잊을 때쯤 다시 복습해요.",
    days: 6,
    sentences: 24,
    cover: "courses/readinggate/img/mimi.png",
    color: "#ffb86b",
  },
  {
    id: "grammar-be-have",
    type: "grammar",                     // grammar = 문법 레슨 교재
    grade: "초등 1학년",
    subject: "영어 문법",
    title: "문법 친구들 (be · have)",
    en: "Grammar Friends",
    desc: "I · You · He · She · It · We · They 를 그림으로 익히고, am · is · are / have · has / can 이 주어 따라 바뀌는 것, 부정문(not · don't · can't), 의문문(Is · Are · Do · Does · Can)을 리딩게이트 문장으로 연습해요.",
    lessons: 11,
    cover: "courses/grammar-be-have/img/mimi.png",
    color: "#7bd88f",
  },
  {
    id: "jjmikey",
    type: "episodes",                    // episodes = 영상 에피소드별 교재 (에피소드 → 상황 카드 → 문장). 목록: courses/jjmikey/episodes.js
    grade: "초등 1학년",
    subject: "영어",
    title: "JJ and Mikey 영상 영어",
    en: "JJ and Mikey Episodes",
    unit: "상황 카드",
    desc: "게임 영상 한 편의 실제 자막 문장을 쉬운 문장(Lv1)부터 긴 묘사 문장(Lv4)까지 레벨별 상황 카드(몬스터를 만났을 때, 길을 찾을 때 …)로 모아 듣고, 따라 말하고, 빈칸 · 순서 맞추기로 익혀요. 문장 옆 시간으로 영상에서 찾아볼 수 있어요.",
    days: 15,                             // 에피소드 1개(BACKROOMS·CURSED TUNNEL)의 상황 카드 수(레벨 4단계)
    sentences: 122,
    episodes: 2,
    cover: "icon.svg",
    color: "#e0b341",
  },
];
