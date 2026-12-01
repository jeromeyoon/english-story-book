/* 함께 읽기: 소리가 나는 동안 지금 읽는 단어를 강조해요. 단어별 시간표는 courses/<id>/timings.js (window.TIMINGS) */
(() => {
  const S = window.Sound; let iv = null, boxEl = null;
  const clear = () => { if (iv) clearInterval(iv); iv = null; if (boxEl) boxEl.querySelectorAll(".w").forEach((w) => w.classList.remove("on", "past")); boxEl = null; };
  // box: <span class="w">단어</span> 들이 들어 있는 요소 / who: "" | "slow" / hl: 단어 강조 켜기
  function say(box, text, who = "", hl = true, done) {
    clear();
    const key = (who === "slow" ? "slow_" : "") + S.slug(text), T = (window.TIMINGS || {})[key], sp = [...box.querySelectorAll(".w")];
    S.speak([[text, who]], done);
    if (!hl || !T || T.length !== sp.length) return;
    boxEl = box; const t0 = performance.now(); let playing = false, last = -1;
    iv = setInterval(() => {
      const p = S.player, ok = p.src && p.src.indexOf(key + ".m4a") >= 0;
      if (ok && !p.paused && !p.ended) playing = true;
      if (!ok || ((p.paused || p.ended) && playing) || (!playing && performance.now() - t0 > 2500)) return clear();
      if (!playing) return;
      const t = p.currentTime; let k = -1; for (let i = 0; i < T.length; i++) if (t >= T[i][0] - 0.03) k = i;
      if (k === last) return; last = k;
      sp.forEach((w, i) => { w.classList.toggle("on", i === k); w.classList.toggle("past", i < k); });
    }, 40);
  }
  window.Karaoke = { say, stop: clear };
})();
