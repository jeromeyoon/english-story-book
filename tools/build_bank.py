#!/usr/bin/env python3
"""문장 은행 빌드: 전체 자막(en-orig VTT) → courses/jjmikey/episodes/backrooms/bank/ (index.js + c00.js…)
사용: python3 tools/build_bank.py --vtt <Zi7_j7uCtHE.en-orig.vtt> [--dump out.txt] [--stats]
단계: ① bank_extract.py 로 롤링 중복 제거·발화 단위 만들기 ② 감탄사뿐인 줄 제외 ③ 자동 교정(대문자 풀기·I·반복) + tools/bank_data/fix.json 의 손 교정
      ④ 같은 문장은 하나로 합치고(빈도·시간 목록 보존) ⑤ 틀(frame)·단어형·난이도 L0~L4·그림 부품 태그 ⑥ tools/bank_data/ko*.json 의 한국어 뜻(직접 번역, verified:false)
      ⑦ 우선순위 순으로 정렬해 100줄씩 chunk 로 쪼개 저장. 시간(start/end)은 데이터에만 있고 화면에는 나오지 않아요.
"""
import argparse, collections, glob, json, math, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from bank_extract import utterances
OUT = os.path.join(ROOT, "courses/jjmikey/episodes/backrooms/bank")
EXC = set("oh huh wow whoa yeah okay um uh hm hmm mhm hey ah ooh woo ha hahaha".split())
FILL = EXC | set("so well and but then yay phew ouch duh nah gg".split())
TOK = re.compile(r"[a-z]+(?:'[a-z]+)?")
def toks(s): return TOK.findall(s.lower().replace("’", "'"))
def slug(t): return re.sub(r"^-|-$", "", re.sub(r"[^a-z0-9]+", "-", t.lower().replace("___", " blank ")))


def autofix(t):
    s = t.strip()
    letters = [c for c in s if c.isalpha()]
    if len(letters) >= 4 and sum(c.isupper() for c in letters) / len(letters) > 0.6: s = s.lower()
    s = re.sub(r"\b[A-Z][A-Z']{1,}\b", lambda m: m.group(0) if m.group(0) in ("JJ", "OK", "TV", "UFO", "GG") else m.group(0).lower(), s)   # 일부만 대문자인 낱말 풀기
    s = re.sub(r"\bi\b", "I", s); s = re.sub(r"\bi'(m|ll|ve|d)\b", lambda m: "I'" + m.group(1), s)
    s = re.sub(r"\bmikey\b", "Mikey", s, flags=re.I); s = re.sub(r"\bjj\b", "JJ", s, flags=re.I)
    s = re.sub(r"\b(the|a|an|to|of|is|are) \1\b", r"\1", s, flags=re.I)   # 바로 되풀이된 기능어
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r"(?<=[.?!] )([a-z])", lambda m: m.group(1).upper(), s)
    if s and s[0].isalpha(): s = s[0].upper() + s[1:]
    return s

def read_data():
    ko, fix, drop, merge = {}, {}, set(), {}
    for f in sorted(glob.glob(os.path.join(HERE, "bank_data/ko-*.txt"))):
        for ln in open(f, encoding="utf-8"):
            ln = ln.rstrip("\n")
            if not ln.strip(): continue
            p = ln.split("|")
            if p[1] == "!drop": drop.add(p[0]); continue
            ko[p[0]] = p[1]
            if len(p) > 2 and p[2]: fix[p[0]] = p[2]
    mf = os.path.join(HERE, "bank_data/merge.txt")
    for ln in open(mf, encoding="utf-8"):
        a = ln.split()
        if len(a) == 2: merge[a[0]] = a[1]
    return ko, fix, drop, merge

def build_lines(vtt):
    """줄 목록(원문). id 는 첫 등장 순서 b0001… (한 번 정해지면 바꾸지 않아요: 번역·교정 파일이 이 id 를 써요)"""
    lines, seen = [], {}
    for u in utterances(vtt):
        tk = toks(u["text"])
        if not tk or all(w in FILL for w in tk): continue
        k = " ".join(tk)
        if k in seen: seen[k]["times"].append([u["start"], u["end"]]); continue
        ln = {"orig": u["text"], "key": k, "times": [[u["start"], u["end"]]]}; lines.append(ln); seen[k] = ln
    for i, ln in enumerate(lines): ln["id"] = "b%04d" % (i + 1)
    return lines

# ---------- 틀(문장 틀) ----------
LEAD = re.compile(r"^((oh|ah|well|so|okay|ok|all right|alright|yeah|yes|yep|hey|hm+|huh|uh|um|wow|woah|whoa|now|then|and|but|mhm|nope|nah|sure|plus|ugh|true|actually|still|jj|mikey)[,.!?]?\s+)+", re.I)
FRAMES = [
 ("there's _", r"^(there's|there is|there are|there was|there were|there might be|there must be|there may be|there appears?|there seems?|there aren't|there isn't)\b"),
 ("let's _", r"^(let's|let us)\b"),
 ("where _?", r"^where\b"), ("what _?", r"^(what|what's)\b"), ("how _?", r"^how\b"), ("why/who _?", r"^(why|who|which|when)\b"),
 ("have to _", r"^(we|i|you) (have to|need to|'ve got to|got to|will have to|'ll have to|should|must|can't just)\b|^we('ve| have)? (got|have|need) to\b|^we('ll| will) have to\b"),
 ("i think _", r"^i (think|guess|bet|believe|thought|hope|wonder|suppose|am sure|'m sure)\b|^i'm (sure|not sure)\b|^i wonder\b"),
 ("maybe _", r"^(maybe|perhaps)\b"),
 ("looks like _", r"^(it |this |that |here )?(looks|seems|appears|sounds)\b|^(it |this )?(must|might|may|could) (be|have)\b"),
 ("not _", r"^(i |we |you |it |they )?(don't|do not|can't|cannot|didn't|won't|couldn't|isn't|aren't|wasn't|weren't|haven't|hasn't|hadn't|doesn't|never|no one|nothing|no)\b"),
 ("it's _", r"^(it's|it is|it was|it seems|that's|that is|that was|this is|this one|this place|this looks|those are|here's|here it is|here is|here)\b"),
 ("look _", r"^(look|watch out|watch|check|take a look|careful|be careful)\b"),
 ("wait _", r"^(hang on|hold on|hold up|wait|just a|come on|hurry)\b"), ("nice! _", r"^(way to go|good job|nice job|nice|great|awesome|good|sweet|you're right|that's right|you did it)\b"), ("there it is", r"^(there it is|there you are|here it is|here you are|here we go|there we go)\b"),
 ("found _", r"^(i|we) (found|got|have|saw|see|heard|hear|spotted|finally)\b|^(i've|we've) (found|got)\b"),
 ("i'm/we're _", r"^(i'm|we're|you're|they're|i am|we are|you are|i was|we were|you were|you've|we've|i've|i'd|we'd)\b"),
 ("we can _", r"^(i'll|we'll|i can|we can|we could|i could|you can|you could|we might|i might|we may|i will|we will|you should|we should|i should|can we|you need|i need|we need)\b"),
 ("is/are/do _?", r"^(is|are|do|does|did|can|could|should|will|would|was|were|have|has|isn't|aren't|don't|didn't|doesn't|can't|wasn't)\b.*\?$"),
]
IMP = set("go run hurry wait come push pull jump climb keep follow take open close grab hide stay stop use turn spin rotate look move drop crouch swim input press find get put try watch hold give leave fix flip help check be don't stay say".split())
def frame_of(fx):
    t = LEAD.sub("", fx.strip()).strip(); tl = t.lower().replace("’", "'")
    if not tl: tl = fx.lower()
    for name, rx in FRAMES:
        if re.search(rx, tl): return name
    w = toks(tl)
    if len(w) <= 2: return "short"
    if w[0] in IMP: return "do _!"
    if w[0] in ("we", "i", "you", "they", "he", "she"): return w[0] + " _"
    if w[0] in ("the", "a", "an", "this", "that", "these", "those", "my", "our", "your", "its"): return "the _"
    return "other"

# ---------- 그림 부품 ----------
OBJ = "key door locked-door open-door button lever lock gate room hall stairs arrow-sign light dark-room monster-green monster-tall locker box chest sword pickaxe tool-bench wall floor window trap rope exit-sign flashlight map".split()
CHAR = "jj mikey jj-run mikey-hide".split(); NUM = "one two three".split(); DIR = "up down left right".split(); POS = "behind in-front inside outside".split(); EMO = "scared happy surprised".split()
PART_CAT = {**{p: "obj" for p in OBJ}, **{p: "char" for p in CHAR}, **{p: "num" for p in NUM}, **{p: "dir" for p in DIR}, **{p: "pos" for p in POS}, **{p: "emo" for p in EMO}, "plus": "plus"}
KW = {"key": "key", "keys": "key", "door": "door", "doors": "door", "gate": "gate", "gates": "gate", "locked": "locked-door", "button": "button", "buttons": "button", "lever": "lever", "levers": "lever",
      "lock": "lock", "room": "room", "rooms": "room", "hallway": "hall", "hall": "hall", "corridor": "hall", "stairs": "stairs", "staircase": "stairs", "ladder": "stairs", "arrow": "arrow-sign", "arrows": "arrow-sign",
      "light": "light", "dark": "dark-room", "monster": "monster-green", "monsters": "monster-green", "locker": "locker", "lockers": "locker", "box": "box", "boxes": "box", "chest": "chest",
      "flashlight": "flashlight", "flashlights": "flashlight", "trap": "trap", "rope": "rope", "map": "map", "window": "window", "wall": "wall", "walls": "wall", "floor": "floor", "ground": "floor", "exit": "exit-sign",
      "one": "one", "two": "two", "three": "three", "up": "up", "down": "down", "left": "left", "behind": "behind", "inside": "inside", "outside": "outside",
      "scared": "scared", "scary": "scared", "happy": "happy", "surprised": "surprised", "run": "jj-run", "running": "jj-run", "hide": "mikey-hide", "open": "open-door", "opened": "open-door", "opens": "open-door"}   # 이름(JJ·Mikey)은 부르는 말이라 그림 부품으로 세지 않아요
NEUTRAL = set("the a an is are was were be been am it's that's this these those there there's here here's i you we they he she it me us them my our your its and or but so oh okay ok yeah well just now then also too even still again really very pretty quite some any all no not let's lets to of in on at for with from by as if that than over out off back into onto through across around here there up this look see want got get go going gonna have has had do does did will would can could should must might may first second last another other new next big small huge giant narrow one's what's where's how who which when found find push pull take grab use check climb jump see turn need search spin keep jj mikey more only over".split())
NEG = set("not no never nothing nowhere without none".split())
def pic_of(fx):
    tl = fx.lower().replace("’", "'"); w = toks(tl)
    if "?" in fx or len(w) > 9 or len(w) < 1: return []
    if any(x in NEG or x.endswith("n't") for x in w): return []
    parts, unmatched = [], 0
    for i, x in enumerate(w):
        p = KW.get(x)
        if x == "right":
            p = "right" if i >= 2 and w[i - 1] == "the" and w[i - 2] in ("on", "to") else None
        if x in ("open", "opened", "opens"): p = None   # 열린 문은 door/gate 와 함께 있을 때만 (open-door 하나로)
        if x in ("door", "gate") and any(y in ("open", "opened") for y in w): p = "open-door"
        if x == "locked" and ("door" in w or "gate" in w): p = "locked-door"
        if x in ("door", "doors") and "locked" in w: continue
        if p:
            if p not in parts: parts.append(p)
        elif x not in NEUTRAL: unmatched += 1
    if "locked-door" in parts and "door" in parts: parts.remove("door")
    if not parts or len(parts) > 3 or unmatched > 1: return []
    if not any(PART_CAT[p] in ("obj", "char") for p in parts): return []
    if sum(PART_CAT[p] in ("obj", "char") for p in parts) == 0: return []
    return parts

# ---------- 난이도 ----------
CX = re.compile(r"\b(if|because|unless|until|before|after|while|when|might|maybe|should|must|could|would|supposed|apparently|assuming|according|instead|even though|as soon as|in order to|that way)\b|n't\b|\bnot\b|\bnever\b|\bno\b")
def level_of(fx, w, rank):
    rare = sum(1 for x in w if rank.get(x, 9999) >= 150 and x not in ("jj", "mikey"))
    cx = len(set(m.group(0) for m in CX.finditer(fx.lower().replace("’", "'"))))
    cx += (1 if len(w) > 9 else 0) + (1 if len(w) > 13 else 0)
    if len(w) <= 3 and rare == 0 and cx == 0: return 0
    if rare <= 1 and cx == 0 and len(w) <= 6: return 1
    if rare + cx <= 2 and len(w) <= 8: return 2
    if rare + cx <= 4: return 3
    return 4

def edit_kind(orig, fx):
    if orig == fx: return 0
    return 1 if toks(orig) == toks(fx) else 2

def build(vtt):
    raw = build_lines(vtt); ko, fixmap, drop, merge = read_data()
    by = {l["id"]: l for l in raw}; gone = set(merge.values()) | drop; lines = []
    for l in raw:
        if l["id"] in gone: continue
        if l["id"] in merge:
            n = by[merge[l["id"]]]; l["orig"] = l["orig"] + " " + n["orig"]; l["times"] = [[l["times"][0][0], n["times"][0][1]]] + l["times"][1:]
        l["en"] = fixmap.get(l["id"]) or autofix(l["orig"])
        if l["id"] not in ko: raise SystemExit("번역 없음: " + l["id"] + " " + l["en"])
        if all(w in FILL or w in ("jj", "mikey") for w in toks(l["en"])): continue   # 이름만 부르는 줄(Mikey. / Oh, JJ.)은 뜻이 없어서 뺍니다
        l["ko"] = ko[l["id"]]; lines.append(l)
    # 낱말 빈도(교정문 기준) → rank
    cnt = collections.Counter(w for l in lines for w in toks(l["en"]))
    vocab = [w for w, _ in sorted(cnt.items(), key=lambda x: (-x[1], x[0]))]; rank = {w: i for i, w in enumerate(vocab)}
    reuse = {}
    for sub in ("v31-audio", "audio"):
        d = os.path.join(ROOT, "courses/jjmikey/episodes/backrooms", sub)
        if os.path.isdir(d):
            for f in os.listdir(d):
                if f.endswith(".m4a") and not f.startswith(("jj_", "mikey_")): reuse.setdefault(f[:-4], sub)
    for l in lines:
        w = toks(l["en"]); l["w"] = w; l["len"] = len(w); l["fr"] = frame_of(l["en"]); l["pic"] = pic_of(l["en"]); l["ed"] = edit_kind(l["orig"], l["en"])
        l["lv"] = level_of(l["en"], w, rank); l["freq"] = len(l["times"]); l["aslug"] = slug(l["en"]); l["adir"] = reuse.get(l["aslug"], "bank/audio")
    frames = sorted(set(l["fr"] for l in lines)); fidx = {f: i for i, f in enumerate(frames)}
    # 우선순위: 난이도 → 자주 나옴/쉬운 낱말 → 영상 순서
    def prio(l): return (l["lv"], -l["freq"], sum(rank[x] for x in l["w"]) / max(len(l["w"]), 1) // 25, l["id"])
    order = sorted(lines, key=prio)
    CH = 100
    for i, l in enumerate(order): l["ch"] = i // CH
    return lines, order, vocab, rank, frames, fidx, CH

def write(lines, order, vocab, frames, fidx, CH):
    os.makedirs(OUT, exist_ok=True)
    for f in glob.glob(os.path.join(OUT, "c*.js")) + glob.glob(os.path.join(OUT, "index.js")): os.remove(f)
    vi = {w: i for i, w in enumerate(vocab)}
    rows = []
    for l in order:
        t0, t1 = l["times"][0]
        rows.append([int(l["id"][1:]), l["lv"], fidx[l["fr"]], l["len"], [vi[x] for x in dict.fromkeys(l["w"])], 1 if l["pic"] else 0, l["ch"], round(t0, 1), round(t1, 1), l["freq"], l["ed"]])
    idx = {"v": 1, "video": "Zi7_j7uCtHE", "chunk": CH, "n": len(lines), "vocab": vocab, "frames": frames, "rows": rows,
           "note": "rows: [번호(b0001→1), 레벨0-4, 틀#, 단어수, 단어형#들, 그림가능, chunk, 시작초, 끝초, 영상 속 횟수, 교정종류(0원문 1대소문자·문장부호 2낱말교정)]. 시간은 데이터에만 있고 화면에는 나오지 않아요."}
    open(os.path.join(OUT, "index.js"), "w").write("// 자동 생성 (python3 tools/build_bank.py) — 문장 은행 색인\nwindow.BANK_INDEX = " + json.dumps(idx, ensure_ascii=False, separators=(",", ":")) + ";\n")
    nch = max(l["ch"] for l in lines) + 1
    for c in range(nch):
        arr = []
        for l in [x for x in order if x["ch"] == c]:
            o = {"id": l["id"], "en": l["en"], "ko": l["ko"], "kv": 0, "lv": l["lv"], "fr": fidx[l["fr"]], "len": l["len"], "ed": l["ed"],
                 "t": [[round(a, 2), round(b, 2)] for a, b in l["times"][:3]], "pic": l["pic"], "au": ("" if l["adir"] == "bank/audio" else l["adir"] + "/") + l["aslug"]}
            if l["ed"]: o["orig"] = l["orig"]
            arr.append(o)
        open(os.path.join(OUT, "c%02d.js" % c), "w").write("// 자동 생성 (python3 tools/build_bank.py) — 문장 은행 chunk %d (ko 는 직접 번역, kv:0 = 아직 검수 전)\n(window.BANK_CHUNKS = window.BANK_CHUNKS || {}).c%02d = %s;\n" % (c, c, json.dumps(arr, ensure_ascii=False, separators=(",", ":"))))
    return nch

def stats(lines, order):
    n = len(lines); ed = collections.Counter(l["ed"] for l in lines); lv = collections.Counter(l["lv"] for l in lines); fr = collections.Counter(l["fr"] for l in lines)
    ln = collections.Counter(min(l["len"], 12) for l in lines); pic = sum(1 for l in lines if l["pic"])
    reuse = sum(1 for l in lines if l["adir"] != "bank/audio")
    tot = sum(len(l["times"]) for l in lines)
    s = {"lines": n, "occurrences": tot, "edit0_orig": ed[0], "edit1_caseOnly": ed[1], "edit2_wordFix": ed[2], "origRatio": round(ed[0] / n * 100, 1), "origOrCaseRatio": round((ed[0] + ed[1]) / n * 100, 1),
         "levels": dict(sorted(lv.items())), "picEligible": pic, "audioReused": reuse, "audioNew": n - len({l["aslug"] for l in lines if l["adir"] == "bank/audio"}) and len({l["aslug"] for l in lines if l["adir"] == "bank/audio"}),
         "frames": fr.most_common(30), "lengths": dict(sorted(ln.items()))}
    return s

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--vtt", required=True); ap.add_argument("--dump"); ap.add_argument("--stats", action="store_true"); ap.add_argument("--stats-json"); a = ap.parse_args()
    if a.dump:
        with open(a.dump, "w") as f:
            for ln in build_lines(a.vtt): f.write("%s\t%s\t%s\n" % (ln["id"], autofix(ln["orig"]), len(ln["times"])))
        print("dumped"); return
    lines, order, vocab, rank, frames, fidx, CH = build(a.vtt)
    nch = write(lines, order, vocab, frames, fidx, CH); s = stats(lines, order); s["chunks"] = nch
    if a.stats_json: json.dump(s, open(a.stats_json, "w"), ensure_ascii=False, indent=1)
    print(json.dumps(s, ensure_ascii=False, indent=1))
if __name__ == "__main__": main()
