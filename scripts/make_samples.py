"""Generates painterly placeholder works into public/samples. Real photos replace these from the admin."""
import base64, io, json, math, random, colorsys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

random.seed(11); np.random.seed(11)
OUT = 'public/samples'

def rgb(h): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))
def jitter(c, a=14): return tuple(max(0, min(255, v + random.randint(-a, a))) for v in c)

def stroke_mask(size, vertical=True):
    w, h = size
    m = Image.new('L', size, 0); d = ImageDraw.Draw(m)
    bw = random.uniform(.07, .22) * (w if vertical else h)
    if vertical:
        x0 = random.uniform(-.05, 1.0) * w; y0 = random.uniform(-.1, .8) * h
        x1 = x0 + random.uniform(-.12, .12) * w; y1 = y0 + random.uniform(.25, .75) * h
    else:
        x0 = random.uniform(-.1, .7) * w; y0 = random.uniform(0, 1.0) * h
        x1 = x0 + random.uniform(.25, .8) * w; y1 = y0 + random.uniform(-.1, .1) * h
    d.line([(x0, y0), (x1, y1)], fill=255, width=int(bw))
    for (x, y) in ((x0, y0), (x1, y1)):
        r = bw / 2; d.ellipse([x - r, y - r, x + r, y + r], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(random.uniform(2, 7)))
    a = np.asarray(m).astype(np.float32) / 255
    # bristle streaks run along the stroke direction
    n = np.random.rand(1, w) if vertical else np.random.rand(h, 1)
    n = np.convolve(n.ravel(), np.ones(3) / 3, 'same').reshape(n.shape)
    streak = 0.78 + 0.22 * (n - n.min()) / (np.ptp(n) + 1e-6)
    return a * streak

def leaf(img, n, w, h):
    d = ImageDraw.Draw(img, 'RGBA')
    for _ in range(n):
        cx, cy = random.uniform(.12, .88) * w, random.uniform(.12, .88) * h
        s = random.uniform(.025, .07) * w
        pts = [(cx + math.cos(a) * s * random.uniform(.5, 1.2), cy + math.sin(a) * s * random.uniform(.4, 1.1))
               for a in np.linspace(0, 2 * math.pi, 9)[:-1]]
        base = random.choice([(184, 150, 63), (201, 169, 84), (158, 126, 48)])
        d.polygon(pts, fill=base + (235,))
        d.line(pts + [pts[0]], fill=(236, 214, 140, 160), width=max(1, int(w * .002)))

def paint(name, size, base, palette, strokes, leafn=0, vertical_bias=.7):
    w, h = size
    img = np.full((h, w, 3), rgb(base), dtype=np.float32)
    for i in range(strokes):
        col = np.array(jitter(rgb(random.choice(palette)), 18), dtype=np.float32)
        m = stroke_mask(size, vertical=random.random() < vertical_bias)
        alpha = m[..., None] * random.uniform(.55, .95)
        img = img * (1 - alpha) + col * alpha
        if i % 5 == 4:  # a thin scrape back to the underlayer, like erasing and re-entering
            e = stroke_mask(size, vertical=random.random() < vertical_bias)[..., None] * .35
            img = img * (1 - e) + np.array(rgb(base), dtype=np.float32) * e
    pil = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
    if leafn: leaf(pil, leafn, w, h)
    arr = np.asarray(pil).astype(np.float32)
    grain = np.random.normal(0, 5.5, (h, w, 1)); weave = np.random.normal(0, 2.2, (h, 1, 1)) + np.random.normal(0, 2.2, (1, w, 1))
    pil = Image.fromarray(np.clip(arr + grain + weave, 0, 255).astype(np.uint8))
    pil.save(f'{OUT}/{name}.jpg', quality=82, optimize=True, progressive=True)
    # metadata: blur placeholder + a colour that represents the work (weighted toward saturated cells)
    t = pil.resize((16, max(1, round(16 * h / w))), Image.LANCZOS)
    b = io.BytesIO(); t.save(b, 'JPEG', quality=50)
    s = pil.resize((6, 6), Image.BILINEAR); best, wsum, acc = None, 0, np.zeros(3)
    for px in np.asarray(s).reshape(-1, 3):
        _, sat, _ = colorsys.rgb_to_hsv(*(px / 255)); wt = 0.15 + sat
        acc += px * wt; wsum += wt
    c = (acc / wsum).astype(int)
    return {'w': w, 'h': h, 'blur': 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode(),
            'color': '#%02x%02x%02x' % tuple(c)}

meta = {}
meta['sample-1'] = paint('sample-1', (1280, 1600), '#e9b9cf', ['#c95b92', '#7aa9de', '#f6e3ea', '#9b6fc2', '#f0c3d6'], 22, leafn=0)
meta['sample-2'] = paint('sample-2', (1280, 1600), '#cfe4d6', ['#1f4aa8', '#2f8f7a', '#eef5d6', '#5d86c9', '#a9d2bd'], 24, leafn=5)
meta['sample-3'] = paint('sample-3', (1500, 1200), '#2a2630', ['#e9cfb2', '#7a58b8', '#e39a6c', '#4b3a6b', '#f1e3cc'], 20, leafn=3, vertical_bias=.3)
meta['sample-4'] = paint('sample-4', (1200, 1560), '#e9d9d3', ['#9a2f2a', '#5b4034', '#b8c1d6', '#d7a08a', '#7a1f25'], 22, leafn=0)
meta['sample-5'] = paint('sample-5', (1260, 1680), '#f1ecd2', ['#7fc4d6', '#3f87a0', '#b7d99a', '#e8c46e', '#dff0e6'], 22, leafn=2)
meta['sample-6'] = paint('sample-6', (1260, 1680), '#c9d6d2', ['#5a3a2c', '#9fb4a0', '#d9a77a', '#33463f', '#e8d9bf'], 24, leafn=6)
json.dump(meta, open(f'{OUT}/meta.json', 'w'))
print({k: (v['w'], v['h'], v['color']) for k, v in meta.items()})
