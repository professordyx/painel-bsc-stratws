"""Abre a versão local no Chromium (Playwright), captura telas em 1280 e 390 px e lista erros e marcas vazias.
Uso: python3 verificar.py <local.html> [es]"""
import asyncio, sys
from playwright.async_api import async_playwright
F = sys.argv[1]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for w, nome in [(1280, 'desk'), (390, 'mob')]:
            pg = await b.new_page(viewport={'width': w, 'height': 900}); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
            await pg.route('**/fonts.g*', lambda r: r.abort())
            await pg.goto('file://' + F + ('?lang=es' if 'es' in sys.argv[2:] else '')); await pg.wait_for_timeout(1500)
            await pg.screenshot(path=f'{nome}.png', full_page=True)
            vazios = await pg.evaluate("[...document.querySelectorAll('[data-draw]')].filter(e=>e.textContent.trim()==='—'&&e.offsetParent).map(e=>e.dataset.draw+':'+(e.dataset.where||e.dataset.field||''))")
            print(nome, 'erros:', errs or 'nenhum', '| marcas vazias:', vazios or 'nenhuma')
            if nome == 'desk':
                for sel in ['#mensagem', '[data-draw=covTitle]', '[data-draw=acTitle]', '[data-draw=planTitle]']:
                    if await pg.locator(sel).count(): print('  ', sel, ' '.join((await pg.inner_text(sel)).split())[:300])
        await b.close()
asyncio.run(main())
