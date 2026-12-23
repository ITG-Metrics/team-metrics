#!/usr/bin/env python3
"""Draw the logos (logo/*.svg, used in the page headers) and the tab and phone icons. Same family as Homerun: one bold shape, one dot.
   Team = shield with two rank chevrons, blue. Cable Academy = graduation cap whose tassel is a cable, orange.
   Market = South Florida sun on the water, green; its files go to the market-metrics clone next to this one. (Dillon picked all three Dec 22.)
   Each site keeps its own shape and color so the tabs are easy to tell apart. Needs Playwright and Pillow. After a change bump ?v= in the pages."""
import asyncio, os
from PIL import Image
from playwright.async_api import async_playwright
def P(d, s, w=5): return f'<path d="{d}" fill="none" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>'
def dot(x, y, r, c): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'
SHIELD = 'M32 5C38 9.5 46 11.5 55 11.5V30C55 44.5 45.5 54 32 59.5 18.5 54 9 44.5 9 30V11.5C18 11.5 26 9.5 32 5Z'
# f = main color, m = quiet color, o = dot
def shield(f, m, o): return P(SHIELD, f) + P('M21.5 45 32 36.5 42.5 45', m, 5.2) + P('M21.5 34.5 32 26 42.5 34.5', f, 5.2) + dot(32, 18, 3.9, o)
def shield_tab(f, m, o): return P(SHIELD, f, 6.4) + P('M22 42 32 33 42 42', f, 7) + dot(32, 22, 5.2, o)   # one chevron, so it reads at 16 px
def cap(f, m, o, t=3.6, r=4.3, w=5):
    return (P('M15.5 32.5V45C15.5 51.5 48.5 51.5 48.5 45V32.5', f, w) + f'<path d="M32 10 60 24 32 38 4 24Z" fill="{f}" stroke="{f}" stroke-width="3" stroke-linejoin="round"/>'
            + P('M57.5 25.5V43', m, t) + dot(57.5, 48.5, r, o))
def cap_tab(f, m, o): return cap(f, f, o, 4.6, 6, 6)
def sun(f, m, o, w=5):
    return (f'<path d="M19 35A13 13 0 0 1 45 35Z" fill="{o}"/><circle cx="32" cy="32" r="26.5" fill="none" stroke="{f}" stroke-width="{w}"/>' + P('M14.5 39.5H49.5', f, 4.4) + P('M21 48H43', m, 4.4))
def sun_tab(f, m, o): return f'<path d="M17 35A15 15 0 0 1 47 35Z" fill="{o}"/><circle cx="32" cy="32" r="26.5" fill="none" stroke="{f}" stroke-width="6.4"/>' + P('M13 41.5H51', f, 6)
def wrap(b): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">{b}</svg>'
def tile(fn, bg, c, k, rx): t = 32 * (1 - k); return wrap(f'<rect width="64" height="64" rx="{rx}" fill="{bg}"/><g transform="translate({t:.2f} {t:.2f}) scale({k})">{fn(*c)}</g>')
ICONS = {'team': (shield, shield_tab, '#2b57d0', ('#fff', '#a9bdf2', '#ff8a45'), 'team-icon-32.png', 'team-icon-192.png', 'team-apple-touch-icon.png'),
         'training': (cap, cap_tab, '#d9611c', ('#fff', '#ffd3b8', '#0c2230'), 'training-favicon-32.png', 'training-favicon-192.png', 'training-apple-touch-icon.png'),
         'market': (sun, sun_tab, '#0b7a63', ('#fff', '#93cfc0', '#ff8a45'), 'favicon-32.png', 'favicon.png', 'apple-touch-icon.png')}
MARKET = '../market-metrics/'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for name, (fn, small, bg, c, f32, f192, touch) in ICONS.items():
            d = MARKET if name == 'market' else ''
            if d and not os.path.isdir(d): print('no market-metrics clone, skipped'); continue
            os.makedirs(d + 'logo', exist_ok=True)
            open(f'{d}logo/{name}-light.svg', 'w').write(wrap(fn('#0c2230', '#9fb0ba', '#e2702a')))
            open(f'{d}logo/{name}-dark.svg', 'w').write(wrap(fn('#eef4f6', '#5f7987', '#ff9a5c')))
            open(d + ('favicon.svg' if d else f'{name}-icon.svg'), 'w').write(tile(fn, bg, c, .72, 14))
            # iPhone rounds the corners itself, so its icon is a full square
            for out, src, px in ((f32, tile(small, bg, c, .84, 14), 32), (f192, tile(fn, bg, c, .72, 14), 192), (touch, tile(fn, bg, c, .66, 0), 180)):
                pg = await b.new_page(viewport={'width': px, 'height': px})
                await pg.set_content(f'<style>*{{margin:0}}svg{{display:block;width:{px}px;height:{px}px}}</style>' + src)
                await pg.screenshot(path=d + out, omit_background=True); await pg.close()
        await b.close()
    Image.open('team-icon-192.png').save('favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
asyncio.run(main())
