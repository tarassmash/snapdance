#!/usr/bin/env python3
"""Store screenshots with keyword captions: shots_src/<locale>/N.jpg + captions.json -> <out>/<locale>/N.jpg"""
import json, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).parent
W, H, TOP = 1320, 2868, 560
ORDER = [2, 1, 3, 4]          # the examples screen goes first: it shows the result
BG, ACCENT = (11, 11, 15), (198, 255, 62)

def font(style, size):
    path = Path("/usr/share/fonts/truetype/google-fonts/ofl/firasans") / f"FiraSans-{style}.ttf"
    return ImageFont.truetype(str(path), size)

def wrap(d, text, f, width):
    lines = [""]
    for word in text.split():
        t = (lines[-1] + " " + word).strip()
        if d.textlength(t, font=f) <= width or not lines[-1]: lines[-1] = t
        else: lines.append(word)
    return lines

def fit(d, text, style, size, width, max_lines):
    while True:
        f = font(style, size); lines = wrap(d, text, f, width)
        if len(lines) <= max_lines and all(d.textlength(l, font=f) <= width for l in lines): return f, lines
        size -= 4

def frame(src, title, sub):
    im = Image.new("RGB", (W, H), BG); d = ImageDraw.Draw(im)
    tf, tl = fit(d, title, "ExtraBold", 138, W - 120, 1)
    sf, sl = fit(d, sub, "SemiBold", 64, W - 160, 2)
    y = 120
    d.text((W / 2, y), tl[0], font=tf, fill=ACCENT, anchor="ma"); y += 190
    for l in sl:
        d.text((W / 2, y), l, font=sf, fill=(255, 255, 255), anchor="ma"); y += 80
    shot = Image.open(src).convert("RGB")
    sw = 1100; shot = shot.resize((sw, round(shot.height * sw / shot.width)), Image.LANCZOS)
    mask = Image.new("L", shot.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, sw - 1, shot.height - 1], 110, fill=255)
    x = (W - sw) // 2
    d.rounded_rectangle([x - 12, TOP - 12, x + sw + 11, TOP + shot.height + 11], 122, fill=(52, 52, 62))
    im.paste(shot, (x, TOP), mask)
    return im

def main(out):
    for loc, caps in json.loads((HERE / "captions.json").read_text()).items():
        (out / loc).mkdir(parents=True, exist_ok=True)
        for n, (src, (title, sub)) in enumerate(zip(ORDER, caps), 1):
            frame(HERE / "shots_src" / loc / f"{src}.jpg", title, sub).save(out / loc / f"{n}.jpg", quality=93, subsampling=0)

if __name__ == "__main__":
    main(Path(sys.argv[1] if len(sys.argv) > 1 else HERE / "store_shots"))
