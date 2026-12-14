import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

SRC = Path('/downloads/shots')
OUT = Path('/downloads/wahub/img')
OUT.mkdir(parents=True, exist_ok=True)

TW, TH = 480, 300          # card banner (16:10)
HW = 430                   # detail hero width (portrait shots keep aspect)

CROP = {'souqi':0.0,'boo':0.22,'waddah':0.13,'library':0.12,'livetools':0.08,'wastudio':0.06,
        'raqmi':0.12,'city':0.33,'sohar':0.30,'sada':0.26,'ajel':0.18,'gameshub':0.04,
        'shadowclash':0.10,'mirage':0.0,'starraid':0,'lumi':0,'vision':0,'hub':0.0}

def fit_crop(im, tw, th, frac=0.18):
    im = im.convert('RGB')
    w, h = im.size
    target = tw / th
    if w / h > target:            # too wide -> crop sides
        nw = int(h * target); x = (w - nw) // 2
        im = im.crop((x, 0, x + nw, h))
    else:                          # too tall -> crop from the top area
        nh = int(w / target); y = min(int(h * frac), h - nh)
        im = im.crop((0, y, w, y + nh))
    return im.resize((tw, th), Image.LANCZOS)

def save_webp(im, path, q):
    im.save(path, 'WEBP', quality=q, method=6)

def poster(name, accent, sub, out):
    W, H = 720, 450
    im = Image.new('RGB', (W, H), (11, 9, 6))
    d = ImageDraw.Draw(im)
    a = tuple(int(accent[i:i+2], 16) for i in (1, 3, 5))
    for y in range(H):
        t = y / H
        c = tuple(int(11 + (a[j] - 11) * (0.42 - 0.34 * t)) for j in range(3))
        d.line([(0, y), (W, y)], fill=c)
    for r in range(240, 0, -6):
        alpha = int(26 * (1 - r / 240))
        d.ellipse([W - 120 - r, -60 - r, W - 120 + r, -60 + r],
                  outline=(a[0], a[1], a[2]), width=1)
    f1 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 44)
    f2 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 17)
    bb = d.textbbox((0, 0), name, font=f1)
    d.text(((W - (bb[2] - bb[0])) / 2 - bb[0], H / 2 - 40), name, font=f1, fill=(251, 241, 223))
    bb2 = d.textbbox((0, 0), sub, font=f2)
    d.text(((W - (bb2[2] - bb2[0])) / 2 - bb2[0], H / 2 + 18), sub, font=f2, fill=(190, 178, 160))
    save_webp(im.resize((TW, TH), Image.LANCZOS), OUT / out, 70)
    save_webp(im, OUT / out.replace('-t.webp', '-h.webp'), 60)

def main():
    shots = {p.stem: p for p in SRC.glob('*.png')}
    jpgs = {p.stem: p for p in SRC.glob('*.jpg')}
    total = 0
    rows = []
    for key, p in sorted({**shots, **jpgs}.items()):
        im = Image.open(p)
        thumb = fit_crop(im, TW, TH, CROP.get(key, 0.18))
        tp = OUT / f'{key}-t.webp'
        save_webp(thumb, tp, 56)
        # hero: full screenshot, narrow, hard-compressed
        w, h = im.size
        hero = im.convert('RGB')
        if h > w:                      # portrait: keep full screen
            hero = hero.resize((HW, int(HW * h / w)), Image.LANCZOS)
        else:                          # landscape: crop to 4:3-ish
            hero = fit_crop(im, 720, 480).resize((720, 480), Image.LANCZOS)
        hp = OUT / f'{key}-h.webp'
        save_webp(hero, hp, 50)
        total += tp.stat().st_size + hp.stat().st_size
        rows.append((key, tp.stat().st_size, hp.stat().st_size, im.size))

    for name, accent, sub, out in [
        ('STAR RAID', '#4F8CFF', '2D space shooter · Android', 'starraid-t.webp'),
        ('LUMI', '#A78BFA', 'Phone assistant · Android', 'lumi-t.webp'),
        ('WA VISION', '#38BDF8', 'AR glasses · Android', 'vision-t.webp'),
    ]:
        poster(name, accent, sub, out)
        total += (OUT / out).stat().st_size

    for r in rows:
        print('%-12s thumb %5d  hero %5d  src %s' % r)
    print('TOTAL KB', round(total / 1024))

main()
