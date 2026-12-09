#!/usr/bin/env python3
"""v73: verificación con Chrome (Playwright). Uso: python3 scripts/verificar-v73.py BASE_URL [carpeta_capturas]"""
import sys, json, os
from playwright.sync_api import sync_playwright
BASE = sys.argv[1].rstrip("/")
OUT = sys.argv[2] if len(sys.argv) > 2 else None
res = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    for theme in ["light", "dark"]:
        for w in [1440, 412]:
            ctx = b.new_context(viewport={"width": w, "height": 900}, device_scale_factor=1)
            ctx.add_init_script(f"try{{localStorage.setItem('hc-theme','{theme}')}}catch(e){{}}")
            pg = ctx.new_page()
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto(BASE + "/", wait_until="networkidle")
            pg.wait_for_timeout(1200)
            k = f"{theme}-{w}"
            res[k] = {"home_title": pg.title(), "theme": pg.evaluate("document.documentElement.dataset.theme"),
                      "wa_float": pg.locator("#hc13").count()}
            if OUT:
                pg.screenshot(path=f"{OUT}/{k}-inicio.png")
                pg.screenshot(path=f"{OUT}/{k}-inicio-completa.png", full_page=True)
            pg.goto(BASE + "/#/modelos", wait_until="networkidle")
            pg.wait_for_timeout(1500)
            res[k]["modelos_title"] = pg.title()
            res[k]["tiles"] = pg.locator("#mod-brands .mod-brand").count()
            res[k]["tile_hrefs"] = pg.eval_on_selector_all("#mod-brands .mod-brand[data-brand]", "els=>els.slice(0,9).map(e=>e.getAttribute('href'))")
            if OUT:
                pg.screenshot(path=f"{OUT}/{k}-modelos.png")
            # v78: la loseta LG lleva a la página real de la marca (con filtro de series + cuadrícula)
            lg = pg.locator('#mod-brands .mod-brand[data-brand="lg"]').first
            res[k]["clic_lg"] = {"href": lg.get_attribute("href")}
            lg.evaluate("e=>{e.scrollIntoView({block:'center',inline:'center'});e.click()}")
            pg.wait_for_url("**/reparacion-de-celular-lg-en-monterrey/", timeout=8000)
            pg.wait_for_timeout(800)
            res[k]["clic_lg"].update({"url": pg.url.replace(BASE, ""), "tarjetas": pg.locator("#mod-grid .mod-card").count(),
                                      "series": pg.eval_on_selector_all("#mod-filter input[name=familia]", "e=>e.map(x=>x.value)"),
                                      "grupo_marca": pg.locator("#mod-filter input[name=marca]").count()})
            if OUT:
                pg.screenshot(path=f"{OUT}/{k}-marca-LG.png")
            # Honor landing
            pg.goto(BASE + "/reparacion-de-celular-honor-en-monterrey/", wait_until="networkidle")
            res[k]["honor"] = {"title": pg.title(), "cards": pg.locator(".mod-card").count(), "h1": pg.locator("h1").first.inner_text()}
            if OUT and w == 1440 and theme == "light":
                pg.screenshot(path=f"{OUT}/{k}-honor.png")
            pg.goto(BASE + "/modelos/", wait_until="networkidle"); pg.wait_for_timeout(800)
            res[k]["stub_modelos"] = {"title": pg.title(), "tiles": pg.locator("#mod-brands .mod-brand").count(), "tarjetas": pg.locator(".mod-card").count(), "filtro": pg.locator("#mod-filter").count()}
            res[k]["errores_js"] = errs
            ctx.close()
    b.close()
print(json.dumps(res, ensure_ascii=False, indent=1))
