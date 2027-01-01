#!/usr/bin/env python3
"""Картинки предпросмотра ссылки site/og/<язык>.png 1200x630 из настоящих снимков программы."""
import pathlib
import re

from PIL import Image, ImageDraw, ImageFont

root = pathlib.Path(__file__).resolve().parent.parent
content = (root / 'site-src/content.mjs').read_text('utf-8')
lines = re.findall(r"^    og: '(.*)',$", content, re.M)
font = lambda size, bold=True: ImageFont.truetype(f"/usr/share/fonts/truetype/dejavu/DejaVuSans{'-Bold' if bold else ''}.ttf", size)
(root / 'site/og').mkdir(exist_ok=True)
for lang, line in zip(('da', 'en', 'uk', 'ru'), lines):
    card = Image.new('RGB', (1200, 630), '#111b26')
    draw = ImageDraw.Draw(card)
    icon = Image.open(root / 'site/icon.png').convert('RGBA').resize((88, 88))
    card.paste(icon, (72, 72), icon)
    draw.text((184, 86), 'Velimit', font=font(54), fill='#ffffff')
    words, rows = line.split(), ['']
    for word in words:
        longer = f'{rows[-1]} {word}'.strip()
        if draw.textlength(longer, font=font(56)) > 680 and rows[-1]:
            rows.append(word)
        else:
            rows[-1] = longer
    for i, row in enumerate(rows):
        draw.text((72, 230 + i * 76), row, font=font(56), fill='#ffffff')
    draw.text((72, 520), 'velimit.zgodia.dk  ·  Android', font=font(30, False), fill='#68e5c2')
    shot = Image.open(root / f'site/img/main-{lang}.webp').convert('RGB')
    shot = shot.resize((360, round(shot.height * 360 / shot.width)))
    card.paste(shot, (780, 50))
    draw.rounded_rectangle((774, 44, 1146, 680), radius=26, outline='#33485a', width=6)
    card.convert('P', palette=Image.ADAPTIVE, colors=256).save(root / f'site/og/{lang}.png', optimize=True)
