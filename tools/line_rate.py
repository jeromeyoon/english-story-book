#!/usr/bin/env python3
"""줄 이해율(단어 지식 상한 추정) 재계산 — 검증 B의 방법.
사용: python3 tools/line_rate.py --vtt <Zi7_j7uCtHE.en-orig.vtt> [--json out.json] [--md out.md]
규칙(고정):
  1. VTT 의 시간·빈 줄·WEBVTT 헤더·태그·HTML 엔티티·'>>' 를 지우고, 바로 앞 텍스트 줄과 같은 줄만 한 번 제거(자동 자막의 롤링 표시).
  2. 소문자 단어 = [a-z]+(?:'[a-z]+)? (축약형은 풀지 않고, 복수형·시제도 합치지 않아요).
  3. 감탄사만 있는 줄은 분모에서 뺍니다: oh huh wow whoa yeah okay um uh hm hmm mhm hey ah ooh woo ha hahaha
  4. 일별 어휘 = 그날까지 앱에서 실제로 말하는 문장의 단어: Lv1~3 대화 4줄 · Lv4 원문 4줄 · 사다리는 ladRange 의 칸만.
  5. 줄 이해율 = (줄 단어 중 누적 어휘에 있는 비율 ≥ 0.8 (또는 0.9)) 인 줄 / 전체 줄. 토큰 커버리지는 전체 토큰 가중 비율.
  '노출된 모든 단어를 완벽히 안다'는 가정의 상한이에요. 문장 틀 인지·소리 인식·실제 숙달은 반영하지 않아요.
"""
import argparse, html, json, re, sys, os
EXC = set("oh huh wow whoa yeah okay um uh hm hmm mhm hey ah ooh woo ha hahaha".split())
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V31 = os.path.join(ROOT, "courses/jjmikey/episodes/backrooms/v31.js")
TOK = re.compile(r"[a-z]+(?:'[a-z]+)?")
def toks(s): return TOK.findall(s.lower().replace("’", "'"))
def load_lines(vtt):
    out, prev = [], None
    for raw in open(vtt, encoding="utf-8"):
        t = raw.strip()
        if not t or t.startswith("WEBVTT") or "-->" in t or t.startswith(("Kind:", "Language:", "NOTE")) or re.fullmatch(r"\d+", t): continue
        t = html.unescape(re.sub(r"<[^>]+>", "", t)).replace(">>", " ").strip()
        if not t or t == prev: continue
        out.append(t); prev = t
    return out
def load_b31():
    s = open(V31, encoding="utf-8").read()
    return json.loads(s[s.index("G.BK31 = ") + 9: s.rindex(";\n})(window)")])
def day_words(B):
    cum, out, known = set(), {}, set()
    for d in B["days"]:
        n = d["n"]
        if not d["check"]:
            s, lv = d["s"], d["lv"]; texts = []
            if lv <= 3: texts += [l["en"] for l in B["dialogs"][f"{s}-{lv}"]["lines"]]
            else: texts += [l["en"] for l in B["lv4"][s]]
            lo, hi = B["ladRange"][str(lv)]
            for L in B["ladders"]:
                if L["s"] == s: texts += [c["en"] for c in L["cells"][lo - 1:hi]]
            for t in texts: known |= set(toks(t))
        out[n] = set(known)
    return out
def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--vtt", required=True); ap.add_argument("--json"); ap.add_argument("--md"); a = ap.parse_args()
    raw = load_lines(a.vtt); L = [[w for w in toks(x) if w not in EXC] for x in raw]; L = [t for t in L if t]
    allt = [w for t in L for w in t]
    B = load_b31(); dw = day_words(B); rows = []
    for d in B["days"]:
        K = dw[d["n"]]; r80 = sum(1 for t in L if sum(w in K for w in t) / len(t) >= 0.8); r90 = sum(1 for t in L if sum(w in K for w in t) / len(t) >= 0.9)
        cov = sum(w in K for w in allt) / len(allt)
        rows.append({"day": d["n"], "lv": d["lv"], "check": d["check"], "words": len(K), "line80": round(r80 / len(L) * 100, 1), "line90": round(r90 / len(L) * 100, 1), "cover": round(cov * 100, 1)})
    meta = {"rawLines": len(raw), "lines": len(L), "tokens": len(allt), "types": len(set(allt))}
    res = {"meta": meta, "days": rows}
    if a.json: json.dump(res, open(a.json, "w"), ensure_ascii=False, indent=1)
    md = ["| Day | Lv | 누적 단어 | 줄 이해율 80% | 줄 이해율 90% | 토큰 커버리지 |", "|---|---|---|---|---|---|"] + [f"| {r['day']} | {r['lv']} | {r['words']} | {r['line80']}% | {r['line90']}% | {r['cover']}% |" for r in rows if not r["check"]]
    if a.md: open(a.md, "w").write("\n".join(md) + "\n")
    print(json.dumps(meta, ensure_ascii=False)); print("\n".join(md))
if __name__ == "__main__": main()
