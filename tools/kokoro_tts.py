#!/usr/bin/env python3
# Kokoro-82M 로 문장 목록을 wav 로 만듭니다. (gen_audio.js 가 호출)
#   python kokoro_tts.py jobs.json outdir     jobs: [{"k":"파일이름","t":"문장","voice":"af_heart","speed":0.9,"tok":true}]
#   tok=true 이면 단어별 시작·끝 시간(초)도 <k>.tok.json 으로 저장 → 앱의 '함께 읽기'(단어 강조)에 사용
import sys, json, numpy as np, soundfile as sf
from kokoro import KPipeline
jobs = json.load(open(sys.argv[1])); out = sys.argv[2]
p = KPipeline(lang_code="a", repo_id="hexgrad/Kokoro-82M")
for j in jobs:
    chunks, toks, off = [], [], 0.0
    for r in p(j["t"], voice=j["voice"], speed=j.get("speed", 0.9)):
        a = np.asarray(r.audio); chunks.append(a)
        for t in (r.tokens or []):
            toks.append([t.text, None if t.start_ts is None else off + t.start_ts, None if t.end_ts is None else off + t.end_ts])
        off += len(a) / 24000
    sf.write(f"{out}/{j['k']}.wav", np.concatenate(chunks), 24000)
    if j.get("tok"): json.dump(toks, open(f"{out}/{j['k']}.tok.json", "w"))
