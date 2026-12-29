import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { crearIndice } from "./buscador-indice.mjs";

const require = createRequire(import.meta.url);
const B = require("../sitio/js/buscador-core.js");
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const PROHIBIDO = /express|sin costo|mismo d[ií]a/i;

test("ignora acentos y mayúsculas", () => {
  assert.equal(B.norm("Samsúng"), "samsung");
  assert.equal(B.norm("  IPHONE  "), "iphone");
  assert.equal(B.norm("Reparación"), "reparacion");
});

test("la coincidencia exacta va primero y hay como máximo 10", () => {
  const idx = [
    { n: "iPhone 15 Pro", d: "Apple · iPhone · Reparación de pantalla", k: "apple iphone 15 pro", u: "/iphone-15-pro/", i: "", t: "Modelo" },
    { n: "iPhone 15", d: "Apple · iPhone · Reparación de pantalla", k: "apple iphone 15", u: "/iphone-15/", i: "/a.webp", t: "Modelo" },
    { n: "iPhone", d: "Reparación de iPhone en Monterrey", k: "iphone apple pantalla", u: "/iphone-reparacion-en-monterrey/", i: "", t: "Marca" },
    { n: "Cambio de pantalla", d: "Reparación de pantalla en Monterrey", k: "pantalla cristal lcd", u: "/servicios/", i: "", t: "Pantalla" },
  ];
  const exacto = B.preparar(idx, "iphóne 15");
  assert.equal(exacto.vacio, false);
  assert.equal(exacto.items[0].u, "/iphone-15/");
  assert.match(B.resaltar(exacto.items[0].n, "iphóne 15"), /<mark>iPhone<\/mark> <mark>15<\/mark>/);

  const muchos = Array.from({ length: 25 }, (_, i) => ({
    n: `Galaxy A${i}`, d: "Samsung · Serie A · Reparación de pantalla", k: "samsung galaxy", u: `/a${i}/`, i: "", t: "Modelo",
  }));
  const lista = B.preparar(muchos, "GALAXY");
  assert.equal(lista.items.length, B.LIMITE);
  assert.equal(lista.total, 25);
});

test("pantalla, vacío y sin resultados", () => {
  const idx = [
    { n: "iPhone 13", d: "Apple · iPhone · Reparación de pantalla", k: "iphone", u: "/iphone-13/", i: "", t: "Modelo" },
    { n: "Cambio de pantalla", d: "Reparación de pantalla de celulares en Monterrey", k: "pantalla cristal", u: "/servicios/", i: "", t: "Pantalla" },
  ];
  assert.equal(B.preparar(idx, "pantalla").items[0].t, "Pantalla");
  assert.equal(B.preparar(idx, "   ").vacio, true);
  const nada = B.preparar(idx, "qqqqxxxxzzzz");
  assert.equal(nada.total, 0);
  assert.equal(nada.vacio, false);
});

test("resalta aunque haya acentos", () => {
  assert.equal(B.resaltar("Reparación", "reparacion"), "<mark>Reparación</mark>");
  assert.equal(B.resaltar("Nada", "zzz"), "Nada");
});

test("sugerencias del catálogo", () => {
  assert.deepEqual(B.SUGERENCIAS, ["iPhone", "Samsung", "pantalla", "Motorola", "Xiaomi", "Galaxy"]);
});

test("el armado del índice rechaza textos y rutas inválidas", () => {
  const items = crearIndice({
    pantallas: [{ n: "Cambio de pantalla", d: "Reparación de pantalla en Monterrey", k: "pantalla", u: "/servicios/", i: "assets/hc/servicio-pantallas.webp" }],
    marcas: [{ n: "Samsung", d: "Reparación de Samsung en Monterrey", k: "samsung galaxy", u: "/reparacion-de-celular-samsung-monterrey/", i: "assets/hc/marcas/v69t-samsung.webp" }],
    modelos: [{ n: "Samsung Galaxy A54", d: "Samsung · Serie A · Reparación de pantalla", k: "samsung a54", u: "/a54-5g/", i: "assets/hc/modelos/prueba/samsung-a.webp" }],
  });
  assert.equal(items[0].t, "Pantalla");
  assert.equal(items[2].i, "/assets/hc/modelos/prueba/samsung-a.webp");
  assert.equal(PROHIBIDO.test(JSON.stringify(items)), false);
  assert.throws(() => crearIndice({ modelos: [{ n: "Mismo día", d: "x", k: "", u: "/x/", i: "" }] }));
  assert.throws(() => crearIndice({ marcas: [{ n: "Samsung", d: "x", k: "", u: "relativa", i: "" }] }));
});

test("el sitio generado incluye el buscador y conserva GTM", () => {
  const html = fs.readFileSync(path.join(ROOT, "site/index.html"), "utf8");
  const visible = html.replace(/<!--[\s\S]*?-->/g, "");
  assert.match(html, /css\/buscador\.css\?v=2/);
  assert.match(html, /js\/buscador-core\.js\?v=1/);
  assert.match(html, /js\/buscador\.js\?v=2/);
  assert.match(html, /class="ico-btn bq-btn"/);
  assert.match(html, /class="btn btn-main btn-cotiza" href="\/modelos\/">Cotiza tu reparación<\/a>/);
  assert.doesNotMatch(html, /btn-cotiza" href="https:\/\/wa\.me/);
  assert.match(html, /class="mnav-buscar bq-btn"/);
  assert.match(visible, /GTM-WXGPKQRD/);
  assert.doesNotMatch(visible, /clarity\.ms\/tag/);
  assert.doesNotMatch(visible, /googletagmanager\.com\/gtag\/js/);
  assert.equal(PROHIBIDO.test(visible), false);

  const menu = html.split('<nav class="nav"')[1].split("</nav>")[0];
  const mnav = html.split('<nav class="mnav"')[1].split("</nav>")[0];
  assert.equal([...menu.matchAll(/<a\b/g)].length, 7);
  const textos = [...mnav.matchAll(/<a href="[^"]+"(?: data-scroll="[^"]+")?>([^<]+)<\/a>/g)].map(m => m[1]);
  assert.deepEqual(textos, ["Servicios", "Marcas", "¿Cómo funciona?", "Garantía", "Preguntas", "Nosotros", "Contacto"]);

  const app = fs.readFileSync(path.join(ROOT, "site/js/app.js"), "utf8");
  assert.match(app, /Cotizar reparación/);
  const modelo = fs.readFileSync(path.join(ROOT, "site/iphone-15/index.html"), "utf8");
  assert.match(modelo, /js\/buscador\.js\?v=2/);
  const ui = fs.readFileSync(path.join(ROOT, "site/js/buscador.js"), "utf8");
  assert.match(ui, /aria-label="Cerrar búsqueda"/);
  assert.match(ui, /class="bq__x-esc">Esc</);
  assert.match(ui, /class="bq__x-ico" aria-hidden="true">×</);
  assert.match(modelo, /GTM-WXGPKQRD/);
  assert.match(modelo, /Cotizar reparación/);
});

test("el índice real busca marcas, modelos y pantalla", () => {
  const file = path.join(ROOT, "site/buscador-indice.json");
  const idx = JSON.parse(fs.readFileSync(file, "utf8"));
  assert.ok(idx.length > 1000);
  const urls = new Set();
  for (const it of idx) {
    assert.ok(it.n && it.u.startsWith("/") && it.t);
    assert.equal(PROHIBIDO.test(`${it.n} ${it.d} ${it.k}`), false);
    assert.equal(urls.has(it.u), false, it.u);
    urls.add(it.u);
  }
  const iphone = B.preparar(idx, "IPHÓNE 15");
  assert.equal(iphone.items[0].n, "iPhone 15");
  assert.equal(iphone.items[0].u, "/iphone-15/");
  assert.equal(iphone.items[0].t, "Modelo");
  assert.equal(fs.existsSync(path.join(ROOT, "site/iphone-15/index.html")), true);

  const marca = B.preparar(idx, "samsúng");
  assert.equal(marca.items[0].t, "Marca");
  assert.equal(marca.items[0].u, "/reparacion-de-celular-samsung-monterrey/");
  assert.ok(marca.total > B.LIMITE);
  assert.equal(marca.items.length, B.LIMITE);

  const pantalla = B.preparar(idx, "pantalla");
  assert.equal(pantalla.items[0].t, "Pantalla");
  assert.equal(pantalla.items[0].u, "/servicios/");
  assert.equal(B.preparar(idx, "qqqqxxxxzzzz").total, 0);

  const lcd = B.preparar(idx, "all iphone lcds");
  assert.equal(lcd.items[0].u, "/all-iphone-lcds/");
  const tabCode = B.preparar(idx, "SM-X230");
  assert.equal(tabCode.items[0].u, "/tab-a11-plus-11-0-2025/");
  const phoneCode = B.preparar(idx, "XT2625-1");
  assert.equal(phoneCode.items[0].u, "/g47-xt2625-2026/");
  const xiaomiCode = B.preparar(idx, "2602EPTC0G");
  assert.equal(xiaomiCode.items[0].u, "/xiaomi-17t-pro/");
  const honorCode = B.preparar(idx, "MRK-NX1");
  assert.equal(honorCode.items[0].u, "/honor-600-smart-2026/");
  const oppoCode = B.preparar(idx, "CPH2529");
  assert.equal(oppoCode.items[0].u, "/a98-5g/");
  const pixelCode = B.preparar(idx, "G4HCD");
  assert.equal(pixelCode.items[0].u, "/pixel-11-pro-xl/");
  assert.equal(fs.existsSync(path.join(ROOT, "site/servicios/index.html")), true);
  assert.equal(fs.existsSync(path.join(ROOT, "site/css/buscador.css")), true);
  assert.equal(fs.existsSync(path.join(ROOT, "site/js/buscador.js")), true);
});
