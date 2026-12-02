#!/usr/bin/env python3
"""
Run this after you add or remove photos:   python3 make-gallery.py

It does two things:
  1. Makes small, fast web copies of your photos in assets/web/<folder>/
     (your originals in assets/art/ are never changed).
  2. Writes gallery.js, the list of photos the website shows, in order.

The ORDER of photos is whatever is in gallery.js. To reorder, just move the
lines around in gallery.js. New photos get added at the end; deleted ones
are removed. Needs Pillow (pip3 install pillow).
"""
import json, os, re
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.abspath(__file__))
ART = os.path.join(ROOT, 'assets', 'art')
WEB = os.path.join(ROOT, 'assets', 'web')
OUT = os.path.join(ROOT, 'gallery.js')
MAX = 1600  # longest side, in pixels

# website folder -> the folders in assets/art/ its photos come from
FOLDERS = {
    'photography': ['photography'],
    'sketches': ['sketches', 'traditional-art'],
    'paints-pastels': ['paints-pastels'],
    'digital-art': ['digital-art'],
    'woodshop': ['woodshop'],
    'web-design': ['web-design'],
}
EXTS = ('.jpg', '.jpeg', '.png', '.webp', '.heic')


def web_copy(src, slug):
    name = re.sub(r'[^A-Za-z0-9._-]+', '-', os.path.splitext(os.path.basename(src))[0]).strip('-') + '.jpg'
    dst = os.path.join(WEB, slug, name)
    if not os.path.exists(dst) or os.path.getmtime(dst) < os.path.getmtime(src):
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        im = ImageOps.exif_transpose(Image.open(src))
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA')
            bg = Image.new('RGB', im.size, 'white')
            bg.paste(im, mask=im.split()[3])
            im = bg
        else:
            im = im.convert('RGB')
        im.thumbnail((MAX, MAX))
        im.save(dst, quality=80, optimize=True, progressive=True)
    with Image.open(dst) as im:
        return [name, im.width, im.height]


def old_order():
    try:
        txt = open(OUT, encoding='utf-8').read()
        return json.loads(txt[txt.index('{'):txt.rindex('}') + 1])
    except Exception:
        return {}


def main():
    prev = old_order()
    gallery = {}
    for slug, dirs in FOLDERS.items():
        items = {}
        for d in dirs:
            path = os.path.join(ART, d)
            if not os.path.isdir(path):
                continue
            for f in sorted(os.listdir(path)):
                if f.lower().endswith(EXTS) and not f.startswith('.'):
                    item = web_copy(os.path.join(path, f), slug)
                    items[item[0]] = item
        order = [n[0] for n in prev.get(slug, []) if n[0] in items]
        order += [n for n in items if n not in order]
        gallery[slug] = [items[n] for n in order]
        # tidy up web copies whose original was deleted
        wdir = os.path.join(WEB, slug)
        if os.path.isdir(wdir):
            for f in os.listdir(wdir):
                if f not in items:
                    os.remove(os.path.join(wdir, f))
        print(f'{slug:16} {len(gallery[slug])} photos')

    lines = ['// Made by make-gallery.py. Reorder photos by moving lines around.',
             '// Each line: [file in assets/web/<folder>/, width, height]. The first photo is the folder cover.',
             'window.GALLERY = {']
    for slug, items in gallery.items():
        lines.append(f'  "{slug}": [')
        lines += [f'    {json.dumps(i)},' for i in items]
        if items:
            lines[-1] = lines[-1].rstrip(',')
        lines.append('  ],')
    lines[-1] = '  ]'
    lines.append('};')
    open(OUT, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('wrote gallery.js')


if __name__ == '__main__':
    main()
