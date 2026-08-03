import os
import wave
import struct
import random
from pathlib import Path

src = Path(r'D:\tmp\catmeows\dataset')
dst = Path(r'D:\wApp\cat-translator\assets\audio')
real = dst / 'real'
real.mkdir(parents=True, exist_ok=True)


def duration(p):
    with wave.open(str(p), 'rb') as w:
        return w.getnframes() / float(w.getframerate())


def read_mono(p):
    with wave.open(str(p), 'rb') as w:
        ch, sw, fr, nf = w.getnchannels(), w.getsampwidth(), w.getframerate(), w.getnframes()
        raw = w.readframes(nf)
    if sw != 2:
        raise ValueError('expect 16-bit')
    n = nf * ch
    samples = list(struct.unpack('<' + 'h' * n, raw))
    if ch == 2:
        samples = [(samples[i] + samples[i + 1]) // 2 for i in range(0, len(samples), 2)]
    return samples, fr


def write_wav(path, samples, fr=44100):
    peak = max(1, max(abs(s) for s in samples))
    norm = [int(s * (0.9 * 32767 / peak)) for s in samples]
    data = b''.join(struct.pack('<h', max(-32767, min(32767, v))) for v in norm)
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(fr)
        w.writeframes(data)


def trim_silence(samples, thr=400):
    i0 = 0
    while i0 < len(samples) and abs(samples[i0]) < thr:
        i0 += 1
    i1 = len(samples) - 1
    while i1 > i0 and abs(samples[i1]) < thr:
        i1 -= 1
    pad = 800
    i0 = max(0, i0 - pad)
    i1 = min(len(samples) - 1, i1 + pad)
    return samples[i0 : i1 + 1]


by = {'B': [], 'F': [], 'I': []}
for p in src.glob('*.wav'):
    ctx = p.name[0]
    if ctx not in by:
        continue
    try:
        d = duration(p)
    except Exception:
        continue
    if 0.25 <= d <= 2.2:
        by[ctx].append((d, p))

for k in by:
    by[k].sort(key=lambda x: x[0])
    print(k, 'candidates', len(by[k]))

random.seed(7)
used = set()


def pick(lst, n=3):
    available = [(d, p) for d, p in lst if p not in used]
    if not available:
        available = list(lst)
    if not available:
        return []
    if len(available) <= n:
        chosen = [p for _, p in available]
        used.update(chosen)
        return chosen
    # spread across duration percentiles for variety
    idxs = []
    for ratio in (0.15, 0.4, 0.65, 0.85, 0.5):
        idxs.append(int((len(available) - 1) * ratio))
    chosen = []
    for i in idxs:
        p = available[i][1]
        if p not in chosen:
            chosen.append(p)
        if len(chosen) >= n:
            break
    while len(chosen) < n:
        p = random.choice(available)[1]
        if p not in chosen:
            chosen.append(p)
    used.update(chosen)
    return chosen[:n]


mapping = {
    'hungry': pick(by['F'], 3),
    'happy': pick(by['B'], 3),
    'coquettish': pick(by['B'], 2),
    'greet': pick(by['B'], 2),
    'angry': pick(by['I'], 3),
    'sleepy': pick([x for x in by['I'] if x[0] >= 0.8], 2) or pick(by['I'], 2),
    'play': pick(by['I'], 2) + pick(by['B'], 1),
    'default': pick(by['B'], 1) + pick(by['F'], 1) + pick(by['I'], 1),
}

manifest = {}
for mood, files in mapping.items():
    paths = []
    for i, p in enumerate(files):
        samples, fr = read_mono(p)
        samples = trim_silence(samples)
        maxn = int(fr * 2.0)
        if len(samples) > maxn:
            samples = samples[:maxn]
        out = real / f'{mood}_{i + 1}.wav'
        write_wav(out, samples, fr)
        if i == 0:
            write_wav(dst / f'{mood}.wav', samples, fr)
        rel = f'/assets/audio/real/{mood}_{i + 1}.wav'
        paths.append(rel)
        print(mood, i + 1, p.name, f'{len(samples) / fr:.2f}s')
    manifest[mood] = paths

js = Path(r'D:\wApp\cat-translator\utils\sounds.js')
lines = ['module.exports = {']
for k, arr in manifest.items():
    items = ', '.join([f"'{x}'" for x in arr])
    lines.append(f"  {k}: [{items}],")
lines.append('}')
lines.append('')
js.write_text('\n'.join(lines), encoding='utf-8')

credit = dst / 'CREDITS.txt'
credit.write_text(
    '\n'.join(
        [
            'Real cat vocalizations from CatMeows dataset (Zenodo 4008297).',
            'Source: https://zenodo.org/records/4008297',
            'License: open access for scientific research and non-commercial purposes.',
            'Please cite:',
            'Ntalampiras et al., Automatic Classification of Cat Vocalizations Emitted in Different Contexts. Animals 2019.',
            'Ludovico et al., CatMeows: A Publicly-Available Dataset of Cat Vocalizations. MMM 2021.',
            '',
            'Context mapping used in this app:',
            'F (waiting for food) -> hungry',
            'B (brushing) -> happy / greet / coquettish',
            'I (isolation) -> angry / sleepy / play / default',
            '',
        ]
    ),
    encoding='utf-8'
)
print('done')
