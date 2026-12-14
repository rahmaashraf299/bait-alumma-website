"""Pixel comparison of the captures made by capture.mjs. Writes a side-by-side + diff image per state and prints a table.
Usage: python3 tests/visual/diff.py [dir]   (needs Pillow)"""
import sys, os, glob
from PIL import Image, ImageChops
d = sys.argv[1] if len(sys.argv) > 1 else 'tests/visual/output'
rows = []
for a in sorted(glob.glob(f'{d}/*-artifact.png')):
    s = a.replace('-artifact.png', '-site.png')
    if not os.path.exists(s): continue
    A, S = Image.open(a).convert('RGB'), Image.open(s).convert('RGB')
    w, h = min(A.width, S.width), min(A.height, S.height)
    A2, S2 = A.crop((0, 0, w, h)), S.crop((0, 0, w, h))
    diff = ImageChops.difference(A2, S2).convert('L').point(lambda v: 255 if v > 24 else 0)
    pct = 100 * sum(diff.histogram()[255:]) / (w * h)
    sheet = Image.new('RGB', (w * 3, h), 'black')
    sheet.paste(A2, (0, 0)); sheet.paste(S2, (w, 0)); sheet.paste(Image.merge('RGB', (diff, diff.point(lambda v: 0), diff.point(lambda v: 0))), (2 * w, 0))
    sheet.save(a.replace('-artifact.png', '-compare.png'))
    rows.append((os.path.basename(a).replace('-artifact.png', ''), f'{A.width}x{A.height}', f'{S.width}x{S.height}', f'{pct:.1f}%'))
print('| state-viewport | artifact | site | pixels differing (>10% channel delta) |\n|---|---|---|---|')
for r in rows: print('| ' + ' | '.join(r) + ' |')
