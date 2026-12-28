# share images (1200x630 jpg) for link previews: one per project from its cover, plus the home card.
# jpg rather than webp because whatsapp and linkedin previews don't reliably show webp.
# usage (from the repo root): python3 -I scripts/og.py
import re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/og'
W, H = 1200, 630
FONT = '/usr/share/fonts/opentype/inter/Inter-{}.otf'


def covers():
    # slug -> cover file, read from content/projects.js so the two never drift apart
    src = (ROOT / 'src/content/projects.js').read_text()
    imports = dict(re.findall(r"import (\w+) from '@/assets/(projects/[^']+)';", src))
    pairs = re.findall(r"slug: '([^']+)'.*?cover: (\w+),", src, re.S)
    return [(slug, ROOT / 'src/assets' / imports[name]) for slug, name in pairs]


def fill(im, w, h, anchor_y=0.4):
    # cover-crop to w x h, biased towards the upper part for portrait shots
    scale = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    left = (im.width - w) // 2
    top = round((im.height - h) * anchor_y)
    return im.crop((left, top, left + w, top + h))


def home(items):
    card = Image.new('RGB', (W, H), 'white')
    draw = ImageDraw.Draw(card)
    small = ImageFont.truetype(FONT.format('Regular'), 22)
    big = ImageFont.truetype(FONT.format('Medium'), 64)
    draw.text((56, 48), 'Ashutosh Kumar', font=small, fill='black')
    draw.text((56, 80), 'Creative Director & Art Director — New Delhi', font=small, fill='#6f6f6f')
    lines = ['Directing', 'Brands,', 'Campaigns', '& Culture.']
    y = 196
    for line in lines:
        if line.startswith('&'):
            x = 56 + draw.textlength('& ', font=big)
            w = draw.textlength('Culture', font=big)
            draw.rectangle((x - 4, y + 14, x + w + 4, y + 70), fill='#c6f432')
        draw.text((56, y), line, font=big, fill='black')
        y += 76
    # five covers stacked on the right, two columns
    col_w, gap = 236, 8
    tiles = [Image.open(p).convert('RGB') for _, p in items[:6]]
    for i, tile in enumerate(tiles):
        x = W - 56 - (2 - i % 2) * col_w - (1 - i % 2) * gap
        y0 = 48 + (i // 2) * (172 + gap)
        card.paste(fill(tile, col_w, 172), (x, y0))
    card.save(OUT / 'home.jpg', quality=86, optimize=False)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    items = covers()
    for slug, path in items:
        fill(Image.open(path).convert('RGB'), W, H).save(OUT / f'{slug}.jpg', quality=84)
    home(items)
    print(f'{len(items) + 1} share images in {OUT}')


main()
