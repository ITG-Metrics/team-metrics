#!/usr/bin/env python3
"""Draw the tab and phone icons: Team = white trophy on blue, Training = white RF wave on orange (Homerun is a navy hexagon).
   Each site has its own color and shape so the tabs are easy to tell apart. Needs Playwright and Pillow. Bump ?v= in the pages after a change."""
import asyncio
from PIL import Image
from playwright.async_api import async_playwright
CUP = ('<path d="M4.9 2.8H11.1V6.6A3.1 3.1 0 0 1 4.9 6.6Z" fill="#fff"/>'
       '<path d="M4.9 3.9H2.7V4.8A2.4 2.4 0 0 0 5.3 7.2M11.1 3.9H13.3V4.8A2.4 2.4 0 0 1 10.7 7.2" fill="none" stroke="#fff" stroke-width="1.2"/>'
       '<rect x="7.25" y="9.3" width="1.5" height="2.2" fill="#fff"/><rect x="5" y="11.4" width="6" height="1.9" rx=".5" fill="#fff"/><circle cx="8" cy="5.6" r="1.3" fill="#ff8a45"/>')
WAVE = ('<path d="M2.2 8C3.7 2.6 6.2 2.6 8 8S12.3 13.4 13.8 8" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/><circle cx="8" cy="8" r="1.7" fill="#0c2230"/>')
ICONS = {'team': ('#2b57d0', CUP, 'team-icon-32.png', 'team-icon-192.png', 'team-apple-touch-icon.png'),
         'training': ('#e2702a', WAVE, 'training-favicon-32.png', 'training-favicon-192.png', 'training-apple-touch-icon.png')}
def svg(bg, body, rx=3.5, inset=0):
    k = (16 - 2 * inset) / 16
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="{rx}" fill="{bg}"/><g transform="translate({inset} {inset}) scale({k})">{body}</g></svg>'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for name, (bg, body, f32, f192, touch) in ICONS.items():
            open(f'{name}-icon.svg', 'w').write(svg(bg, body))
            # iPhone rounds the corners itself, so its icon is a full square with a little more room
            for out, src, px in ((f32, svg(bg, body), 32), (f192, svg(bg, body), 192), (touch, svg(bg, body, 0, 1.3), 180)):
                pg = await b.new_page(viewport={'width': px, 'height': px})
                await pg.set_content(f'<style>*{{margin:0}}svg{{display:block;width:{px}px;height:{px}px}}</style>' + src)
                await pg.screenshot(path=out, omit_background=True); await pg.close()
        await b.close()
    Image.open('team-icon-192.png').save('favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
asyncio.run(main())
