#!/usr/bin/env python3
"""Generuje tło dźwiękowe karczmy (własna kompozycja + syntetyczne odgłosy), CC0.
Wynik jest okresowy (pętla bez szwu): audio/tawerna.wav -> koduj ffmpegiem do ogg/mp3.
Użycie: python3 scripts/gen-tavern-audio.py out.wav"""
import sys, wave
import numpy as np

SR = 32000
EIGHTH = 0.25                      # 6/8, ósemka = 0,25 s
BAR = 6 * EIGHTH
BARS = 32
N = int(SR * BAR * BARS)           # 48 s
rng = np.random.default_rng(1410)

def fft_filter(x, lo, hi, order=2):
    """Okresowy filtr pasmowy (FFT, krawędzie wygładzone)."""
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    g = np.ones_like(f)
    if lo: g *= 1 / (1 + (lo / np.maximum(f, 1e-9)) ** (2 * order))
    if hi: g *= 1 / (1 + (f / hi) ** (2 * order))
    return np.fft.irfft(X * g, len(x))

def circ_add(buf, start, sig):
    n = len(buf); idx = (start + np.arange(len(sig))) % n
    np.add.at(buf, idx, sig)

# ---------- lutnia (Karplus-Strong) ----------
def pluck(freq, dur, decay=0.996):
    n = int(SR * dur); p = max(2, int(SR / freq))
    buf = rng.uniform(-1, 1, p) * 0.7
    buf = np.convolve(buf, [0.5, 0.5], "same")
    out = np.empty(n)
    for i in range(n):
        j = i % p
        out[i] = buf[j]
        buf[j] = decay * 0.5 * (buf[j] + buf[(j + 1) % p])
    env = np.minimum(1, np.arange(n) / (SR * 0.002)) * np.exp(-np.arange(n) / (SR * dur * 0.55))
    return out * env

NOTE = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
def hz(name):
    n, o = name[0], int(name[-1]); s = NOTE[n] + (1 if "#" in name else 0) - (1 if "b" in name else 0)
    return 440.0 * 2 ** ((s - 9 + 12 * (o - 4)) / 12)

A = [[("D5",2),("A4",1),("D5",2),("E5",1)], [("F5",2),("E5",1),("D5",2),("C5",1)],
     [("A4",2),("G4",1),("A4",2),("C5",1)], [("D5",3),("A4",3)],
     [("D5",2),("A4",1),("D5",2),("E5",1)], [("F5",2),("G5",1),("A5",2),("F5",1)],
     [("E5",2),("D5",1),("C5",2),("E5",1)], [("D5",6)]]
B = [[("A4",2),("C5",1),("D5",2),("C5",1)], [("A4",2),("G4",1),("A4",3)],
     [("F4",2),("A4",1),("C5",2),("A4",1)], [("G4",3),("A4",3)],
     [("A4",2),("C5",1),("D5",2),("E5",1)], [("F5",2),("E5",1),("D5",2),("C5",1)],
     [("D5",2),("C5",1),("A4",2),("G4",1)], [("A4",6)]]
BASS_A = ["D3","D3","A2","D3","D3","D3","C3","D3"]
BASS_B = ["A2","A2","F2","G2","A2","F2","D3","A2"]
FIFTH = {"D3":"A2","A2":"E2","C3":"G2","F2":"C3","G2":"D3"}

def lute():
    out = np.zeros(N)
    melody = A + B + A + B
    bass = BASS_A + BASS_B + BASS_A + BASS_B
    for b, (bar, root) in enumerate(zip(melody, bass)):
        t0 = b * 6
        pos = t0
        for note, ln in bar:
            f = hz(note)
            if b % 8 == 7 and note == bar[-1][0] and ln == 6: dur = 1.6
            else: dur = min(1.4, ln * EIGHTH * 2.2)
            vel = 0.55 + 0.1 * rng.random()
            circ_add(out, int((pos * EIGHTH + rng.normal(0, 0.004)) * SR) % N, pluck(f, dur) * vel)
            pos += ln
        circ_add(out, int(t0 * EIGHTH * SR), pluck(hz(root), 1.3, 0.998) * 0.9)
        circ_add(out, int((t0 + 3) * EIGHTH * SR), pluck(hz(FIFTH.get(root, root)), 1.0, 0.998) * 0.6)
    out = fft_filter(out, 80, 5200)
    # lekki pogłos pomieszczenia (okresowy splot FFT)
    ir_n = int(SR * 0.7); t = np.arange(ir_n) / SR
    ir = rng.normal(0, 1, ir_n) * np.exp(-t / 0.18); ir[0] = 1.0
    ir = fft_filter(ir, 200, 4000)
    wet = np.fft.irfft(np.fft.rfft(out) * np.fft.rfft(ir, N), N)
    out = out + 0.22 * wet / max(np.abs(wet).max(), 1e-9) * np.abs(out).max()
    return out / np.abs(out).max()

# ---------- gwar rozmów ----------
def murmur():
    t = np.arange(N) / SR
    mix = np.zeros(N)
    for k in range(9):
        c = rng.uniform(220, 520) * (1 + 0.15 * k % 3)
        v = fft_filter(rng.normal(0, 1, N), c * 0.7, c * 2.4, 2)
        # sylaby: okresowa losowa obwiednia 2-6 Hz
        env = np.zeros(N)
        for h in range(1, 8):
            fr = round(rng.uniform(2.0, 6.0) * BAR * BARS) / (BAR * BARS)
            env += rng.uniform(0.2, 1.0) / h * np.sin(2 * np.pi * (fr * h) * t + rng.uniform(0, 6.28))
        env = np.clip(env, 0, None) ** 1.5
        # powolne „kto mówi”: okresowa fala 0,1-0,25 Hz
        slow = 0.5 + 0.5 * np.sin(2 * np.pi * (round(rng.uniform(0.08, 0.25) * 48) / 48) * t + rng.uniform(0, 6.28))
        mix += v * env * slow ** 2
    mix = fft_filter(mix, 150, 2600)
    return mix / np.abs(mix).max()

# ---------- ogień ----------
def fire():
    rumble = fft_filter(rng.normal(0, 1, N), 40, 220) * 0.6
    cr = np.zeros(N)
    t_ir = np.arange(int(SR * 0.04)) / SR
    for _ in range(int(48 * 9)):
        st = int(rng.integers(0, N))
        a = rng.uniform(0.15, 1.0) ** 2
        tau = rng.uniform(0.002, 0.012)
        burst = rng.normal(0, 1, len(t_ir)) * np.exp(-t_ir / tau) * a
        circ_add(cr, st, burst)
    cr = fft_filter(cr, 1200, 9000)
    out = rumble / np.abs(rumble).max() * 0.5 + cr / np.abs(cr).max()
    return out / np.abs(out).max()

# ---------- kufle i drewno ----------
def mugs():
    out = np.zeros(N)
    for _ in range(7):
        st = int(rng.integers(0, N)); f0 = rng.uniform(1900, 3400)
        d = np.arange(int(SR * 0.5)) / SR
        s = sum(a * np.sin(2 * np.pi * f0 * r * d) * np.exp(-d / tau)
                for r, a, tau in [(1, 1, 0.09), (2.76, 0.5, 0.05), (5.4, 0.25, 0.025)])
        circ_add(out, st, s * rng.uniform(0.4, 1.0))
    for _ in range(4):   # stukot drewna
        st = int(rng.integers(0, N)); f0 = rng.uniform(130, 220)
        d = np.arange(int(SR * 0.18)) / SR
        circ_add(out, st, np.sin(2 * np.pi * f0 * d) * np.exp(-d / 0.03) * rng.uniform(0.5, 1.0))
    return out / np.abs(out).max()

def rms(x): return np.sqrt(np.mean(x ** 2))

def main(path):
    m = lute(); a = murmur(); f = fire(); g = mugs()
    mix = m / rms(m) * 0.060 + a / rms(a) * 0.030 + f / rms(f) * 0.012 + g / rms(g) * 0.010
    peak = np.abs(mix).max(); mix *= 0.80 / peak
    print(f"RMS {20*np.log10(rms(mix)):.1f} dBFS, peak {20*np.log10(np.abs(mix).max()):.1f} dBFS, "
          f"szew: |x[0]-x[-1]|={abs(mix[0]-mix[-1]):.5f} (typowy krok {np.abs(np.diff(mix)).mean():.5f})")
    pcm = (mix * 32767).astype("<i2")
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())

if __name__ == "__main__":
    main(sys.argv[1])
