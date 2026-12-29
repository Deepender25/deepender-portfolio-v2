"""Draws the favicon and app icons from the avatar sticker: my face on a yellow tile. Needs Pillow."""
from pathlib import Path

from PIL import Image, ImageDraw

PUBLIC = Path(__file__).parent.parent / 'public'
FACE = Image.open(PUBLIC / 'images/stickers/avatar.webp').convert('RGBA').crop((45, 0, 415, 370))


def tile(size, corner=0.22):
    big = max(size * 4, 512)
    icon = Image.new('RGBA', (big, big), '#ffc02e')
    icon.alpha_composite(FACE.resize((big, big), Image.LANCZOS))
    mask = Image.new('L', (big, big))
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, big - 1, big - 1), big * corner, fill=255)
    icon.putalpha(mask)
    return icon.resize((size, size), Image.LANCZOS)


for size in (32, 192, 512):
    tile(size).save(PUBLIC / f'icons/icon-{size}.png', optimize=True)
# iOS rounds the corners itself
tile(180, 0).convert('RGB').save(PUBLIC / 'icons/apple-touch-icon.png', optimize=True)
tile(48).save(PUBLIC / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)], append_images=[tile(16), tile(32)])
