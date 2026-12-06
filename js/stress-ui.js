/* 강세(액센트) 표시: 화면에 나온 영어 단어 중 2음절 이상인 단어의 강세 음절을 굵게+색+밑줄로 보여줘요.
   - 데이터: js/stress.js (window.STRESS, tools/gen_stress.py 로 자동 생성). "FAR-mer" = 대문자 음절이 강세.
   - 화면 코드는 건드리지 않고 #app 의 글자를 감시해서 단어를 <span class="st"> 로 감싸요. (글자 내용은 그대로, 음절 점은 CSS 로만 그려요)
   - 켜고 끄기: 위쪽 "강세" 버튼 (기억됨) / 주소 ?stress=0 (끄기) ?stress=1 (켜기) / 콘솔 Stress.set(false) */
(() => {
  const D = window.STRESS || {}, KEY = "oq:stress";
  const root = document.documentElement, app = document.getElementById("app");
  const get = () => { try { const q = new URLSearchParams(location.search).get("stress"); if (q === "0" || q === "1") { localStorage.setItem(KEY, q); } return localStorage.getItem(KEY) !== "0"; } catch (e) { return true; } };
  const set = (on) => { try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) {} apply(on); };
  const apply = (on) => { root.classList.toggle("stress-on", on); const b = document.getElementById("stressBtn"); if (b) { b.setAttribute("aria-pressed", on); b.classList.toggle("off", !on); } };

  const WORD = /[A-Za-z]+(?:'[A-Za-z]+)?/g;
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // 단어 하나 -> 음절별 span (데이터에 없거나 한 음절이면 null)
  function wrap(w) {
    const e = D[w.toLowerCase()]; if (!e) return null;
    const syl = e.split("-"); let i = 0, out = "";
    for (const s of syl) { const part = w.slice(i, i + s.length); i += s.length; out += `<span class="sy${s !== s.toLowerCase() ? " s" : ""}">${esc(part)}</span>`; }
    return i === w.length ? `<span class="st">${out}</span>` : null;
  }
  const SKIP = "SCRIPT,STYLE,TEXTAREA,INPUT,.st,.ko,.kotext,[data-nostress]";
  function walk(node) {
    if (node.nodeType === 3) return fix(node);
    if (node.nodeType !== 1 || node.matches(SKIP)) return;
    [...node.childNodes].forEach(walk);
  }
  function fix(t) {
    const p = t.parentNode; if (!p || p.nodeType !== 1 || p.closest(SKIP)) return;
    const s = t.nodeValue; if (!/[A-Za-z]{2}/.test(s)) return;
    let changed = false, last = 0, html = "";
    for (const m of s.matchAll(WORD)) { const h = wrap(m[0]); if (!h) continue; changed = true; html += esc(s.slice(last, m.index)) + h; last = m.index + m[0].length; }
    if (!changed) return;
    const span = document.createElement("span"); span.className = "stw"; span.innerHTML = html + esc(s.slice(last));
    p.replaceChild(span, t);
  }
  if (app) {
    new MutationObserver((ms) => { for (const m of ms) { if (m.type === "characterData") fix(m.target); else m.addedNodes.forEach(walk); } })
      .observe(app, { childList: true, subtree: true, characterData: true });
    walk(app);
  }
  // 위쪽 켜기/끄기 버튼
  const sp = document.querySelector("header.top .sp");
  if (sp) { const b = document.createElement("button"); b.id = "stressBtn"; b.type = "button"; b.title = "강세 표시 켜기/끄기";
    b.innerHTML = '<span class="st"><span class="sy s">강</span></span>세';
    b.addEventListener("click", () => set(!root.classList.contains("stress-on"))); sp.replaceWith(b); }
  apply(get());
  window.Stress = { set, get, wrap };
})();
