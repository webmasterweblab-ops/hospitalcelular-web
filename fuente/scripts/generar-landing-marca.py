#!/usr/bin/env python3
"""Build brand landing pages (Motorola, Honor) from index.html + modelos.js.
v67: generalizado desde generar-landing-motorola.py. Uso:
    python3 scripts/generar-landing-marca.py            # todas
    python3 scripts/generar-landing-marca.py honor      # una
Does not overwrite other stub routes. Safe to re-run after a CSV lands.
"""
from __future__ import annotations
import html, json, re
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
SITIO = ROOT / "sitio"
BRANDS = {
    "motorola": {
        "nombre": "Motorola",
        "path": "reparacion-de-celular-motorola-en-monterrey",
        "series": "Moto G, Edge o Razr",
        "logo": "assets/hc/marcas/v69-motorola.webp",
    },
    "honor": {
        "nombre": "Honor",
        "path": "reparacion-de-celular-honor-en-monterrey",
        "series": "Honor, Honor X, Magic o Play",
        "logo": "assets/hc/marcas/v69-honor.webp",
    },
}


def cfg(bid: str) -> dict:
    c = dict(BRANDS[bid])
    c["id"] = bid
    c["canon"] = f"https://hospitalcelular.net/{c['path']}/"
    c["title"] = f"Reparación de celular {c['nombre']} en Monterrey · Hospital Celular"
    c["desc"] = (
        f"Reparamos celulares y pantallas {c['nombre']} en Monterrey. "
        f"Cotiza la reparación de tu {c['series']} por WhatsApp al (81) 1113 8300."
    )
    return c


WA_ICO = (
    '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3 29l7.3-1.9c1.8 1 3.8 1.5 5.8 1.5 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23.1c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4.3 1.1 1.2-4.2-.3-.4c-1-1.6-1.5-3.5-1.5-5.4C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26.1 16 26.1zm5.8-7.8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.7-2.1s0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5-.3-.2-.6-.4z"/></svg>'
)
def servicios(n: str):
    return [
        ("Cambio de pantalla", f"Reparamos o sustituimos la pantalla de tu {n}. Te explicamos el servicio al revisar el equipo."),
        ("Batería", "Si la batería ya no dura o el equipo se apaga solo, la revisamos y te indicamos la reparación recomendada."),
        ("Cámara", f"Atendemos fallas de cámara, enfoque o imagen en equipos {n}."),
        ("Puerto de carga", f"Si tu {n} no carga o el puerto falla, lo revisamos y te explicamos cómo proceder."),
        ("Microsoldadura", "Reparación a nivel componente cuando el daño lo permite. Te informamos antes de comenzar."),
        ("Diagnóstico", f"Revisamos tu {n} y te explicamos el servicio antes de comenzar."),
    ]


def load_brand(bid: str):
    raw = (SITIO / "js" / "modelos.js").read_text(encoding="utf-8")
    data = json.loads(raw[raw.index("{") : raw.rindex(";")])
    return [m for m in data.get("modelos") or [] if (m.get("marcaId") or "").lower() == bid]


def load_motorola():
    return load_brand("motorola")


def wa_label(m: dict) -> str:
    n = m.get("nombre") or m.get("modelo") or ""
    marca = m.get("marca") or ""
    if marca and n.lower().startswith(marca.lower()):
        return n
    return f"{marca} {n}".strip()


def wa_href(text: str) -> str:
    return "https://wa.me/528111138300?text=" + quote(text)


def esc(s: str) -> str:
    return html.escape(s or "", quote=True)


def cards_html(mods: list[dict], c: dict) -> str:
    parts = []
    for m in mods:
        nombre = m.get("nombre") or m.get("modelo") or c["nombre"]
        fam = m.get("familia") or m.get("serie") or ""
        sub_bits = [fam]
        if m.get("ejemplo"):
            sub_bits.append("Ejemplo")
        sub = " · ".join(x for x in sub_bits if x)
        label = wa_label(m)
        flag = '<span class="mod-card-imgflag">Imagen de prueba</span>' if m.get("imagenPrueba") else ""
        img = m.get("imagen") or "assets/hc/modelos/placeholder-telefono.svg"
        href = wa_href(f"Hola, quiero cotizar la reparación de mi {label}.")
        parts.append(
            f'''      <article class="mod-card">
        <div class="mod-card-media"><img src="{esc(img)}" alt="{esc(nombre)}" width="160" height="200" loading="lazy"></div>
        {flag}
        <span class="mod-card-k">{esc(m.get("marca") or c["nombre"])}</span>
        <h2 class="mod-card-name">{esc(nombre)}</h2>
        <p class="mod-card-sub">{esc(sub)}</p>
        <div class="mod-card-btn">
          <a class="btn btn-main" href="{esc(href)}" target="_blank" rel="noopener">{WA_ICO} Cotizar reparación</a>
        </div>
      </article>'''
        )
    return "\n".join(parts)


def landing_main(mods: list[dict], c: dict) -> str:
    N, B = c["nombre"], c["id"]
    example = any(m.get("ejemplo") for m in mods)
    note = ""
    if example:
        note = (
            '<p class="mod-note">Los modelos de ' + esc(N) + ' son de ejemplo. '
            "Se sustituirán cuando llegue el CSV de la marca.</p>\n"
        )
    svcs = "\n".join(
        f'        <article class="land-svc"><h3>{esc(n)}</h3><p>{esc(t)}</p></article>'
        for n, t in servicios(N)
    )
    n = len(mods)
    count = f"{n} modelo" if n == 1 else f"{n} modelos"
    return f'''
<section class="phd hc-sec land-hero" id="land-{B}-hero">
  <div class="wrap">
    <img class="land-logo" src="/{c["logo"]}" alt="Logo {esc(N)}" height="64">
    <span class="big ghost" aria-hidden="true">{esc(N)}</span>
    <span class="kick" style="color:#fff">Hospital Celular · Monterrey</span>
    <h1 class="big">Reparación de celular {esc(N)} en Monterrey</h1>
    <p>Reparamos celulares y pantallas {esc(N)}: cambio de pantalla, batería, cámara, puerto de carga y microsoldadura. Estamos en Jaumave #4269, Col. Jardín de las Mitras. Cotiza tu modelo por WhatsApp al (81) 1113 8300.</p>
  </div>
</section>

<section class="sec land-sec" id="land-{B}-intro">
  <div class="wrap">
    <div class="land-cta">
      <a class="btn btn-main" href="/#/modelos?marca={B}">Ver modelos {esc(N)}</a>
      <a class="btn btn-line" href="/#/contacto">Contacto</a>
      <a class="btn btn-line" href="tel:+528183707373" aria-label="Llamar a Hospital Celular">Llamar</a>
      <a class="btn btn-main" href="mailto:info@hospitalcelular.net">Correo</a>
    </div>
    <h2 class="h2 land-h2">Servicios para tu {esc(N)}</h2>
    <p class="lead land-lead">Atendemos reparación de celulares y pantallas {esc(N)}. Te explicamos el servicio antes de comenzar y cada reparación lleva garantía por escrito.</p>
    <div class="land-svcs">
{svcs}
    </div>
  </div>
</section>

<section class="sec land-sec land-models" id="land-{B}-modelos">
  <div class="wrap">
    <h2 class="h2 land-h2">Modelos {esc(N)} que reparamos</h2>
    <p class="lead land-lead">{esc(count)} en el catálogo. Elige el tuyo y cotiza la reparación por WhatsApp.</p>
    {note}    <div class="land-grid">
{cards_html(mods, c)}
    </div>
    <div class="land-cta land-cta-bottom">
      <a class="btn btn-main" href="/#/modelos?marca={B}">Ver el catálogo de {esc(N)}</a>
      <a class="btn btn-line" href="/#/contacto">Ir a contacto</a>
      <a class="btn btn-main" href="mailto:info@hospitalcelular.net">Correo</a>
    </div>
  </div>
</section>
'''


def rootify_nav(html_in: str) -> str:
    """Turn in-page hash routes into root SPA links so the landing does not hijack them."""

    def repl(m):
        href = m.group(1)
        if href.startswith("#/") or href == "#/":
            return f'href="/{href}"'
        return m.group(0)

    return re.sub(r'href="(#[^"]*)"', repl, html_in)


def build(bid: str = "motorola", out_dir: Path | None = None) -> Path:
    c = cfg(bid)
    TITLE, DESC, CANON = c["title"], c["desc"], c["canon"]
    out_dir = out_dir or (SITIO / c["path"])
    out_dir.mkdir(parents=True, exist_ok=True)
    t = (SITIO / "index.html").read_text(encoding="utf-8")
    t = rootify_nav(t)
    # title + meta
    t = re.sub(r"<title>[^<]*</title>", f"<title>{html.escape(TITLE)}</title>", t, count=1)
    t = re.sub(
        r'<meta name="description" content="[^"]*">',
        f'<meta name="description" content="{html.escape(DESC, quote=True)}">',
        t,
        count=1,
    )
    t = re.sub(
        r'<meta property="og:title" content="[^"]*">',
        f'<meta property="og:title" content="{html.escape(TITLE, quote=True)}">',
        t,
        count=1,
    )
    t = re.sub(
        r'<meta property="og:description" content="[^"]*">',
        f'<meta property="og:description" content="{html.escape(DESC, quote=True)}">',
        t,
        count=1,
    )
    canon = f'<link rel="canonical" href="{CANON}">\n'
    if 'rel="canonical"' in t:
        t = re.sub(r'<link rel="canonical" href="[^"]*">\n?', canon, t, count=1)
    else:
        t = t.replace("</title>\n", "</title>\n" + canon, 1)
    ver = "63"
    token = "css/hc-home.css?v="
    i = t.find(token)
    if i >= 0:
        j = i + len(token)
        k = j
        while k < len(t) and t[k] not in '"&':
            k += 1
        ver = t[j:k] or ver
    if "css/hc-landing.css" not in t:
        i = t.find("css/hc-home.css")
        if i < 0:
            raise SystemExit("hc-home.css link missing in index.html")
        gt = t.find(">", i)
        t = t[: gt + 1] + "\n<link rel=\"stylesheet\" href=\"css/hc-landing.css?v=" + ver + "\">" + t[gt + 1 :]
    # body flags
    t = t.replace("<body>", f'<body data-landing="{bid}" data-route="landing">', 1)
    # logo / home should go to site root
    t = t.replace('href="/#/" class="logo"', 'href="/" class="logo"')
    t = t.replace('href="/#/" class="ft-seal"', 'href="/" class="ft-seal"')
    # fill main
    mods = load_brand(bid)
    main = f'<main id="app" tabindex="-1">{landing_main(mods, c)}</main>'
    t = re.sub(r"<main id=\"app\" tabindex=\"-1\"></main>", main, t, count=1)
    # static flag before app.js
    if "HC_STATIC_PAGE" not in t:
        t = t.replace(
            '<script src="js/data.js',
            '<script>window.HC_STATIC_PAGE=true;</script>\n<script src="js/data.js',
            1,
        )
    dest = out_dir / "index.html"
    dest.write_text(t, encoding="utf-8")
    return dest


if __name__ == "__main__":
    import sys
    ids = sys.argv[1:] or list(BRANDS)
    for bid in ids:
        p = build(bid)
        print(f"Wrote {p} ({p.stat().st_size} bytes) with {len(load_brand(bid))} {BRANDS[bid]['nombre']} models")
