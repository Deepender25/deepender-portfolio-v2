"""Draws public/resume.pdf as the picture the resume page shows, and notes where its links are.

Run it after replacing the PDF:  python scripts/resume-image.py   (needs pypdfium2, pypdf and Pillow)
"""
import hashlib
import json
from pathlib import Path

import pypdf
import pypdfium2
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / 'public/resume.pdf'
WIDTH = 1680

pages = pypdf.PdfReader(PDF).pages
if len(pages) != 1:
    raise SystemExit(f'The resume page shows one sheet, but the PDF has {len(pages)} pages.')

box = pages[0].mediabox
w, h = float(box.width), float(box.height)
page = pypdfium2.PdfDocument(str(PDF))[0]
# Drawn large and scaled down: at the final size the letters would land on whole pixels, unevenly spaced
large = page.render(scale=WIDTH * 4 / w).to_pil().convert('RGB')
image = large.resize((WIDTH, round(WIDTH * h / w)), Image.LANCZOS)
image.save(ROOT / 'public/images/resume.webp', quality=88, method=6)

links = []
for ref in pages[0].get('/Annots') or []:
    note = ref.get_object()
    url = (note.get('/A') or {}).get('/URI')
    if url:
        x0, y0, x1, y1 = (float(v) for v in note['/Rect'])
        # Left, top, width and height in percent of the sheet
        links.append({'url': str(url), 'box': [round(v, 2) for v in (x0 / w * 100, (h - y1) / h * 100, (x1 - x0) / w * 100, (y1 - y0) / h * 100)]})

data = {'version': hashlib.sha256(PDF.read_bytes()).hexdigest()[:8], 'width': image.width, 'height': image.height, 'links': links}
(ROOT / 'src/data/resume.json').write_text(json.dumps(data, indent=2) + '\n', encoding='utf-8')
print(image.size, len(links), 'links')
