"""python3 pack.py <folder of renders> <site/public/shoes>
Fades the shadows out before the picture ends, then saves webp. Shoes on the board become one strip of turns."""
import sys, glob, os, re
from multiprocessing import Pool
from PIL import Image, ImageDraw, ImageFilter, ImageChops
src, out = sys.argv[1:]
os.makedirs(out, exist_ok=True)


def soft(im, top=True):
    w, h = im.size; m = round(w * .07)
    fade = Image.new('L', (w, h), 0)
    ImageDraw.Draw(fade).rectangle((m, m if top else -m * 4, w - m, h - m), fill=255)
    fade = fade.filter(ImageFilter.GaussianBlur(m * .42))
    a = im.getchannel('A')
    a = a.point(lambda v: v if v > 235 else max(0, int((v - 26) * 1.12)))  # no faint grey haze round the shadow
    solid = a.point(lambda v: 255 if v > 235 else 0)  # the thing itself is never faded, only its shadow
    im.putalpha(ImageChops.multiply(a, ImageChops.lighter(fade, solid)))
    return im


def one(job):
    name, files = job
    pics = [soft(Image.open(f).convert('RGBA'), not name.startswith('leg-')) for f in files]
    w, h = pics[0].size; strip = Image.new('RGBA', (w * len(pics), h))
    for i, p in enumerate(pics): strip.paste(p, (i * w, 0))
    if len(pics) > 1: strip = strip.resize((len(pics) * 500, 400), Image.LANCZOS)
    strip.save(f'{out}/{name}.webp', quality=78, alpha_quality=80, method=4)


if __name__ == '__main__':
    jobs = {}
    for f in sorted(glob.glob(src + '/*.png')):
        name = os.path.basename(f)[:-4]
        jobs.setdefault(re.sub(r'-\d+$', '', name) if name.startswith('peg-') else name, []).append(f)
    with Pool(4) as pool: pool.map(one, jobs.items())
