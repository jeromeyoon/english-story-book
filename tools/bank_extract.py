#!/usr/bin/env python3
"""자동 자막(en-orig VTT) → 발화 단위(utterance) 목록. build_bank.py 가 불러 써요.
 1) 롤링 중복 제거: 태그(<00:..><c>)가 붙은 줄(= 그 큐에서 새로 말한 줄)만 단어별 시간으로 읽고, 태그 없는 줄은 최근에 낸 줄과 같으면 버려요.
 2) 단어 흐름을 문장부호(. ? !) · 화자 바뀜(>>) · 0.8초 넘는 쉼 · 14단어 초과에서 끊고, 문장부호 없이 끊긴 짧은 조각은 앞뒤를 합쳐요.
"""
import html, re
TAG = re.compile(r"<(\d\d):(\d\d):(\d\d\.\d+)>")
def tsec(h, m, s): return int(h) * 3600 + int(m) * 60 + float(s)
def parse(vtt):
    cues, cur = [], None
    for raw in open(vtt, encoding="utf-8"):
        line = raw.rstrip("\n")
        m = re.match(r"(\d\d):(\d\d):(\d\d\.\d+) --> (\d\d):(\d\d):(\d\d\.\d+)", line)
        if m:
            cur = {"s": tsec(*m.groups()[:3]), "e": tsec(*m.groups()[3:]), "lines": []}; cues.append(cur); continue
        if cur is None or not line.strip() or line.startswith(("WEBVTT", "Kind:", "Language:")): continue
        cur["lines"].append(line)
    return cues
def words_of(line, cue_s, cue_e):
    """한 줄 → [(단어, 시작, 끝, 화자바뀜)]"""
    raw = html.unescape(line)
    plain = re.sub(r"<[^>]+>", "", raw)
    tagged = bool(TAG.search(raw))
    out, t0 = [], cue_s
    if tagged:
        parts = re.split(r"(<\d\d:\d\d:\d\d\.\d+>)", re.sub(r"</?c>", "", raw))
        t = cue_s
        for p in parts:
            m = TAG.fullmatch(p)
            if m: t = tsec(*m.groups()); continue
            for w in p.split():
                out.append([w, t, None])
    else:
        ws = plain.split(); n = max(len(ws), 1); d = (cue_e - cue_s) / n
        for i, w in enumerate(ws): out.append([w, cue_s + i * d, None])
    return plain.strip(), tagged, out
def word_stream(vtt):
    cues = parse(vtt); recent, stream = [], []
    for c in cues:
        for ln in c["lines"]:
            plain, tagged, ws = words_of(ln, c["s"], c["e"])
            if not plain or plain in recent: continue
            recent.append(plain); recent = recent[-6:]
            if not tagged and False: pass
            stream.extend(ws)
    # 끝 시간 = 다음 단어 시작(최대 0.9초) · '>>' 는 화자 바뀜 표시로 분리
    out = []; spk = False
    for w in stream:
        if w[0] == ">>": spk = True; continue
        wd = w[0]
        if wd.startswith(">>"): spk = True; wd = wd[2:].strip()
        if not wd: continue
        out.append({"w": wd, "s": w[1], "spk": spk}); spk = False
    for i, w in enumerate(out):
        nxt = out[i + 1]["s"] if i + 1 < len(out) else w["s"] + 0.6
        w["e"] = min(max(nxt, w["s"] + 0.15), w["s"] + 1.2)
    return out
END = re.compile(r"[.?!…]$|[.?!][\"')\]]$")
def utterances(vtt, gap=0.8, maxw=14):
    ws = word_stream(vtt); utts, cur = [], []
    def flush():
        nonlocal cur
        if cur: utts.append(cur); cur = []
    for i, w in enumerate(ws):
        if cur and (w["spk"] or w["s"] - cur[-1]["e"] > gap): flush()
        cur.append(w)
        if END.search(w["w"]) or len(cur) >= maxw: flush()
    flush()
    # 문장부호 없이 끊긴 짧은 조각(≤3단어)은 이어지는 조각과 합쳐요 (쉼 0.5초 이내, 합쳐도 12단어 이하)
    merged = []
    HANG = set("of to a an the and in on at for with that than or but if so because as from by into about like is are was were be it's".split())
    for u in utts:
        if merged:
            p = merged[-1]; gp = u[0]["s"] - p[-1]["e"]; last = re.sub(r"[^a-z']", "", p[-1]["w"].lower())
            short = not END.search(p[-1]["w"]) and len(p) <= 3 and gp <= 0.5 and len(p) + len(u) <= 12
            hang = not END.search(p[-1]["w"]) and not p[-1]["w"].endswith(",") and last in HANG and gp <= 1.5 and len(p) + len(u) <= 18
            if (short or hang) and not u[0]["spk"]:
                merged[-1] = p + u; continue
        merged.append(u)
    return [{"text": " ".join(w["w"] for w in u), "start": round(u[0]["s"], 2), "end": round(u[-1]["e"], 2)} for u in merged]
if __name__ == "__main__":
    import sys, json
    U = utterances(sys.argv[1]); print(len(U))
    for u in U[:60]: print(u)
