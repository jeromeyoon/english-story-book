/* 에피소드 교재: 에피소드(영상 1편) 고르기 화면. 에피소드를 고르면 play.html?c=<교재>&e=<에피소드> 로 상황 카드 학습이 열려요. */
(() => {
  const app = document.getElementById("app"), back = document.getElementById("back"), title = document.getElementById("title");
  const C = window.COURSE, list = window.EPISODES || [];
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const stars = (id) => { try { const d = JSON.parse(localStorage.getItem("oq:" + C.id + "-" + id) || "{}"); let n = 0; for (const k in d.days || {}) if (k.charAt(0) === "L") n += d.days[k].stars || 0; return n; } catch (e) { return 0; } };
  const weekProg = () => { try { const d = JSON.parse(localStorage.getItem("oq:" + C.id + "-backrooms-week") || "{}"); const n = Object.keys(d.days || {}).filter((k) => d.days[k].done).length; return n ? "✅ " + n + "/7일 했어요" : "새로 시작해요"; } catch (e) { return ""; } };
  title.textContent = C.title; back.style.visibility = "visible"; back.onclick = () => { location.href = "index.html"; };
  app.innerHTML = `<section class="hero"><div class="hello"><h2>영상을 골라요</h2><p>영상 한 편의 실제 자막 문장을 쉬운 문장부터 긴 문장까지 레벨별로 배워요 🎬</p></div></section>
    <a class="card unit" href="play.html?c=${encodeURIComponent(C.id)}&e=backrooms&m=week" style="--c:#2bb5b0;text-decoration:none;color:inherit;margin-bottom:18px">
      <span class="big-emoji">📅🎭</span><b>BACKROOMS 7일 코스</b><span>JJ와 Mikey가 되어 말하는 역할극</span>
      <small>7일 · 하루 약 17분 · 역할 바꾸기 · 문장 늘리기 · 복습 · 이야기 말하기</small><span class="stars">${weekProg()}</span></a>
    <div class="grid units">${list.map((e) => `
      <a class="card unit" href="play.html?c=${encodeURIComponent(C.id)}&e=${encodeURIComponent(e.id)}" style="--c:${e.color};text-decoration:none;color:inherit">
        <span class="big-emoji">${e.emoji}</span><b>${esc(e.title)}</b><span>${esc(e.ko)}</span>
        <small>레벨 ${e.levels || 4}단계 · 상황 카드 ${e.sit}장 · 문장 ${e.sentences}개 · 영상 ${esc(e.length)}</small>
        <small>${esc(e.desc)}</small>
        <span class="stars">⭐ ${stars(e.id)}/${e.sit * 3}</span>
      </a>`).join("")}</div>`;
})();
