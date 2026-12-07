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
    type: "daily",
    grade: "초등 1학년",
    subject: "영어",
    title: "게임 영상 영어",
    en: "Game Video English",
    unit: "상황 카드",                    // 날짜(Day) 대신 상황 카드 11장으로 나눈 교재
    desc: "게임 영상에서 자주 나오는 구동사와 문장 패턴을 상황 카드 11장(도움 · 감탄 · 길 찾기 · 몬스터 · 위험 · 건설 · 채굴 · 아이템 · 음식 · 미션)으로 듣고, 따라 말하고, 빈칸 · 순서 맞추기로 익혀요.",
    days: 11,
    sentences: 102,
    cover: "courses/jjmikey/img/story/d1-1.jpg",
    color: "#7bd88f",
  },
];
