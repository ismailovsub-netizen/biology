"""Narration. python3 tts.py lines.json cache_dir models_dir -> cache_dir/<hash>.wav and .json per line. Kokoro v1.0 (Apache 2.0), runs offline."""
import sys, os, json, hashlib, re
import numpy as np, soundfile as sf
VOICE, LANG, SPEED, SR = 'af_heart', 'en-us', 0.96, 24000
# how maths is read aloud: whole words only
SAY = [(r'\bln\b', 'L N'), (r'\bA\b(?=[ ,.]*(times|minus|plus|equals|is|and|to|over|given|or|pairs|with|always|does|site|$))', 'eigh'), (r'~a\b', 'eigh'), (r'\bBac\b', 'back'), (r'\bpre-Bac\b', 'pre-back'), (r'\bH plus\b', 'H-plus'), (r'\bpH\b', 'p H'), (r'\bR f\b', 'R F'), (r'\bO two\b', 'oh two'), (r'\bNADH\b', 'N A D H'), (r'\bNADPH\b', 'N A D P H'), (r'\bNADP\b', 'N A D P'), (r'\bNAD\b', 'N A D'), (r'\bFADH\b', 'F A D H'), (r'\bFAD\b', 'F A D'), (r'\bRuBP\b', 'R U B P'), (r"\bL'H[oô]pital('s)?\b", r"Lopitahl\1"),
  # biology: codons are spelled out, mRNA, tRNA, 5' and 3'
  (r'\b[ACGTU]{3}\b(?!P)', lambda m: ' '.join({'A': 'eigh', 'C': 'see', 'G': 'gee', 'T': 'tee', 'U': 'you'}[c] for c in m[0])), (r'\b([mrt])RNA', lambda m: {'m': 'em', 'r': 'ar', 't': 'tee'}[m[1]] + ' R N A'), (r'\btrp\b', 'trip'), (r'\bPDX-1\b', 'P D X one'), (r'\bCH3\b', 'C H three'), (r'\bER\b', 'E R'), (r'\bOH\b', 'O H'), (r"\b5'", 'five prime'), (r"\b3'", 'three prime')]
key = lambda t: hashlib.sha1(f'{VOICE}|{LANG}|{SPEED}|v2|{spoken(t)}|{t}'.encode()).hexdigest()[:16]
def spoken(t):
    for a, b in SAY: t = re.sub(a, b, t)
    return t
def sentences(t): # [start, text]
    return [(m.start(), m.group().strip()) for m in re.finditer(r'\S.*?(?:[.?!:](?=\s|$)|$)', t)]
def trim(a, th=.006):
    i = np.flatnonzero(np.abs(a) > th); 
    if not len(i): return a
    a = a[max(0, i[0]-400): i[-1]+1400].copy(); n = 500; a[:120] *= np.linspace(0, 1, 120); a[-n:] *= np.linspace(1, 0, n); return a
def main(lines, cache, models):
    todo = [t for t in dict.fromkeys(lines) if not os.path.exists(f'{cache}/{key(t)}.json')]
    if todo:
        import onnxruntime as ort; from kokoro_onnx import Kokoro
        o = ort.SessionOptions(); o.intra_op_num_threads = int(os.environ.get('TTS_THREADS', 4))
        k = Kokoro.from_session(ort.InferenceSession(f'{models}/kokoro-v1.0.onnx', o), f'{models}/voices-v1.0.bin')
        for t in todo:
            out, meta, at = [], [], 0.
            for start, s in sentences(t):
                a, _ = k.create(spoken(s), voice=VOICE, speed=SPEED, lang=LANG); a = trim(a)
                if out: gap = .22 if s0.endswith(':') else .34; out.append(np.zeros(int(gap*SR), 'float32')); at += gap
                meta.append([start, round(at, 3), round(at+len(a)/SR, 3), len(s)]); out.append(a); at += len(a)/SR; s0 = s
            sf.write(f'{cache}/{key(t)}.wav', np.concatenate(out), SR); json.dump({'d': round(at, 3), 's': meta}, open(f'{cache}/{key(t)}.json', 'w'))
    return {t: {**json.load(open(f'{cache}/{key(t)}.json')), 'wav': f'{cache}/{key(t)}.wav'} for t in lines}
if __name__ == '__main__':
    f, cache, models = sys.argv[1:4]; os.makedirs(cache, exist_ok=True)
    r = main(json.load(open(f)), cache, models)
    json.dump(r, open(f + '.out', 'w'))
