/* 마이크로 "아이가 말했는지"만 확인해요 (소리 크기만 측정: 녹음 · 저장 · 전송 없음, 말의 내용은 평가하지 않아요) */
(() => {
  const OK = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext));
  // opts: { onLevel(0~1), onHeard(), onNone(), onFail(), timeout(ms) } → { cancel() }
  function listen(opts) {
    let done = false, stream = null, ctx = null, iv = null;
    const cleanup = () => { done = true; if (iv) clearInterval(iv); if (stream) stream.getTracks().forEach((t) => t.stop()); try { ctx && ctx.close(); } catch (e) {} };
    const handle = { cancel() { if (!done) cleanup(); } };
    const Ctx = window.AudioContext || window.webkitAudioContext;
    try { ctx = new Ctx(); if (ctx.resume) ctx.resume(); } catch (e) { ctx = null; }   // 터치한 바로 그 순간에 만들어야 iPad 에서 동작해요
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then((s) => {
      if (done) { s.getTracks().forEach((t) => t.stop()); return; }
      stream = s; const an = ctx.createAnalyser(); an.fftSize = 1024; ctx.createMediaStreamSource(s).connect(an);
      const buf = new Float32Array(an.fftSize), t0 = performance.now(); let base = 0, nb = 0, voiced = 0, quiet = 0;
      const finish = (ok) => { if (done) return; cleanup(); ok ? opts.onHeard() : opts.onNone(); };
      iv = setInterval(() => {
        an.getFloatTimeDomainData(buf); let sum = 0; for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const rms = Math.sqrt(sum / buf.length), t = performance.now() - t0;
        if (t < 400) { base += rms; nb++; return; }                       // 처음 0.4초: 주변 소리 크기를 재요
        const th = Math.max(0.03, (base / Math.max(nb, 1)) * 2.5 + 0.015);
        if (opts.onLevel) opts.onLevel(Math.min(1, rms / (th * 3)));
        if (rms > th) { voiced += 50; quiet = 0; } else if (voiced) quiet += 50;
        if ((voiced >= 300 && quiet >= 700) || voiced >= 3000) finish(true);   // 말하고 잠깐 멈추면 끝
        else if (t > (opts.timeout || 9000)) finish(voiced >= 200);
      }, 50);
    }).catch((e) => { cleanup(); if (opts.onFail) opts.onFail(e); });
    return handle;
  }
  window.Talk = { OK, listen };
})();
