"""Makes the light web versions of the mascot stickers: `python scripts/me-stickers.py` (needs Pillow and numpy)."""
from pathlib import Path
import json
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
ONE, TWO = ROOT / 'mascots/stickers', ROOT / 'mascots/set-2/stickers'
OUT = ROOT / 'public/images/stickers/me'
OUT.mkdir(parents=True, exist_ok=True)
# longest side in px, about twice the size on the page
SIZES = {'meditating': 520, 'rocket': 320, 'campfire': 320, 'idea': 320, 'cat-hat': 360, 'peeking': 340, 'rubber-duck': 320, 'waving': 400, 'celebrating': 420,
         'sunglasses': 320, 'asleep': 300, 'headphones': 300, 'laptop': 300, 'noodles': 300, 'blanket': 300, 'hanging': 700}

def load(name):
    path = TWO / f'{name}.png'
    im = Image.open(path if path.exists() else ONE / f'{name}.png').convert('RGBA')
    return im.crop(im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox())

def save(im, name):
    im.save(OUT / f'{name}.webp', quality=86, method=6)
    print(name, im.size, (OUT / f'{name}.webp').stat().st_size // 1024, 'KB')

for name, size in SIZES.items():
    im = load(name)
    k = size / max(im.size)
    save(im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS), name)

# The one on the bar: its fists once more without the white edge, to lie in front of the bar (see Hanger.tsx)
edge = Image.open(TWO / 'hanging.png').convert('RGBA')
box = edge.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
im = Image.open(TWO / 'hanging-bare.png').convert('RGBA').crop(box)
k = 700 / max(im.size)
im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
im = im.crop((0, 0, im.width, 78))
im.paste((0, 0, 0, 0), (88, 53, 247, 78))  # the top of the hair
save(im, 'hanging-hands')

# The one on a hook: a round tab on top of the head with the brass ring in it
W, UP = 560, 104
im = load('coffee')
im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
box = (W, im.height + UP)
x, y = round(W * 0.47), 64
S = 3
shape = Image.new('L', (box[0] * S, box[1] * S))
shape.paste(im.getchannel('A').resize((W * S, im.height * S), Image.LANCZOS), (0, UP * S))
ImageDraw.Draw(shape).ellipse([(x - 62) * S, (y - 62) * S, (x + 62) * S, (y + 62) * S], fill=255)
ImageDraw.Draw(shape).rectangle([(x - 46) * S, y * S, (x + 46) * S, (UP + 20) * S], fill=255)
round_off = shape.filter(ImageFilter.GaussianBlur(9 * S)).point(lambda v: max(0, min(255, (v - 118) * 14)))
shape = Image.composite(Image.new('L', shape.size, 255), round_off, shape)
sheet = Image.new('RGBA', box, (252, 252, 250, 0))
sheet.putalpha(shape.resize(box, Image.LANCZOS))
layer = Image.new('RGBA', box)
layer.paste(im, (0, UP))
sheet.alpha_composite(layer)
hole = Image.new('L', (box[0] * S, box[1] * S), 255)
ImageDraw.Draw(hole).ellipse([(x - 27) * S, (y - 27) * S, (x + 27) * S, (y + 27) * S], fill=0)
hole = hole.resize(box, Image.LANCZOS)
sheet.putalpha(Image.composite(sheet.getchannel('A'), Image.new('L', box), hole))
ring = Image.open(ROOT / 'public/images/stickers/ring.webp').convert('RGBA')
sheet.alpha_composite(ring, (x - ring.width // 2, y - ring.height // 2))
save(sheet, 'coffee')
print('ring', x, y)
