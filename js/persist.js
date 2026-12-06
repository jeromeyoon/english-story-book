/* 학습 기록 저장 보조: 저장 시각 표시 · 저장소 영구 보관 요청 · 내보내기/가져오기 (기록 키는 'oq:<교재id>' 그대로) */
(function () {
  var PFX = "oq:", META = "oqmeta:saved", W = window;
  function ls() { try { return W.localStorage; } catch (e) { return null; } }
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function fmt(iso) {
    var d = new Date(iso); if (isNaN(d)) return "";
    var t = two(d.getHours()) + ":" + two(d.getMinutes()), n = new Date();
    return d.toDateString() === n.toDateString() ? t : (d.getMonth() + 1) + "/" + d.getDate() + " " + t;
  }
  var failed = false;
  function badge() {
    var el = document.getElementById("oq-saved"); if (!el) return;
    var s = ls(), at = null; try { at = s && s.getItem(META); } catch (e) {}
    el.textContent = failed ? "⚠️ 저장이 안 돼요" : at ? "💾 저장됨 " + fmt(at) : "💾 아직 저장 전";
    el.classList.toggle("bad", failed);
  }
  // 한 교재의 기록 저장 (성공하면 마지막 저장 시각도 남김)
  function save(key, obj) {
    var s = ls();
    try { s.setItem(key, JSON.stringify(obj)); failed = false; try { s.setItem(META, new Date().toISOString()); } catch (e) {} }
    catch (e) { failed = true; }
    badge(); return !failed;
  }
  function persist() {
    try { if (navigator.storage && navigator.storage.persist) return navigator.storage.persist().catch(function () { return false; }); } catch (e) {}
    return Promise.resolve(false);
  }
  function keys() { var s = ls(), r = [], i, k; if (!s) return r; for (i = 0; i < s.length; i++) { k = s.key(i); if (k && k.indexOf(PFX) === 0) r.push(k); } return r.sort(); }

  // ----- 내보내기 -----
  function snapshot() {
    var s = ls(), data = {};
    keys().forEach(function (k) { try { data[k] = JSON.parse(s.getItem(k)); } catch (e) { data[k] = s.getItem(k); } });
    return { app: "english-quizz", version: 1, exported: new Date().toISOString(), data: data };
  }
  function fileName() { var d = new Date(); return "english-quizz-" + d.getFullYear() + two(d.getMonth() + 1) + two(d.getDate()) + "-" + two(d.getHours()) + two(d.getMinutes()) + ".json"; }
  function exportFile() {
    var text = JSON.stringify(snapshot(), null, 1), name = fileName(), blob = new Blob([text], { type: "application/json" });
    try {
      var f = new File([blob], name, { type: "application/json" });
      if (navigator.canShare && navigator.canShare({ files: [f] })) return navigator.share({ files: [f], title: name }).catch(function (e) { if (e && e.name !== "AbortError") download(blob, name); });
    } catch (e) {}
    download(blob, name); return Promise.resolve();
  }
  function download(blob, name) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  // ----- 합치기: 숫자는 큰 값, 배열은 합집합, 날짜 문자열은 늦은 값, 객체는 재귀 -----
  function isObj(v) { return v && typeof v === "object" && !Array.isArray(v); }
  function merge(a, b) {
    if (a === undefined) return b; if (b === undefined) return a;
    if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
    if (Array.isArray(a) && Array.isArray(b)) {
      var seen = {}, out = [];
      a.concat(b).forEach(function (v) { var k = JSON.stringify(v); if (!seen[k]) { seen[k] = 1; out.push(v); } });
      return out.every(function (v) { return typeof v === "string"; }) ? out.sort() : out;
    }
    if (isObj(a) && isObj(b)) { var o = {}; Object.keys(a).concat(Object.keys(b)).forEach(function (k) { if (!(k in o)) o[k] = merge(a[k], b[k]); }); return o; }
    if (typeof a === "string" && typeof b === "string") return a > b ? a : b;
    return b;
  }
  // 파일 내용(문자열) → 적용. ask(msg) 가 true 면 진행. mode: 'merge' | 'replace' | undefined(물어봄)
  function importText(text, ask, mode) {
    var j; try { j = JSON.parse(text); } catch (e) { return { ok: false, msg: "기록 파일이 아니에요." }; }
    var d = j && j.app === "english-quizz" && isObj(j.data) ? j.data : null;
    if (!d) return { ok: false, msg: "이 앱의 기록 파일이 아니에요." };
    var ks = Object.keys(d).filter(function (k) { return k.indexOf(PFX) === 0; });
    if (!ks.length) return { ok: false, msg: "파일에 기록이 없어요." };
    var s = ls(), exist = ks.filter(function (k) { return s.getItem(k) !== null; });
    if (!mode) {
      if (!exist.length) mode = "merge";
      else if (ask("기록 " + ks.length + "개 교재를 가져와요.\n이 기기에 이미 있는 기록 " + exist.length + "개와 합칠까요?\n(확인 = 합치기: 별은 높은 쪽, 푼 문장은 모두 남겨요)")) mode = "merge";
      else if (ask("그러면 이 기기의 기록을 파일 내용으로 완전히 바꿀까요?\n(확인 = 덮어쓰기 · 취소 = 아무것도 하지 않음)")) mode = "replace";
      else return { ok: false, cancelled: true, msg: "가져오기를 취소했어요." };
    }
    ks.forEach(function (k) {
      var cur = null; try { cur = JSON.parse(s.getItem(k)); } catch (e) {}
      s.setItem(k, JSON.stringify(mode === "merge" && cur !== null ? merge(cur, d[k]) : d[k]));
    });
    try { s.setItem(META, new Date().toISOString()); } catch (e) {} badge();
    return { ok: true, mode: mode, count: ks.length, msg: "기록 " + ks.length + "개 교재를 " + (mode === "merge" ? "합쳤어요" : "복원했어요") + "." };
  }
  function importFile(file, done) {
    var r = new FileReader();
    r.onload = function () { var res = importText(String(r.result), function (m) { return W.confirm(m); }); done && done(res); };
    r.onerror = function () { done && done({ ok: false, msg: "파일을 읽지 못했어요." }); };
    r.readAsText(file);
  }

  // 교재 화면(play.html)에는 작은 '저장됨' 표시를 달아 줘요
  function mount() {
    if (!document.getElementById("oq-saved") && document.getElementById("app")) {
      var el = document.createElement("div"); el.id = "oq-saved"; el.setAttribute("aria-live", "polite");
      el.style.cssText = "position:fixed;right:10px;bottom:calc(6px + env(safe-area-inset-bottom));font:12px/1.2 system-ui,sans-serif;opacity:.55;pointer-events:none;z-index:5;background:rgba(255,255,255,.7);padding:3px 8px;border-radius:999px";
      document.body.appendChild(el);
    }
    badge();
  }
  W.OQ = { save: save, persist: persist, keys: keys, snapshot: snapshot, exportFile: exportFile, importText: importText, importFile: importFile, merge: merge, badge: badge };
  persist();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
