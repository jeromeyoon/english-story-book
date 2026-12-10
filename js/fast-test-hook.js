/* 빠른 이해 시뮬레이션용(주소에 &test=1 을 붙일 때만 불러와요): 실제 소리 재생 없이 즉시 넘기고, 문제 시간을 가짜로 채워요. 아이 화면에는 쓰이지 않아요. */
window.__FAST_TEST = { played: [], offline: false, yt: null, dur() { return 4000 + Math.random() * 4000; }, ms() { return 900 + Math.random() * 1500; } };
