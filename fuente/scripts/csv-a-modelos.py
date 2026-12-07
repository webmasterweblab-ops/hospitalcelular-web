#!/usr/bin/env python3
"""Convierte los CSV de /modelos-csv/ en sitio/js/modelos.js para la maqueta.

Uso (desde replica-ludis/ o cualquier cwd):
    python3 scripts/csv-a-modelos.py

Lee todos los .csv de modelos-csv/, acepta nombres de columna en español o
inglés, convierte cada fila con modelo/concepto en tarjeta (no se omiten
conceptos ni filas de «Otros»), descarta filas de ejemplo de una marca cuando
ya existe un CSV real de esa marca, y escribe sitio/js/modelos.js.
"""

from __future__ import annotations

import csv
import json
import re
import sys
import unicodedata
from collections import OrderedDict
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CSV_DIR = ROOT / "modelos-csv"
OUT_JS = ROOT / "sitio" / "js" / "modelos.js"

# Columna canónica a la que se mapea cada encabezado normalizado (sin acentos).
COLUMN_ALIASES = {
    "marca": "marca",
    "brand": "marca",
    "brand name": "marca",
    "manufacturer": "marca",
    "fabricante": "marca",
    "modelo": "modelo",
    "model": "modelo",
    "modelo o concepto": "modelo",
    "concepto": "modelo",
    "nombre": "modelo",
    "name": "modelo",
    "device": "modelo",
    "equipo": "modelo",
    "modelo concepto": "modelo",
    "familia": "familia",
    "family": "familia",
    "serie": "familia",
    "series": "familia",
    "linea": "familia",
    "line": "familia",
    "lineup": "familia",
    "gama": "familia",
    "categoria": "categoria",
    "category": "categoria",
    "cat": "categoria",
    "ano": "anio",
    "anio": "anio",
    "year": "anio",
    "imagen": "imagen",
    "image": "imagen",
    "img": "imagen",
    "foto": "imagen",
    "photo": "imagen",
    "ejemplo": "ejemplo",
    "example": "ejemplo",
    "sample": "ejemplo",
    "demo": "ejemplo",
    "id": "id",
    "slug": "slug",
}

# Alias de marca (texto de la celda o del nombre de archivo) → id canónico.
BRAND_ALIASES = {
    "apple": "apple",
    "iphone": "apple",
    "ipad": "apple",
    "samsung": "samsung",
    "samsung galaxy": "samsung",
    "galaxy": "samsung",
    "xiaomi": "xiaomi",
    "redmi": "redmi",
    "redmi by xiaomi": "redmi",
    "poco": "poco",
    "motorola": "motorola",
    "moto": "motorola",
    "huawei": "huawei",
    "google": "pixel",
    "google pixel": "pixel",
    "pixel": "pixel",
    "oppo": "oppo",
    "oneplus": "oneplus",
    "one plus": "oneplus",
    "realme": "realme",
    "lenovo": "lenovo",
    "zte": "zte",
    "lg": "lg",
    "lge": "lg",
    "alcatel": "alcatel",
    "honor": "honor",
}

BRAND_NAMES = {
    "apple": "Apple",
    "samsung": "Samsung",
    "xiaomi": "Xiaomi",
    "redmi": "Redmi",
    "poco": "POCO",
    "motorola": "Motorola",
    "huawei": "Huawei",
    "oppo": "OPPO",
    "oneplus": "OnePlus",
    "realme": "Realme",
    "pixel": "Google Pixel",
    "lenovo": "Lenovo",
    "zte": "ZTE",
    "lg": "LG",
    "alcatel": "Alcatel",
    "honor": "Honor",
}

BRAND_IMAGES = {
    "apple": ("foto", "assets/hc/categorias/iphone.webp"),
    "samsung": ("foto", "assets/hc/categorias/samsung.webp"),
    "xiaomi": ("foto", "assets/hc/categorias/xiaomi.webp"),
    "redmi": ("logo", "assets/hc/marcas/redmi.png"),
    "poco": ("logo", "assets/hc/marcas/poco.png"),
    "motorola": ("foto", "assets/hc/categorias/motorola.webp"),
    "huawei": ("foto", "assets/hc/categorias/huawei.webp"),
    "oppo": ("logo", "assets/hc/marcas/oppo.png"),
    "oneplus": ("logo", "assets/hc/marcas/oneplus.png"),
    "realme": ("logo", "assets/hc/marcas/realme.png"),
    "pixel": ("foto", "assets/hc/categorias/pixel.webp"),
    "lenovo": ("logo", "assets/hc/marcas/lenovo.png"),
    "zte": ("logo", "assets/hc/marcas/zte.png"),
    "lg": ("logo", "assets/hc/marcas/lg.png"),
    "alcatel": ("logo", "assets/hc/marcas/alcatel.png"),
    "honor": ("logo", "assets/hc/marcas/honor.png"),
}

# Orden de las losetas de marca en la página.
BRAND_ORDER = [
    # v67: orden pedido por el cliente (3 dic 2026). iPhone/iPad/Apple Watch van
    # en "apple" y Samsung/Samsung Tab en "samsung"; las losetas separadas las arma app.js.
    "apple", "samsung", "motorola", "pixel", "honor", "huawei", "xiaomi",
    "poco", "redmi", "oppo", "oneplus", "realme", "zte", "lenovo",
    "lg", "alcatel",
]

TRUTHY = {"si", "sí", "yes", "true", "1", "x", "ejemplo", "example", "y"}


def fold(s: str) -> str:
    s = unicodedata.normalize("NFD", s or "")
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"\s+", " ", s).strip().lower()


def slug(s: str) -> str:
    s = fold(s)
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s or "modelo"


def brand_id(raw: str) -> str:
    key = fold(raw)
    if key in BRAND_ALIASES:
        return BRAND_ALIASES[key]
    # "Reparaciones iPhone" / filename stems
    for alias, bid in BRAND_ALIASES.items():
        if alias and alias in key:
            return bid
    return slug(raw) or "otra"


def brand_name(bid: str, raw: str) -> str:
    return BRAND_NAMES.get(bid) or (raw.strip() if raw.strip() else bid.title())


def is_truthy(v: str) -> bool:
    return fold(v) in TRUTHY


def map_headers(fieldnames) -> dict:
    mapping = {}
    for raw in fieldnames or []:
        key = fold(raw).replace("_", " ").replace("-", " ")
        key = re.sub(r"\s+", " ", key)
        if key in COLUMN_ALIASES:
            mapping[raw] = COLUMN_ALIASES[key]
    return mapping


PRUEBA_DIR = "assets/hc/modelos/prueba"

# Imágenes de prueba por clave de generación o familia (WebP, fondo blanco).
IMAGENES_PRUEBA = {
    "iphone-15": f"{PRUEBA_DIR}/iphone-15.webp",
    "iphone-14": f"{PRUEBA_DIR}/iphone-14.webp",
    "iphone-12": f"{PRUEBA_DIR}/iphone-12.webp",
    "iphone-11": f"{PRUEBA_DIR}/iphone-11.webp",
    "iphone-x": f"{PRUEBA_DIR}/iphone-x.webp",
    "iphone-8": f"{PRUEBA_DIR}/iphone-8.webp",
    "iphone-se3": f"{PRUEBA_DIR}/iphone-se3.webp",
    "iphone-7": f"{PRUEBA_DIR}/iphone-7.webp",
    "iphone-6s": f"{PRUEBA_DIR}/iphone-6s.webp",
    "iphone-5s": f"{PRUEBA_DIR}/iphone-5s.webp",
    "iphone-4s": f"{PRUEBA_DIR}/iphone-4s.webp",
    "ipad-pro": f"{PRUEBA_DIR}/ipad-pro.webp",
    "ipad-air": f"{PRUEBA_DIR}/ipad-air.webp",
    "ipad-mini": f"{PRUEBA_DIR}/ipad-mini.webp",
    "ipad": f"{PRUEBA_DIR}/ipad.webp",
    "watch-series": f"{PRUEBA_DIR}/watch-series.webp",
    "samsung-s": f"{PRUEBA_DIR}/samsung-s.webp",
    "samsung-a": f"{PRUEBA_DIR}/samsung-a.webp",
    "samsung-z": f"{PRUEBA_DIR}/samsung-z.webp",
    "xiaomi": f"{PRUEBA_DIR}/xiaomi.webp",
    "redmi": f"{PRUEBA_DIR}/redmi.webp",
    "motorola-g": f"{PRUEBA_DIR}/motorola-g.webp",
    "moto-edge": f"{PRUEBA_DIR}/moto-edge.webp",
    "moto-razr": f"{PRUEBA_DIR}/moto-razr.webp",
    "huawei-pura": f"{PRUEBA_DIR}/huawei-pura.webp",
    "huawei-p": f"{PRUEBA_DIR}/huawei-p.webp",
    "huawei-mate": f"{PRUEBA_DIR}/huawei-mate.webp",
    "huawei-nova": f"{PRUEBA_DIR}/huawei-nova.webp",
    "pixel": f"{PRUEBA_DIR}/pixel.webp",
    "zte-blade": f"{PRUEBA_DIR}/zte-blade.webp",
    "zte-axon": f"{PRUEBA_DIR}/zte-axon.webp",
    "lg-velvet": f"{PRUEBA_DIR}/lg-velvet.webp",
    "lg-k": f"{PRUEBA_DIR}/lg-k.webp",
    "alcatel": f"{PRUEBA_DIR}/alcatel.webp",
    "oppo": f"{PRUEBA_DIR}/oppo.webp",
    "oneplus": f"{PRUEBA_DIR}/oneplus.webp",
    "realme": f"{PRUEBA_DIR}/realme.webp",
    "poco": f"{PRUEBA_DIR}/xiaomi.webp",  # stand-in: no hubo recorte limpio de un POCO
    "lenovo": f"{PRUEBA_DIR}/ipad.webp",  # stand-in: el CSV es casi todo tablet/laptop
}


def placeholder_for(categoria: str, familia: str, modelo: str) -> str:
    blob = fold(" ".join([categoria or "", familia or "", modelo or ""]))
    if "watch" in blob or "reloj" in blob:
        return "assets/hc/modelos/placeholder-reloj.svg"
    if "ipad" in blob or "tablet" in blob:
        return "assets/hc/modelos/placeholder-tablet.svg"
    return "assets/hc/modelos/placeholder-telefono.svg"


def prueba_key(marca_id: str, familia: str, modelo: str, categoria: str) -> str:
    """Clave de imagen de prueba (generación o familia)."""
    n = fold(" ".join([modelo or "", familia or "", categoria or ""]))
    if marca_id == "apple":
        if "watch" in n or "reloj" in n:
            return "watch-series"
        if "ipad" in n:
            if "mini" in n:
                return "ipad-mini"
            if "air" in n:
                return "ipad-air"
            if "pro" in n:
                return "ipad-pro"
            return "ipad"
        # iPhone: generaciones más específicas primero
        if re.search(r"\bse\b", n):
            if "2022" in n or "3rd" in n or "tercera" in n or "3a" in n:
                return "iphone-se3"
            if "2016" in n or "1st" in n or "primera" in n:
                return "iphone-6s"
            return "iphone-8"  # SE 2020, mismo cuerpo que el 8
        if re.search(r"\b(18|17|16|15)\b", n) or "iphone air" in n or re.search(r"\b(16e|17e)\b", n):
            return "iphone-15"
        if re.search(r"\b14\b", n) or re.search(r"\b13\b", n):
            return "iphone-14"  # 13 usa la foto del 14 (no hubo un recorte limpio del 13)
        if re.search(r"\b12\b", n):
            return "iphone-12"
        if re.search(r"\b11\b", n):
            return "iphone-11"
        if re.search(r"\b(xs|xr)\b", n) or re.search(r"\bx\b", n):
            return "iphone-x"
        if re.search(r"\b8\b", n):
            return "iphone-8"
        if re.search(r"\b7\b", n):
            return "iphone-7"
        if re.search(r"\b6", n):
            return "iphone-6s"
        if re.search(r"\b5", n):
            return "iphone-5s"
        if re.search(r"\b4", n):
            return "iphone-4s"
        return "iphone-15"
    if marca_id == "samsung":
        if "fold" in n or "flip" in n or "serie z" in n:
            return "samsung-z"
        fam = fold(familia)
        if "tab" in n:
            if "serie s" in fam:
                return "samsung-s"
            return "samsung-a"
        if "note" in n:
            return "samsung-s"
        if "serie m" in fam or "galaxy m" in n or re.search(r"\bm\d", n):
            return "samsung-a"
        if "serie a" in fam or "galaxy a" in n or re.search(r"\ba\d", n):
            return "samsung-a"
        return "samsung-s"
    if marca_id == "xiaomi":
        return "xiaomi"
    if marca_id == "redmi":
        return "redmi"
    if marca_id == "poco":
        return "poco"
    if marca_id == "motorola":
        if "razr" in n:
            return "moto-razr"
        if "edge" in n:
            return "moto-edge"
        return "motorola-g"
    if marca_id == "huawei":
        fam = fold(familia)
        if "pura" in n:
            return "huawei-pura"
        if re.search(r"\bmate\b", n):
            return "huawei-mate"
        if "nova" in n or fam in ("y", "nova y") or re.search(r"\by\d", n):
            return "huawei-nova"
        if "p smart" in n or "enjoy" in n or fam in ("p", "p smart", "enjoy") or re.search(r"\bp\d", n):
            return "huawei-p"
        return "huawei-pura"
    if marca_id == "pixel":
        return "pixel"
    if marca_id == "oppo":
        return "oppo"
    if marca_id == "oneplus":
        return "oneplus"
    if marca_id == "realme":
        return "realme"
    if marca_id == "lenovo":
        return "lenovo"
    if marca_id == "zte":
        if "axon" in n:
            return "zte-axon"
        return "zte-blade"
    if marca_id == "lg":
        if re.search(r"\bk\d", n) or fold(familia) == "k":
            return "lg-k"
        return "lg-velvet"  # Velvet y Wing (no hubo foto limpia del Wing)
    if marca_id == "alcatel":
        return "alcatel"
    return ""


def assign_image(marca_id: str, familia: str, modelo: str, categoria: str, csv_img: str) -> tuple[str, bool, str]:
    """Devuelve (ruta, es_prueba, clave). Si el CSV trae imagen, se usa esa y no es de prueba."""
    if csv_img:
        path = csv_img
        if path.startswith(("http://", "https://")):
            # El sitio es estático: mejor una ruta local. Se deja el valor por si acaso.
            return path, False, ""
        if not path.startswith("assets/"):
            path = f"assets/hc/modelos/{path.lstrip('/')}"
        return path, False, ""
    key = prueba_key(marca_id, familia, modelo, categoria)
    if key and key in IMAGENES_PRUEBA:
        return IMAGENES_PRUEBA[key], True, key
    return placeholder_for(categoria, familia, modelo), False, ""


def display_name(marca: str, familia: str, modelo: str, categoria: str) -> str:
    m = (modelo or "").strip()
    if re.search(r"(iphone|ipad|apple watch)\b", m, re.I):
        return m
    blob = fold(" ".join([familia or "", categoria or ""]))
    if "apple watch" in blob or blob.startswith("watch"):
        if re.match(r"^series\b", m, re.I):
            return f"Apple Watch {m}"
        return f"Apple Watch {m}"
    return m


def read_csv(path: Path) -> tuple[list[dict], list[dict]]:
    """Devuelve (filas convertidas en tarjeta, filas vacías u otras no procesables). Ya no se omiten conceptos ni «Otros»."""
    raw = path.read_bytes()
    text = None
    for enc in ("utf-8-sig", "utf-8", "latin-1"):
        try:
            text = raw.decode(enc)
            break
        except UnicodeDecodeError:
            continue
    if text is None:
        raise SystemExit(f"No pude leer {path} (codificación).")

    # Sniff delimiter ; or ,
    sample = text[:4096]
    dialect = csv.excel
    try:
        dialect = csv.Sniffer().sniff(sample, delimiters=",;")
    except csv.Error:
        pass

    rows_ok, rows_skip = [], []
    reader = csv.DictReader(text.splitlines(), dialect=dialect)
    mapping = map_headers(reader.fieldnames)
    if "modelo" not in mapping.values():
        print(f"AVISO: {path.name} no tiene columna de modelo/modelo o concepto. Columnas: {reader.fieldnames}", file=sys.stderr)
        return [], []

    file_brand_hint = brand_id(path.stem.replace("_ejemplo-", "").replace("ejemplo-", ""))
    # Don't use filename as brand if it's the generic example file
    if "ejemplo" in path.stem and "otras" in path.stem:
        file_brand_hint = ""

    for i, raw_row in enumerate(reader, start=2):
        rec = {canon: (raw_row.get(src) or "").strip() for src, canon in mapping.items()}
        modelo = rec.get("modelo") or ""
        if not modelo:
            continue
        marca_raw = rec.get("marca") or ""
        bid = brand_id(marca_raw) if marca_raw else file_brand_hint
        if not bid:
            bid = "otra"
        bname = brand_name(bid, marca_raw)
        familia = rec.get("familia") or ""
        categoria = rec.get("categoria") or ""
        nombre = display_name(bname, familia, modelo, categoria)
        img, img_prueba, img_key = assign_image(bid, familia, modelo, categoria, rec.get("imagen") or "")
        rows_ok.append({
            "marcaId": bid,
            "marca": bname,
            "familia": familia,
            "categoria": categoria,
            "modelo": modelo,
            "nombre": nombre,
            "anio": rec.get("anio") or "",
            "imagen": img,
            "imagenPrueba": img_prueba,
            "imagenClave": img_key,
            "ejemplo": is_truthy(rec.get("ejemplo") or "") or path.stem.startswith("_ejemplo") or "ejemplo" in path.stem.lower(),
            "archivo": path.name,
            "linea": i,
        })
    return rows_ok, rows_skip


def unique_id(used: set, *parts: str) -> str:
    base = slug("-".join(p for p in parts if p))
    cand = base
    n = 2
    while cand in used:
        cand = f"{base}-{n}"
        n += 1
    used.add(cand)
    return cand


def main() -> None:
    if not CSV_DIR.exists():
        raise SystemExit(f"No existe {CSV_DIR}")

    files = sorted(
        p for p in CSV_DIR.iterdir()
        if p.is_file() and p.suffix.lower() == ".csv" and not p.name.startswith(".")
    )
    if not files:
        raise SystemExit(f"No hay CSV en {CSV_DIR}")

    all_ok: list[dict] = []
    all_skip: list[dict] = []
    for path in files:
        ok, skip = read_csv(path)
        print(f"· {path.name}: {len(ok)} modelos, {len(skip)} omitidos")
        all_ok.extend(ok)
        all_skip.extend(skip)

    real_brands = {r["marcaId"] for r in all_ok if not r["ejemplo"]}
    kept = []
    dropped_examples = 0
    for r in all_ok:
        if r["ejemplo"] and r["marcaId"] in real_brands:
            dropped_examples += 1
            continue
        kept.append(r)
    if dropped_examples:
        print(f"· Se descartaron {dropped_examples} filas de ejemplo de marcas que ya tienen CSV real.")

    buckets = {}
    seen_b = []
    for r in kept:
        buckets.setdefault(r["marcaId"], []).append(r)
        if r["marcaId"] not in seen_b:
            seen_b.append(r["marcaId"])
    ordered_ids = [b for b in BRAND_ORDER if b in buckets] + [b for b in seen_b if b not in BRAND_ORDER]
    kept = [r for bid in ordered_ids for r in buckets[bid]]

    used_ids: set[str] = set()
    modelos = []
    for r in kept:
        mid = unique_id(used_ids, r["marcaId"], r["familia"], r["nombre"])
        modelos.append({
            "id": mid,
            "marcaId": r["marcaId"],
            "marca": r["marca"],
            "familia": r["familia"],
            "categoria": r["categoria"],
            "modelo": r["modelo"],
            "nombre": r["nombre"],
            "anio": r["anio"],
            "imagen": r["imagen"],
            "imagenPrueba": bool(r.get("imagenPrueba")),
            "imagenClave": r.get("imagenClave") or "",
            "ejemplo": r["ejemplo"],
        })

    # Marcas presentes, en orden preferido y luego el resto alfabético.
    present = OrderedDict()
    for r in modelos:
        present.setdefault(r["marcaId"], {
            "id": r["marcaId"],
            "nombre": r["marca"],
            "ejemplo": r["ejemplo"],
        })
        # If any real row exists, the brand is not "ejemplo"
        if not r["ejemplo"]:
            present[r["marcaId"]]["ejemplo"] = False

    marcas = []
    seen = set()
    for bid in BRAND_ORDER:
        if bid in present:
            marcas.append(present[bid])
            seen.add(bid)
    for bid, info in present.items():
        if bid not in seen:
            marcas.append(info)

    for m in marcas:
        tipo, src = BRAND_IMAGES.get(m["id"], ("logo", f"assets/hc/marcas/{m['id']}.png"))
        m["tipo"] = tipo
        m["imagen"] = src

    # Familias por marca, en orden de aparición
    familias_por_marca = OrderedDict()
    for r in modelos:
        familias_por_marca.setdefault(r["marcaId"], [])
        fam = r["familia"]
        if fam and fam not in familias_por_marca[r["marcaId"]]:
            familias_por_marca[r["marcaId"]].append(fam)

    payload = {
        "generado": date.today().isoformat(),
        "fuente": "modelos-csv/",
        "pagina": 12,
        "omitidos": [
            {
                "archivo": s["archivo"],
                "marca": s["marca"],
                "familia": s["familia"],
                "modelo": s["modelo"],
                "motivo": s["motivo"],
            }
            for s in all_skip
        ],
        "marcas": marcas,
        "familias": familias_por_marca,
        "modelos": modelos,
    }

    OUT_JS.parent.mkdir(parents=True, exist_ok=True)
    header = (
        "/* Generado por scripts/csv-a-modelos.py — no editar a mano.\n"
        "   Para actualizar: coloca o reemplaza CSV en modelos-csv/ y corre\n"
        "   python3 scripts/csv-a-modelos.py\n"
        "*/\n"
        "window.HC_MODELOS = "
    )
    OUT_JS.write_text(header + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")

    print()
    print(f"Escrito {OUT_JS.relative_to(ROOT)} con {len(modelos)} modelos y {len(marcas)} marcas.")
    by = OrderedDict()
    for r in modelos:
        key = r["marca"]
        by.setdefault(key, {"n": 0, "ej": 0})
        by[key]["n"] += 1
        if r["ejemplo"]:
            by[key]["ej"] += 1
    for name, info in by.items():
        tag = " (ejemplo)" if info["ej"] == info["n"] else (" (mixto)" if info["ej"] else "")
        print(f"  - {name}: {info['n']}{tag}")
    print()
    print("Por serie:")
    from collections import Counter
    for bid in ordered_ids:
        rows = [m for m in modelos if m["marcaId"] == bid]
        name = rows[0]["marca"] if rows else bid
        series = Counter((m["familia"] or "(sin serie)") for m in rows)
        parts = ", ".join(f"{s} {n}" for s, n in series.items())
        print(f"  - {name}: {parts}")
    # duplicates (same marca+familia+modelo)
    pairs = Counter((m["marca"], m["familia"], m["modelo"]) for m in modelos)
    dups = [(k, n) for k, n in pairs.items() if n > 1]
    if dups:
        print()
        print("Filas duplicadas (se dejaron todas):")
        for (marca, fam, mod), n in dups:
            print(f"  - {marca} / {fam} / {mod}  ×{n}")
    from collections import Counter
    keys = Counter(m.get("imagenClave") or ("csv" if not m.get("imagenPrueba") and not m["imagen"].endswith(".svg") else "placeholder") for m in modelos)
    n_prueba = sum(1 for m in modelos if m.get("imagenPrueba"))
    n_propia = sum(1 for m in modelos if m.get("imagen") and not m.get("imagenPrueba") and not m["imagen"].endswith(".svg"))
    n_ph = len(modelos) - n_prueba - n_propia
    print()
    print(f"Imágenes: {n_prueba} de prueba, {n_propia} propias del CSV, {n_ph} silueta.")
    for k, n in keys.most_common():
        print(f"  - {k}: {n}")

    if all_skip:
        print()
        print("Omitidos (no son tarjetas de modelo):")
        for s in all_skip:
            print(f"  - {s['marca']} / {s['familia']} / {s['modelo']}  [{s['motivo']}]")


if __name__ == "__main__":
    main()
