// JJ and Mikey 교재의 에피소드(영상 1편) 목록. 에피소드를 추가하려면:
//   1) courses/jjmikey/episodes/<id>/data.js 를 만들고 (backrooms/data.js 를 본보기로: 상황 카드 = DAYS 한 칸, 문장에 time 달기)
//   2) 아래 목록에 한 줄을 추가한 뒤  3) node tools/gen_audio.js jjmikey/episodes/<id> 로 음성을 만들어요. (README 참고)
window.EPISODES = [
  { id: "backrooms", title: "BACKROOMS", ko: "백룸 탈출 모험", emoji: "🏚️", color: "#e0b341", levels: 4, sit: 15, scenes: 16, sentences: 64,
    yt: "https://youtu.be/Zi7_j7uCtHE", length: "약 59분", desc: "무서운 몬스터를 피해 문을 열고 길을 찾는 탈출 게임 영상이에요." },
  { id: "tunnel", title: "CURSED TUNNEL", ko: "저주받은 터널의 밤", emoji: "🚂", color: "#7e57c2", levels: 4, sit: 15, scenes: 16, sentences: 58,
    yt: "https://youtu.be/fLhJyLTUj6Y", length: "약 18분", desc: "버려진 터널의 기차 괴물을 막으려고 함정을 만들고 기차로 도망치는 마인크래프트 영상이에요." },
];
