"""Puts the latest Edge Drop and RareSites numbers into public/resume.pdf, then redraws the resume page's picture.

Edge Drop's stars and installer downloads come from GitHub, the number of RareSites designs from its sitemap. The Microsoft Store has no public count, so its number is
"storeInstalls" in scripts/resume/numbers.json, changed by hand. .github/workflows/resume-numbers.yml runs this daily.

    python scripts/resume-numbers.py            (needs pypdfium2, pypdf and Pillow)
    python scripts/resume-numbers.py --force    (after replacing the PDFs in scripts/resume)

The PDFs are the same resume exported from Word, with room for 3 or 4 star digits and 2 or 3 RareSites digits. Only
digits are swapped: they all have the same width, and the numbers printed in those PDFs keep every digit in the embedded fonts.
"""
import json
import os
import re
import runpy
import sys
import urllib.request
from pathlib import Path

import pypdf
from pypdf.generic import NameObject, StreamObject

ROOT = Path(__file__).resolve().parent.parent
HERE = ROOT / 'scripts/resume'
NUMBERS = HERE / 'numbers.json'
REPO = 'https://api.github.com/repos/Deepender25/Edge-Drop'
SITEMAP = 'https://www.raresites.app/sitemap-0.xml'


def fetch(url, headers=()):
    request = urllib.request.Request(url, headers={'User-Agent': 'resume-numbers', **dict(headers)})
    with urllib.request.urlopen(request, timeout=30) as reply:
        return reply.read()


def github(url):
    headers = {'Accept': 'application/vnd.github+json'}
    if os.environ.get('GITHUB_TOKEN'):
        headers['Authorization'] = f"Bearer {os.environ['GITHUB_TOKEN']}"
    return json.loads(fetch(url, headers))


def latest(store):
    stars, installers, page = github(REPO)['stargazers_count'], 0, 1
    while releases := github(f'{REPO}/releases?per_page=100&page={page}'):
        # Installers only: latest.yml is fetched every time the app looks for an update
        installers += sum(a['download_count'] for r in releases for a in r['assets'] if a['name'].endswith('.exe'))
        page += 1
    sites = len(set(re.findall(r'<loc>[^<]*/designs/([^/<]+)/?</loc>', fetch(SITEMAP).decode())))
    print(f'{stars} stars, {installers} installer downloads, {store} from the Store, {sites} RareSites designs')
    # Rounded down, so the "+" after them is always true
    return stars - stars % (10 if stars < 1000 else 100), (installers + store) // 1000 * 1000, sites // 5 * 5


def glyphs(page, data):
    """Every character on the page with the place of its code in the content stream."""
    maps = {}
    for name, font in page['/Resources']['/Font'].items():
        font = font.get_object()
        if font['/Subtype'] == '/Type0':
            cmap, table = font['/ToUnicode'].get_data().decode('latin1'), {}
            for block in re.findall(r'beginbfchar(.*?)endbfchar', cmap, re.S):
                table.update({a.upper(): chr(int(b, 16)) for a, b in re.findall(r'<(\w{4})>\s*<(\w{4})>', block)})
            for block in re.findall(r'beginbfrange(.*?)endbfrange', cmap, re.S):
                for a, b, c in re.findall(r'<(\w{4})>\s*<(\w{4})>\s*<(\w{4})>', re.sub(r'<\w{4}>\s*<\w{4}>\s*\[.*?\]', '', block, flags=re.S)):
                    table.update({f'{int(a, 16) + i:04X}': chr(int(c, 16) + i) for i in range(int(b, 16) - int(a, 16) + 1)})
                for a, _, row in re.findall(r'<(\w{4})>\s*<(\w{4})>\s*\[(.*?)\]', block, re.S):
                    table.update({f'{int(a, 16) + i:04X}': chr(int(c, 16)) for i, c in enumerate(re.findall(r'<(\w{4})>', row))})
            maps[name] = table
    font, found = None, []
    for m in re.finditer(r'(/F\d+) [\d.]+ Tf|<([0-9A-Fa-f]+)>|\(((?:\\.|[^\\)])*)\)', data):
        if m[1]:
            font = m[1]
        elif m[2] and font in maps:
            found += [(maps[font].get(m[2][i:i + 4].upper(), '?'), m.start(2) + i, font) for i in range(0, len(m[2]), 4)]
        elif m[3]:
            found += [(ch, None, font) for ch in m[3]]
    return found, {name: {ch: code for code, ch in table.items()} for name, table in maps.items()}


def stamp(stars, downloads, sites):
    source = HERE / f'stars-{len(str(stars))}-sites-{len(str(sites))}.pdf'
    if not source.exists() or not 10_000 <= downloads < 100_000:
        raise SystemExit(f'No room on the page for {stars} stars, {downloads} downloads and {sites} sites: export a new PDF for that size.')
    writer = pypdf.PdfWriter(clone_from=source)
    page = writer.pages[0]
    data = page.get_contents().get_data().decode('latin1')
    found, codes = glyphs(page, data)
    text, out = ''.join(ch for ch, _, _ in found).replace('\xa0', ' '), list(data)
    for pattern, number in ((r'([\d,]+)\+ (?:GitHub )?stars', f'{stars:,}'), (r'([\d,]+)\+ downloads', f'{downloads:,}'),
                            (r'(\d+)\+ animated websites', str(sites))):
        places = list(re.finditer(pattern, text))
        if len(places) != 2 or any(len(p[1]) != len(number) for p in places):
            raise SystemExit(f'{source.name}: expected the number twice, found {[p[0] for p in places]}')
        for p in places:
            for (_, at, font), ch in zip(found[p.start(1):p.end(1)], number):
                out[at:at + 4] = codes[font][ch]
    stream = StreamObject()
    stream.set_data(''.join(out).encode('latin1'))
    page[NameObject('/Contents')] = writer._add_object(stream.flate_encode())
    writer.add_metadata({'/Title': 'Deepender Yadav - Resume', '/Author': 'Deepender Yadav'})
    writer.compress_identical_objects(remove_unreferenced=True)
    writer.write(ROOT / 'public/resume.pdf')


now = json.loads(NUMBERS.read_text(encoding='utf-8'))
new = dict(zip(('stars', 'downloads', 'sites'), latest(now['storeInstalls'])))
# A lower count means something was deleted or a few stars were taken back: what the page says stays
new = {key: max(value, now[key]) for key, value in new.items()}
if new == {key: now[key] for key in new} and '--force' not in sys.argv:
    print('Nothing to change')
    raise SystemExit

stamp(**new)
runpy.run_path(str(ROOT / 'scripts/resume-image.py'))
NUMBERS.write_text(json.dumps({**now, **new}, indent=2) + '\n', encoding='utf-8')
print('The resume now says', ', '.join(f'{value:,}+ {key}' for key, value in new.items()))
