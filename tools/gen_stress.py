#!/usr/bin/env python3
"""강세(액센트) 데이터 생성기.
  python3 tools/gen_stress.py            -> js/stress.js 생성 + 불확실한 단어 목록 출력
교재 데이터(courses/*/data.js, story.js)의 모든 영어 단어를 CMU 발음사전(pip install cmudict)에서 찾아
강세 음절 위치를 정하고, 철자를 음절로 나눕니다. 결과 형식: "FAR-mer" (대문자 음절 = 강세 음절).
한 음절 단어는 만들지 않습니다. 사전에 없거나 철자 나누기가 발음 음절 수와 안 맞는 단어는 UNCERTAIN 으로 보고하고,
tools/stress_overrides.json ({"word": "FAR-mer"}) 에 직접 적으면 그 값이 우선합니다.
"""
import json, os, re, subprocess, sys
sys.path.insert(0, os.environ.get("PYLIB", "/Volumes/T7/Build/claude-tmp/pylib"))
import cmudict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CMU = cmudict.dict()
V = "aeiouy"
SHORT = {"AE", "EH", "IH", "AH", "UH", "AA", "AO"}          # 짧은(닫힌) 모음: 뒤 자음 1개가 앞 음절에 붙음 (rab-bit)
ONSETS = set("b bl br c ch cl cr d dr f fl fr g gl gr h j k kn l m n p ph pl pr qu r s sc sch scr sh shr sk sl sm sn sp spl spr st str sw t th tr tw v w wh wr y z".split())
DIGRAPH_CODA = {"ck", "ng", "ll", "ss", "ff", "zz"}

def nuclei(w):
    """철자에서 모음 덩어리(음절 핵) 위치 [(start,end)] — 묵음 e, -le, -ed/-es 처리"""
    ms = []
    for m in re.finditer(r"[aeiouy]+", w):
        s, e = m.span()
        if s == 0 and w[0] == "y": continue
        if s > 0 and w[s - 1] == "q" and w[s] == "u":       # qu 의 u 는 자음
            if e - s == 1: continue
            s += 1
        ms.append([s, e])
    if len(ms) > 1:
        s, e = ms[-1]
        last = w[s:e]
        if e == len(w) and last == "e" and s > 0 and w[s - 1] not in V:
            if not (s >= 2 and w[s - 1] == "l" and w[s - 2] not in V):   # -le (pud-dle) 은 음절 유지
                ms.pop()
        elif last == "e" and w[e:] in ("s", "d") and w[s - 1] not in "tdcgsxzl" and s > 0:
            ms.pop() if w[s - 1] not in V else None
        elif last == "es" or w[s:] in ("ed",):
            pass
    return ms

def split_word(w, n_syl, stressed, first_vowel_short):
    """철자를 n_syl 개 음절로 나눔. 실패하면 None"""
    ns = nuclei(w)
    if len(ns) != n_syl: return None
    cuts = [0]
    for k in range(len(ns) - 1):
        a, b = ns[k][1], ns[k + 1][0]          # 두 모음 덩어리 사이 자음 구간 [a,b)
        cons = w[a:b]
        units = re.findall(r"th|sh|ch|ph|wh|ck|ng|.", cons)          # 겹글자(th sh ch ph wh ck ng)는 한 덩어리
        if len(units) == 0: cut = a              # 모음 연속(ia 등): 사이에서 나눔
        elif len(units) == 1:
            cut = (a + len(units[0])) if (k == stressed and first_vowel_short) else a
            if units[0] in ("ck", "ng"): cut = a + 2
            if k == len(ns) - 2 and w.endswith("ing") and len(cons) == 1: cut = a + 1   # tak-ing, lin-ing
        else:
            if units[0] == units[1] and len(units[0]) == 1: cut = a + 1      # 겹자음: rab-bit
            elif units[0] in ("ck", "ng"): cut = a + 2
            else:
                cut = b - len(units[-1])
                for j in range(1, len(units)):                              # 가장 긴 자연스러운 onset
                    if "".join(units[j:]) in ONSETS: cut = a + len("".join(units[:j])); break
        cuts.append(cut)
    cuts.append(len(w))
    return [w[cuts[i]:cuts[i + 1]] for i in range(len(cuts) - 1)]

def lookup(w):
    for cand in (w, w.replace("'", "")):
        if cand in CMU: return CMU[cand]
    return None

def analyze(w):
    prons = lookup(w)
    if not prons: return None, "사전에 없음"
    infos = []
    for p in prons:
        vs = [ph for ph in p if ph[-1].isdigit()]
        if len(vs) < 2: return "", None                      # 한 음절: 표시 안 함
        st = next((i for i, ph in enumerate(vs) if ph.endswith("1")), None)
        if st is None: st = next((i for i, ph in enumerate(vs) if ph.endswith("2")), 0)
        infos.append((len(vs), st, vs))
    n, st, vs = infos[0]
    notes = []
    if any((a, b) != (n, st) for a, b, _ in infos[1:]): notes.append("발음 변형에 따라 강세 위치가 다름: " + "/".join(sorted({str(b + 1) + "음절" for _, b, _ in infos})))
    short = vs[st][:-1] in SHORT
    parts = split_word(w, n, st, short)
    if not parts: return None, f"철자 음절 나누기가 발음({n}음절)과 안 맞음"
    out = "-".join(p.upper() if i == st else p for i, p in enumerate(parts))
    return out, "; ".join(notes) or None

def main():
    words = json.loads(subprocess.check_output(["node", os.path.join(ROOT, "tools/dump_words.js")], cwd=ROOT))
    ov_path = os.path.join(ROOT, "tools/stress_overrides.json")
    ov = json.load(open(ov_path)) if os.path.exists(ov_path) else {}
    res, unsure = {}, []
    for w in words:
        if w in ov:
            if ov[w]: res[w] = ov[w]
            continue
        if len(w) < 2 or not re.search(r"[aeiouy]", w): continue
        out, note = analyze(w)
        if out is None: unsure.append((w, note)); continue
        if out: res[w] = out
        if note: unsure.append((w, note + " (첫 발음 기준으로 표시함)"))
    for w, s in ov.items():
        if not s: continue
        assert s.replace("-", "").lower() == w.replace("'", "").lower() or s.replace("-", "").lower() == w.lower(), w
        res[w] = s
    body = ",\n".join(f"  {json.dumps(k)}: {json.dumps(v)}" for k, v in sorted(res.items()))
    open(os.path.join(ROOT, "js/stress.js"), "w").write(
        "// 자동 생성 파일 — python3 tools/gen_stress.py 로 다시 만드세요. 대문자 음절 = 강세 음절.\n"
        "window.STRESS = {\n" + body + "\n};\n")
    print(f"{len(res)}개 다음절 단어 → js/stress.js")
    print(f"\n[불확실 {len(unsure)}개]")
    for w, n in unsure: print(f"  {w}: {n}")
    print("\n[전체 결과]"); print("  ".join(f"{v}" for _, v in sorted(res.items())))

if __name__ == "__main__": main()
