#!/usr/bin/env python3
"""Wycina animację figurki z filmu (zielone tło) do zapętlonego, przezroczystego WebP.

Użycie:
  python3 scripts/make-figure-anim.py <id> <film.mp4> [--cell R,C] [--fps 12] [--height 300]
Film z jedną figurką: bez --cell. Film z sześcioma (siatka 3x2: wilk, gryf, niedźwiedź / kot, żmija, mantikora): --cell 0,1 itd.
Wynik: img/pawns/anim/<id>.webp (podmiana jednej figurki = jedno wywołanie).
"""
import argparse, subprocess, sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ap = argparse.ArgumentParser()
ap.add_argument("id"); ap.add_argument("video")
ap.add_argument("--cell"); ap.add_argument("--fps", type=int, default=12)
ap.add_argument("--height", type=int, default=340); ap.add_argument("--fade", type=float, default=0.5)
ap.add_argument("--soft", action="store_true", help="film z jedną figurką: tło ze zmiennym cieniem podłogi i rozmyciem ruchu miecza")
ap.add_argument("--fx", action="store_true", help="z efektami (dym, fala uderzeniowa): bez przycinania kadru, tło z klatki 0, półprzezroczystość zachowana")
ap.add_argument("--neutral", action="store_true", help="wyrównaj zielonkawy odcień szarej figurki (odbite światło tła)")
ap.add_argument("--quality", type=int, default=70)
A = ap.parse_args()
if A.fx: A.soft = True

W, H = 1280, 720
raw = subprocess.run(["ffmpeg","-v","error","-i",A.video,"-an","-vf",f"scale={W}:{H}","-pix_fmt","rgb24","-f","rawvideo","-"],
                     capture_output=True, check=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3)
# 6 figur: stałe okna komórek (figury mieszczą się w nich z zapasem)
XS = [(0,400),(400,780),(780,1280)]; YS = [(0,350),(350,720)]
if A.cell:
    r, c = map(int, A.cell.split(","))
    fr = fr[:, YS[r][0]:YS[r][1], XS[c][0]:XS[c][1]]
step = max(1, round(24 / A.fps))
fr = fr[::step]
FR0 = fr[0]
bg = np.median(fr[0][:8, :8].reshape(-1, 3), axis=0)  # kolor tła z rogu

BGREF = None

GAIN = None

def neutralize(fg, al):
    # szara figurka dostaje zielonkawy odcień od tła; mało nasycone piksele przesuwamy do szarości
    global GAIN
    mx, mn = fg.max(-1), fg.min(-1)
    sat = (mx - mn) / np.maximum(mx, 1)
    if GAIN is None:
        sel = (al > 0.95) & (sat < 0.25)
        m = fg[sel].mean(0)
        GAIN = m.mean() / m
        print("korekta barwy", GAIN.round(3))
    w = np.clip(1 - sat * 3, 0, 1)[..., None]
    return np.clip(fg * (1 + (GAIN - 1) * w), 0, 255)

def key_soft(f):
    global BGREF
    # tło szacowane osobno dla każdego wiersza z lewego/prawego brzegu; rozmyty miecz = mieszanka szarości z zielenią
    f = f.astype(np.float32)
    edge = np.concatenate([f[:, :40], f[:, -40:]], axis=1)
    if A.fx:                                            # efekty dotykają brzegów kadru: tło z klatki 0
        if BGREF is None:
            e0 = np.concatenate([FR0[:, :40], FR0[:, -40:]], axis=1).astype(np.float32)
            BGREF = ndi.uniform_filter1d(np.median(e0, axis=1), 15, axis=0)[:, None, :]
        bgc = BGREF
    else:
        bgc = np.median(edge, axis=1)                   # (H,3)
        bgc = ndi.uniform_filter1d(bgc, 15, axis=0)[:, None, :]
    if A.fx:   # ogień/iskry są pomarańczowe: zieleń mierzymy względem czerwieni, żeby mieszanka ognia z tłem nie wyszła oliwkowa
        wr, wb = 0.85, 0.15
        dbg = np.maximum(bgc[..., 1] - (wr * bgc[..., 0] + wb * bgc[..., 2]), 20)
        d = f[..., 1] - (wr * f[..., 0] + wb * f[..., 2])
    else:
        dbg = np.maximum(bgc[..., 1] - np.maximum(bgc[..., 0], bgc[..., 2]), 20)
        d = f[..., 1] - np.maximum(f[..., 0], f[..., 2])
    a = np.clip(1 - d / dbg, 0, 1)                      # udział figury w pikselu
    fg = (f - (1 - a[..., None]) * bgc) / np.maximum(a[..., None], 0.15)
    fg = np.clip(fg, 0, 255)
    g = np.minimum(fg[..., 1], (0.85 * fg[..., 0] + 0.15 * fg[..., 2] + 6 - 30 * (1 - a)) if A.fx else (np.maximum(fg[..., 0], fg[..., 2]) + 4))
    fg = np.stack([fg[..., 0], g, fg[..., 2]], -1)
    if A.fx:
        al = np.clip((a - 0.18) / 0.5, 0, 1)            # dym zostaje półprzezroczysty, szum tła (a<0.18) znika
        sm = ndi.gaussian_filter(al, 4)                 # rozlana, szara mgiełka po całym kadrze (zmiana oświetlenia) znika
        al = al * np.clip((sm - 0.10) / 0.15, 0, 1)
        h, w = al.shape                                 # miękkie krawędzie kadru wypalone w alfie
        ry = np.clip(np.minimum(np.arange(h), np.arange(h)[::-1]) / (0.12 * h), 0, 1)
        rx = np.clip(np.minimum(np.arange(w), np.arange(w)[::-1]) / (0.12 * w), 0, 1)
        al = al * (ry[:, None] * rx[None, :])
        if A.neutral:
            fg = neutralize(fg, al)
        return fg.astype(np.float32), al.astype(np.float32)
    al = np.clip((a - 0.25) / 0.55, 0, 1)               # cień podłogi (a<0.25) znika
    m = ndi.binary_dilation(al > 0.3, iterations=6)
    lab, n = ndi.label(m)
    if n > 1:
        sizes = ndi.sum(m, lab, range(1, n + 1))
        al = al * np.isin(lab, 1 + np.where(sizes >= 0.1 * sizes.max())[0])
    return fg.astype(np.float32), al.astype(np.float32)

def key(f):
    if A.soft:
        return key_soft(f)
    f = f.astype(np.int16)
    d = f[..., 1] - np.maximum(f[..., 0], f[..., 2])
    al = np.clip((52 - d) / 30.0, 0, 1)
    g = np.minimum(f[..., 1], np.maximum(f[..., 0], f[..., 2]))   # usunięcie zielonej obwódki
    # drobny brud w tle: zostaje tylko duże skupisko (figurka z mieczem), resztki znikają
    m = ndi.binary_dilation(al > 0.3, iterations=6)
    lab, n = ndi.label(m)
    if n > 1:
        sizes = ndi.sum(m, lab, range(1, n + 1))
        keep = np.isin(lab, 1 + np.where(sizes >= 0.1 * sizes.max())[0])
        al = al * keep
    return np.stack([f[..., 0], g, f[..., 2]], -1).astype(np.float32), al.astype(np.float32)

K = [key(f) for f in fr]
# płynna pętla: końcówka rozpływa się w początek
n = len(K); N = max(2, int(A.fade * 24 / step))
L = n - N
out = []
for i in range(L):
    if i < N:   # początek pętli wyłania się z końcówki filmu
        t = (i + 1) / (N + 1)
        ca, aa = K[L + i]; cb, ab = K[i]
        al = aa * (1 - t) + ab * t
        col = (ca * aa[..., None] * (1 - t) + cb * ab[..., None] * t) / np.maximum(al[..., None], 1e-3)
        out.append((col, al))
    else:
        out.append(K[i])
# wspólne kadrowanie
amax = np.max([o[1] for o in out], axis=0) > 0.1
ys, xs = np.where(amax); pad = 4
y0, y1, x0, x1 = max(0, ys.min()-pad), ys.max()+pad, max(0, xs.min()-pad), xs.max()+pad
if A.fx:
    y0, y1, x0, x1 = 0, fr.shape[1], 0, fr.shape[2]   # pełny kadr, nic nie ucinamy
sc = A.height / (y1 - y0)
imgs = []
for col, al in out:
    rgba = np.dstack([np.clip(col, 0, 255), al * 255]).astype(np.uint8)[y0:y1, x0:x1]
    im = Image.fromarray(rgba, "RGBA")
    im = im.resize((round(im.width * sc), round(im.height * sc)), Image.LANCZOS)
    imgs.append(im)
dst = os.path.join(os.path.dirname(__file__), "..", "img", "pawns", "anim", A.id + ".webp")
imgs[0].save(dst, save_all=True, append_images=imgs[1:], duration=round(1000 * step / 24), loop=0,
             lossless=False, quality=A.quality, alpha_quality=(65 if A.fx else 80), method=4)
print(A.id, len(imgs), "klatek", imgs[0].size, os.path.getsize(dst) // 1024, "KB")
