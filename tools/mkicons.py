#!/usr/bin/env python3
"""Draw the logos (logo/*.svg, used in the page headers) and the tab and phone icons. Same family as Homerun: one bold shape, one dot.
   Team = shield with two rank chevrons, navy. Cable Academy = graduation cap whose tassel is a cable, white on graphite with the cable in orange.
   Market = an M inside an M (was South Florida sun on the water, see MARKET_LOGO), green; its files go to the market-metrics clone next to this one. (Dillon picked all three Dec 22.)
   Each site keeps its own shape and color so the tabs are easy to tell apart. Needs Playwright and Pillow. After a change bump ?v= in the pages."""
import asyncio, os
from PIL import Image
from playwright.async_api import async_playwright
def P(d, s, w=5): return f'<path d="{d}" fill="none" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>'
def dot(x, y, r, c): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'
SHIELD = 'M32 5C38 9.5 46 11.5 55 11.5V30C55 44.5 45.5 54 32 59.5 18.5 54 9 44.5 9 30V11.5C18 11.5 26 9.5 32 5Z'
# f = main color, m = quiet color, o = dot
def shield(f, m, o): return P(SHIELD, f) + P('M21.5 45 32 36.5 42.5 45', m, 5.2) + P('M21.5 34.5 32 26 42.5 34.5', f, 5.2) + dot(32, 18, 3.9, o)
# Dec 29: tab and phone icons only, the page header keeps shield() above. Two-tone crest in the site's own navy and slate on a light tile (Dillon: the bright blue wasn't the site's color)
CREST = 'M32 4C38.5 8.7 47 11 56.5 11V30C56.5 45.2 46.5 55 32 61 17.5 55 7.5 45.2 7.5 30V11C17 11 25.5 8.7 32 4Z'
def crest(f, m, o, tab=False):
    b = f'<path d="{CREST}" fill="#0c2230"/><path d="M32 4C38.5 8.7 47 11 56.5 11V30C56.5 45.2 46.5 55 32 61Z" fill="#1d3f52"/>'
    if tab: return b + P('M20 45.5 32 35.5 44 45.5', f, 7) + dot(32, 22, 5.6, o)   # one chevron, so it reads at 16 px
    return b + P('M21 47 32 38 43 47', m) + P('M21 36.5 32 27.5 43 36.5', f) + dot(32, 18.5, 4, o)
def crest_tab(f, m, o): return crest(f, m, o, True)
# Dec 29: solid base with a gap under the board, thin cable tassel. f = board, m = base, o = cable (Dillon picked "white cap, orange cable" on graphite)
def cap(f, m, o, t=2.6, r=3.9):
    return (f'<path d="M32 11.5 60 25 32 38.5 4 25Z" fill="{f}" stroke="{f}" stroke-width="2" stroke-linejoin="round"/><path d="M16 35.6 32 43.3 48 35.6V45.5C48 52.5 16 52.5 16 45.5Z" fill="{m}"/>'
            + P('M57.5 26.5V43', o, t) + dot(57.5, 46.5, r, o))
def cap_tab(f, m, o):   # a bit bolder, so it reads at 16 px
    return (f'<path d="M32 10.5 61 24.5 32 38.5 3 24.5Z" fill="{f}" stroke="{f}" stroke-width="2" stroke-linejoin="round"/><path d="M15 36.2 32 44.4 49 36.2V46C49 53.5 15 53.5 15 46Z" fill="{m}"/>'
            + P('M58.5 26V43', o, 4) + dot(58.5, 47.5, 5, o))
def sun(f, m, o, w=5):
    return (f'<path d="M19 35A13 13 0 0 1 45 35Z" fill="{o}"/><circle cx="32" cy="32" r="26.5" fill="none" stroke="{f}" stroke-width="{w}"/>' + P('M14.5 39.5H49.5', f, 4.4) + P('M21 48H43', m, 4.4))
def sun_tab(f, m, o): return f'<path d="M17 35A15 15 0 0 1 47 35Z" fill="{o}"/><circle cx="32" cy="32" r="26.5" fill="none" stroke="{f}" stroke-width="6.4"/>' + P('M13 41.5H51', f, 6)
def mm(f, m, o, w=6.4): return P('M7 52V13L32 34 57 13V52', f, w) + P('M20.5 52V40.5L32 50 43.5 40.5V52', o, w - .4)   # M inside an M
def mm_tab(f, m, o): return mm(f, m, o, 7.4)
MARKET_LOGO = 'mm'   # 'mm' since Dec 29; 'sun' brings back the South Florida sun (its files are also kept in market-metrics/logo/sun)
def wrap(b): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">{b}</svg>'
def tile(fn, bg, c, k, rx): t = 32 * (1 - k); return wrap(f'<rect width="64" height="64" rx="{rx}" fill="{bg}"/><g transform="translate({t:.2f} {t:.2f}) scale({k})">{fn(*c)}</g>')
ICONS = {'team': (crest, crest_tab, '#e4ebee', ('#fff', '#9fb0ba', '#ff9a5c'), 'team-icon-32.png', 'team-icon-192.png', 'team-apple-touch-icon.png'),
         'training': (cap, cap_tab, '#1b1c20', ('#fff', '#d5d2cd', '#ff7a2f'), 'training-favicon-32.png', 'training-favicon-192.png', 'training-apple-touch-icon.png'),
         'market': (*((mm, mm_tab) if MARKET_LOGO == 'mm' else (sun, sun_tab)), '#0b7a63', ('#fff', '#93cfc0', '#ff8a45'), 'favicon-32.png', 'favicon.png', 'apple-touch-icon.png')}
MARKET = '../market-metrics/'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for name, (fn, small, bg, c, f32, f192, touch) in ICONS.items():
            d = MARKET if name == 'market' else ''
            if d and not os.path.isdir(d): print('no market-metrics clone, skipped'); continue
            os.makedirs(d + 'logo', exist_ok=True)
            head = shield if name == 'team' else fn
            open(f'{d}logo/{name}-light.svg', 'w').write(wrap(head('#0c2230', '#9fb0ba', '#e2702a')))
            open(f'{d}logo/{name}-dark.svg', 'w').write(wrap(head('#eef4f6', '#5f7987', '#ff9a5c')))
            open(d + ('favicon.svg' if d else f'{name}-icon.svg'), 'w').write(tile(fn, bg, c, .72, 14))
            # iPhone rounds the corners itself, so its icon is a full square
            for out, src, px in ((f32, tile(small, bg, c, .84, 14), 32), (f192, tile(fn, bg, c, .72, 14), 192), (touch, tile(fn, bg, c, .66, 0), 180)):
                pg = await b.new_page(viewport={'width': px, 'height': px})
                await pg.set_content(f'<style>*{{margin:0}}svg{{display:block;width:{px}px;height:{px}px}}</style>' + src)
                await pg.screenshot(path=d + out, omit_background=True); await pg.close()
        await b.close()
    Image.open('team-icon-192.png').save('favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
asyncio.run(main())
