#!/usr/bin/env node
// v73 · Fuente única de Hospital Celular (maqueta replica-ludis) -> dos salidas.
// Basado en el build.mjs del bot SEO (capa SEO de producción v70, 1-dic-2026), integrado a la maqueta.
// Uso (desde /workspace/hospitalcelular/replica-ludis):
//   node scripts/build-produccion.mjs produccion   -> ./site/         (Hostinger, Método B: sin noindex, etiquetas hc ocultas, GTM, .htaccess, robots con sitemap, sin vercel.json)
//   node scripts/build-produccion.mjs vista        -> ./vista-previa/ (Vercel: noindex, etiquetas hc visibles, robots Disallow, sin GTM, vercel.json)
// Diferencias contra el build.mjs del bot SEO: Honor vuelve a estar publicada (sin el 301 a inicio),
// landings completas de Motorola y Honor (diseño de la maqueta v72), horario en el JSON-LD, rutas de modelo
// fijadas a las de producción (scripts/rutas-produccion-v70.json) y versión de assets tomada de index.html.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { crearIndice } from "./buscador-indice.mjs";

const PROJ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = path.join(PROJ, "sitio");
const MODE = process.argv[2] === "produccion" ? "produccion" : "maqueta";
const OUT = path.resolve(process.argv[3] || path.join(PROJ, MODE === "produccion" ? "site" : "vista-previa"));
const PINNED = JSON.parse(fs.readFileSync(path.join(PROJ, "scripts/rutas-produccion-v70.json"), "utf8")).modelos;
const DOMAIN = "https://hospitalcelular.net";
const TODAY = new Date().toISOString().slice(0, 10);
const TEL = "tel:+528183707373";
const WA = t => "https://wa.me/528111138300?text=" + encodeURIComponent(t);
const SKIP = new Set(["scripts", "salida", "vercel.json", ".vercel", ".git", "node_modules", ".htaccess", "LEEME-SEO.md", ".DS_Store"]);

const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fold = s => String(s || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const slugify = s => fold(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "modelo";

// ---------- datos ----------
const raw = fs.readFileSync(path.join(ROOT, "js/modelos.js"), "utf8");
const DATA = JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1));
const MODELOS = DATA.modelos || [];

const SERVICIOS = [
  ["Cambio de pantalla", "Reparamos o sustituimos la pantalla de tu equipo. Te explicamos el servicio y el tiempo estimado al revisarlo."],
  ["Batería", "Si la batería ya no dura o el equipo se apaga solo, la revisamos y te indicamos la reparación recomendada."],
  ["Cámara", "Atendemos fallas de cámara, enfoque o imagen. El diagnóstico se confirma al revisar el equipo."],
  ["Puerto de carga", "Si tu equipo no carga o el puerto falla, lo revisamos y te explicamos cómo proceder."],
  ["Microsoldadura", "Reparación a nivel componente cuando el daño lo permite. Te informamos antes de comenzar."],
  ["Diagnóstico", "Revisamos tu equipo y te explicamos el servicio antes de comenzar."],
];

// Páginas de marca en sus URLs históricas (las que Google ya posiciona, según Search Console).
const M = (key, p, nombre, filtro, title, desc, extra = {}) => ({ key, path: p, nombre, filtro, title, desc, ...extra });
const descMarca = n => `Reparamos ${n} en Monterrey: pantalla, batería, cámara y puerto de carga. Garantía por escrito. Busca tu modelo y cotiza por WhatsApp.`;
const descSinCat = n => `Reparación de celulares ${n} en Monterrey: pantalla, batería, cámara y puerto de carga. Garantía por escrito. Cotiza por WhatsApp.`;
const tMarca = n => { const a = `Reparación de Celulares ${n} en Monterrey | Hospital Celular`; return a.length <= 60 ? a : `Reparación de Celulares ${n} en Monterrey`; };
const byBrand = id => m => m.marcaId === id;
const BRANDS = [
  M("samsung", "/reparacion-de-celular-samsung-monterrey/", "Samsung", m => m.marcaId === "samsung" && !/^Tab /.test(m.familia || ""), "Reparación de Samsung en Monterrey, con Garantía por Escrito", "Reparación de celulares Samsung en Monterrey: pantalla, batería, cámara, puerto de carga y microsoldadura. Garantía por escrito. Cotiza por WhatsApp.", { marcaId: "samsung" }),
  // v78: la loseta «Samsung Tab» de Modelos tiene página propia (series Tab Serie A y Tab Serie S).
  M("samsungtab", "/samsung-galaxy-tab-reparacion-monterrey/", "Samsung Galaxy Tab", m => m.marcaId === "samsung" && /^Tab /.test(m.familia || ""), "Reparación Samsung Galaxy Tab Monterrey | Hospital Celular", "Reparamos Samsung Galaxy Tab en Monterrey: pantalla, batería y puerto de carga. Garantía por escrito. Elige tu modelo y cotiza por WhatsApp.", { marcaId: "samsung", sustantivo: "tableta", logo: "assets/hc/marcas/v78-samsung-tab.webp" }),
  M("motorola", "/reparacion-de-celular-motorola-en-monterrey/", "Motorola", byBrand("motorola"), tMarca("Motorola"), descMarca("Motorola"), { marcaId: "motorola", completa: true, logo: "assets/hc/marcas/v69-motorola.webp", series: "Moto G, Edge o Razr" }),
  M("iphone", "/iphone-reparacion-en-monterrey/", "iPhone", m => m.marcaId === "apple" && (m.familia === "iPhone" || m.familia === "Otros"), "Reparación de iPhone en Monterrey, con Garantía por Escrito", "Reparación de iPhone en Monterrey: pantalla, batería, cámara, puerto de carga y microsoldadura, con garantía por escrito. Cotiza por WhatsApp.", { marcaId: "apple", catalogo: "#/modelos?marca=apple&serie=iPhone" }),
  M("xiaomi", "/reparacion-de-celular-xiaomi-en-monterrey/", "Xiaomi", byBrand("xiaomi"), "Reparación de Xiaomi en Monterrey, con Garantía por Escrito", "Reparación de celulares Xiaomi en Monterrey: pantalla, batería, cámara, puerto de carga y microsoldadura. Garantía por escrito. Cotiza por WhatsApp.", { marcaId: "xiaomi" }),
  M("redmi", "/reparacion-de-celular-redmi-en-monterrey/", "Redmi", byBrand("redmi"), tMarca("Redmi"), descMarca("Redmi"), { marcaId: "redmi" }),
  M("poco", "/reparacion-de-celular-poco-en-monterrey/", "POCO", byBrand("poco"), tMarca("POCO"), descMarca("POCO"), { marcaId: "poco" }),
  M("honor", "/reparacion-de-celular-honor-en-monterrey/", "Honor", byBrand("honor"), tMarca("Honor"), descMarca("Honor"), { marcaId: "honor", completa: true, logo: "assets/hc/marcas/v69-honor.webp", series: "Honor, Honor X, Magic o Play" }),
  M("pixel", "/reparacion-de-celular-google-pixel-en-monterrey/", "Google Pixel", byBrand("pixel"), "Reparación de Google Pixel en Monterrey | Hospital Celular", descMarca("Google Pixel"), { marcaId: "pixel" }),
  M("oppo", "/reparacion-de-celular-oppo-en-monterrey/", "OPPO", byBrand("oppo"), tMarca("OPPO"), descMarca("OPPO"), { marcaId: "oppo" }),
  M("oneplus", "/reparacion-de-celulare-oneplus-en-monterrey/", "OnePlus", byBrand("oneplus"), tMarca("OnePlus"), descMarca("OnePlus"), { marcaId: "oneplus" }),
  M("realme", "/reparacion-celular-realme-monterrey/", "Realme", byBrand("realme"), tMarca("Realme"), descMarca("Realme"), { marcaId: "realme" }),
  M("huawei", "/reparacion-de-celular-huawei-monterrey/", "Huawei", byBrand("huawei"), tMarca("Huawei"), descMarca("Huawei"), { marcaId: "huawei" }),
  M("lenovo", "/reparacion-de-celular-lenovo-en-monterrey/", "Lenovo", byBrand("lenovo"), tMarca("Lenovo"), descMarca("Lenovo"), { marcaId: "lenovo" }),
  M("zte", "/reparacion-de-celular-zte-monterrey/", "ZTE", byBrand("zte"), tMarca("ZTE"), descMarca("ZTE"), { marcaId: "zte" }),
  M("lg", "/reparacion-de-celular-lg-en-monterrey/", "LG", byBrand("lg"), tMarca("LG"), descMarca("LG"), { marcaId: "lg" }),
  M("alcatel", "/reparacion-de-celular-alcatel-en-monterrey/", "Alcatel", byBrand("alcatel"), tMarca("Alcatel"), descMarca("Alcatel"), { marcaId: "alcatel" }),
  M("applewatch", "/apple-watch-reparacion-monterrey/", "Apple Watch", m => m.marcaId === "apple" && /^Apple Watch/.test(m.familia || ""), "Reparación de Apple Watch en Monterrey | Hospital Celular", "Reparamos Apple Watch en Monterrey: pantalla, batería y más. Garantía por escrito. Busca tu modelo y cotiza por WhatsApp al (81) 1113 8300.", { catalogo: "#/modelos?marca=apple&q=Apple%20Watch", sustantivo: "reloj" }),
  M("ipad", "/ipad-reparacion-monterrey/", "iPad", m => m.marcaId === "apple" && /^iPad/.test(m.familia || ""), "Reparación de iPad en Monterrey | Hospital Celular", "Reparamos iPad, iPad Air, iPad Pro y iPad Mini en Monterrey: pantalla, batería y puerto de carga. Garantía por escrito. Cotiza por WhatsApp.", { catalogo: "#/modelos?marca=apple&q=iPad", sustantivo: "iPad" }),
];
const BRAND_BY_MARCA = { samsung: "samsung", motorola: "motorola", honor: "honor", xiaomi: "xiaomi", redmi: "redmi", poco: "poco", pixel: "pixel", oppo: "oppo", oneplus: "oneplus", realme: "realme", huawei: "huawei", lenovo: "lenovo", zte: "zte", lg: "lg", alcatel: "alcatel" };
const brandForModel = m => {
  if (m.marcaId === "samsung" && /^Tab /.test(m.familia || "")) return BRANDS.find(b => b.key === "samsungtab");
  if (m.marcaId === "apple") {
    if (m.familia === "iPhone") return BRANDS.find(b => b.key === "iphone");
    if (/^iPad/.test(m.familia || "")) return BRANDS.find(b => b.key === "ipad");
    if (/^Apple Watch/.test(m.familia || "")) return BRANDS.find(b => b.key === "applewatch");
    return BRANDS.find(b => b.key === "iphone");
  }
  return BRANDS.find(b => b.key === BRAND_BY_MARCA[m.marcaId]) || null;
};

// Secundarias (stubs de la SPA con URL real)
const SECUNDARIAS = [
  { path: "/servicios/", route: "servicios", nombre: "Servicios", h1: "Reparación de celulares en Monterrey: servicios", title: "Cambio de Pantalla y Batería en Monterrey | Hospital Celular", desc: "Cambio de pantalla, batería, cámara y puerto de carga, microsoldadura y diagnóstico en Monterrey. Garantía por escrito. Cotiza por WhatsApp." },
  { path: "/modelos/", route: "modelos", nombre: "Marcas", h1: "Marcas de celular que reparamos en Monterrey", title: "Marcas de Celular que Reparamos en Monterrey", desc: "Reparamos iPhone, Samsung, Xiaomi, Redmi, Huawei, OPPO, Motorola y más en Monterrey. Busca tu modelo y cotiza tu reparación por WhatsApp." },
  { path: "/preguntas-frecuentes/", route: "ayuda", nombre: "Preguntas frecuentes", h1: "Preguntas frecuentes sobre reparación de celulares", title: "Preguntas Frecuentes sobre Reparación | Hospital Celular", desc: "Resolvemos tus dudas sobre reparación de celulares en Monterrey: diagnóstico, tiempos, garantía por escrito y cómo agendar. Escríbenos." },
  { path: "/nosotros/", route: "nosotros", nombre: "Nosotros", h1: "Taller de reparación de celulares en Monterrey", title: "Taller de Reparación de Celulares en Mitras, Monterrey", desc: "Hospital Celular: taller de reparación de celulares en Monterrey, especialistas en microsoldadura y reparación a nivel componente." },
  { path: "/contacto/", route: "contacto", nombre: "Contacto", h1: "Contacto y ubicación en Monterrey", title: "Contacto y Ubicación en Monterrey | Hospital Celular", desc: "Visítanos en Jaumave #4269, Col. Jardín de las Mitras, Monterrey. Llama al (81) 8370 7373 o escríbenos por WhatsApp para cotizar.", local: true },
  { path: "/recuperacion-de-datos/", route: "recuperacion", nombre: "Recuperación de datos", h1: "Recuperación de datos de celular en Monterrey", title: "Recuperación de Datos de Celular en Monterrey", desc: "Recuperación de información de celulares en Monterrey en Hospital Celular. Cotiza tu caso por WhatsApp al (81) 1113 8300.", metaDesc: "Recuperación de datos de celulares en Monterrey: información de iPhone o Android mojados o con cortocircuito, fotos, contactos y mensajes. Cotiza por WhatsApp." },
];

// Redirecciones 301: URLs con typo / duplicadas -> URL histórica
const REDIRECTS = [
  ["/index.html", "/"],
  ["/iphone-reparaciones-monterrey", "/iphone-reparacion-en-monterrey/"],
  ["/samsung-reparacion-monterrey", "/reparacion-de-celular-samsung-monterrey/"],
  ["/huawei-reparaciones-moterrey", "/reparacion-de-celular-huawei-monterrey/"],
  ["/xiaomi-reparaciones-moterrey", "/reparacion-de-celular-xiaomi-en-monterrey/"],
  ["/motorola-reparaciones-moterrey", "/reparacion-de-celular-motorola-en-monterrey/"],
  ["/lg-reparaciones-monterrey", "/reparacion-de-celular-lg-en-monterrey/"],
  ["/alcatel-reparaciones-moterrey", "/reparacion-de-celular-alcatel-en-monterrey/"],
  ["/google-pixel-reparaciones-monterrey", "/reparacion-de-celular-google-pixel-en-monterrey/"],
  ["/oppo-reparaciones-monterrey", "/reparacion-de-celular-oppo-en-monterrey/"],
  ["/one-plus-reparaciones-monterrey", "/reparacion-de-celulare-oneplus-en-monterrey/"],
  ["/realme-reparaciones-monterrey", "/reparacion-celular-realme-monterrey/"],
  ["/lenovo-reparaciones-monterrey", "/reparacion-de-celular-lenovo-en-monterrey/"],
  ["/zte-reparaciones-monterrey", "/reparacion-de-celular-zte-monterrey/"],
  ["/reporacion-de-celular-zte-monterrey", "/reparacion-de-celular-zte-monterrey/"],
  ["/apple-whatch-reparacion-monterrey", "/apple-watch-reparacion-monterrey/"],
  ["/reparacion-ipad-monterrey", "/ipad-reparacion-monterrey/"],
  ["/readme-reparaciones-monterrey", "/reparacion-de-celular-redmi-en-monterrey/"],
  ["/reparacion-de-celular-htc-en-monterrey", "/modelos/"],
  ["/responde", "/"],
  // 17-dic-2026 (aprobado por John): modelo duplicado. /redmi-redmi-10/ era una copia de /redmi-10/ -> 301 a la canonica.
  ["/redmi-redmi-10", "/redmi-10/"],
  // Marcas sin modelos en el catálogo, retiradas el 1-dic-2026 (decisión de John): 301 a inicio.
  // v73: Honor vuelve (159 modelos reales). Se quitó el 301 de /reparacion-de-celular-honor-en-monterrey a inicio
  // y la URL vieja con typo apunta a la landing nueva.
  ["/honor-reparaciones-moterrey", "/reparacion-de-celular-honor-en-monterrey/"],
  ["/cubot-reparaciones-monterrey", "/"],
  ["/reparacion-de-celular-cubot-en-monterrey", "/"],
  ["/hisense-reparaciones-monterrey", "/"],
  ["/reparacion-de-celular-hisense-en-monterrey", "/"],
  ["/infinix-reparaciones-monterrey", "/"],
  ["/reparacion-de-celular-infinix-en-monterrey", "/"],
  ["/lanix-reparaciones-monterrey", "/"],
  ["/reparacion-de-celular-lanix-en-monterrey", "/"],
  ["/nokia-reparaciones-monterrey", "/"],
  ["/reparacion-de-celular-nokia-en-monterrey", "/"],
  ["/sony-reparaciones-monterrey", "/"],
  ["/reparacion-de-celular-sony-monterrey", "/"],
  ["/tecno-reparaciones-monterrey", "/"],
  ["/reparacion-de-celular-tecno-monterrey", "/"],
  ["/vivo-reparaciones-monterrey", "/"],
  ["/reparacion-de-celular-vivo-monterrey", "/"],
  ["/wiko-reparaciones-monterrey", "/"],
  ["/reparacion-de-celular-wiko-en-monterrey", "/"],
  ["/reparacion-de-celular-tcl", "/"],
  ["/reparacion-de-celular-tcl-monterrey", "/"],
  ...["watch-active-2-40mm", "watch-active-2-44mm", "watch-6-samsung-classic-43mm", "watch-gear-s3-frontier", "watch-gear-s3-classic", "watch-4-classic-46mm", "watch-6-40-mm", "watch-3-45mm", "watch-5-40mm"]
    .map(s => [`/${s}`, "/reparacion-de-celular-samsung-monterrey/"]),
];
// v73: modelos publicados en v70 que ya no están en el catálogo (4 Motorola de ejemplo) -> su modelo real equivalente
// (o, si no hay, la landing de su marca).
const EQUIVALENTE = { "/moto-g84/": "/g84-xt2347-2023/", "/moto-g54/": "/g54-xt2343-2023/", "/edge-40/": "/edge-40-xt2303-2023/", "/razr-40/": "/razr-40-xt2323-2023/" };
{
  const ids = new Set(MODELOS.map(m => m.id));
  const vivos = new Set(Object.entries(PINNED).filter(([id]) => ids.has(id)).map(([, p]) => p));
  for (const [id, p] of Object.entries(PINNED)) {
    if (ids.has(id) || vivos.has(p)) continue;
    if (REDIRECTS.some(([src]) => src.replace(/\/$/, "") === p.replace(/\/$/, ""))) continue; // 17-dic-2026: ya tiene 301 explícito (p. ej. /redmi-redmi-10/ -> /redmi-10/)
    const marca = id.split("-")[0];
    const b = BRANDS.find(x => x.marcaId === marca);
    REDIRECTS.push([p.replace(/\/$/, ""), EQUIVALENTE[p] || (b ? b.path : "/modelos/")]);
  }
}
const REDIRECT_SOURCES = new Set(REDIRECTS.map(r => r[0].replace(/\/$/, "")));

// Rutas que ya usaba el generador original (para conservar los mismos slugs de modelo)
const OLD_STUB_PATHS = ["contacto", "preguntas-frecuentes", "recuperacion-de-datos", "iphone-reparaciones-monterrey", "iphone-reparacion-en-monterrey", "samsung-reparacion-monterrey", "reparacion-de-celular-samsung-monterrey", "huawei-reparaciones-moterrey", "xiaomi-reparaciones-moterrey", "motorola-reparaciones-moterrey", "lg-reparaciones-monterrey", "alcatel-reparaciones-moterrey", "google-pixel-reparaciones-monterrey", "oppo-reparaciones-monterrey", "one-plus-reparaciones-monterrey", "realme-reparaciones-monterrey", "lenovo-reparaciones-monterrey", "zte-reparaciones-monterrey", "apple-whatch-reparacion-monterrey", "reparacion-ipad-monterrey", "readme-reparaciones-monterrey", "honor-reparaciones-moterrey", "cubot-reparaciones-monterrey", "hisense-reparaciones-monterrey", "infinix-reparaciones-monterrey", "lanix-reparaciones-monterrey", "nokia-reparaciones-monterrey", "sony-reparaciones-monterrey", "tecno-reparaciones-monterrey", "vivo-reparaciones-monterrey", "wiko-reparaciones-monterrey", "reparacion-de-celular-tcl", "reparacion-de-celular-motorola-en-monterrey"];

// ---------- títulos de modelo (plantilla) ----------
const cleanName = n => String(n || "").replace(/\s*\(NEW\)/i, "").replace(/"/g, "″").replace(/\)″$/, ")").replace(/\s+/g, " ").trim();
function fullName(m) {
  let n = cleanName(m.nombre || m.modelo);
  if (m.marcaId === "apple") return /^(iPhone|iPad|Apple)/.test(n) ? n : "Apple " + n;
  const b = m.marca === "Google Pixel" ? "Pixel" : (m.marca || "");
  if (b && !fold(n).startsWith(fold(b).split(" ")[0])) n = (m.marcaId === "pixel" ? "Google " : b + " ") + n;
  return n;
}
function modelTitle(m) {
  const f = fullName(m);
  for (const t of [`Reparación ${f} en Monterrey | Hospital Celular`, `Reparación ${f} Monterrey | Hospital Celular`, `Reparación ${f} en Monterrey`, `Reparación ${f} Monterrey`, `Reparación ${f}`]) if (t.length <= 60) return t;
  return `Reparación ${f}`.slice(0, 60);
}
function modelDesc(m) {
  const f = fullName(m);
  for (const d of [`Reparación de ${f} en Monterrey: pantalla, batería, cámara y puerto de carga. Garantía por escrito. Cotiza por WhatsApp (81) 1113 8300.`, `Reparación de ${f} en Monterrey: pantalla, batería, cámara y carga. Garantía por escrito. Cotiza por WhatsApp.`, `Reparación de ${f} en Monterrey. Pantalla, batería y más, con garantía por escrito. Cotiza por WhatsApp.`]) if (d.length <= 155) return d;
  return `Reparación de ${f} en Monterrey. Cotiza por WhatsApp.`;
}

// 23-dic-2026 (fase 2, puntos 3 y 4; orden de John: sin añadir ni quitar información visible):
// solo <title>, meta description, og:* y JSON-LD. Marcas excluidas por la tarjeta: Motorola, ZTE, LG y Alcatel.
const SEO_EXCLUIDAS = new Set(["motorola", "zte", "lg", "alcatel"]);
// Título: «Reparación X» -> «Reparación de X» (como el H1 «Reparación de X en Monterrey» y las consultas reales),
// solo si cabe en 60 caracteres sin perder «| Hospital Celular» ni «en Monterrey».
function seoModelTitle(m, t) {
  if (SEO_EXCLUIDAS.has(m.marcaId)) return t;
  if (!t.startsWith("Reparación ") || t.startsWith("Reparación de ") || !t.includes("en Monterrey")) return t;
  const c = "Reparación de " + t.slice("Reparación ".length);
  return c.length <= 60 ? c : t;
}
// Descripción: se agregan servicios/datos que ya aparecen en la ficha (microsoldadura; WhatsApp (81) 1113 8300), máx. 160.
function seoModelDesc(m, d) {
  if (SEO_EXCLUIDAS.has(m.marcaId)) return d;
  let c = d;
  if (c.includes("puerto de carga. Garantía por escrito.")) c = c.replace("puerto de carga. Garantía por escrito.", "puerto de carga y microsoldadura. Garantía por escrito.");
  else if (c.endsWith("cámara y carga. Garantía por escrito. Cotiza por WhatsApp.")) c = c.replace("cámara y carga. Garantía por escrito. Cotiza por WhatsApp.", "cámara, puerto de carga y microsoldadura, con garantía por escrito. Cotiza por WhatsApp.");
  return c.length <= 160 ? c : d;
}

// ---------- JSON-LD ----------
const NEGOCIO = {
  "@context": "https://schema.org", "@type": "LocalBusiness", "@id": `${DOMAIN}/#negocio`,
  name: "Hospital Celular", url: `${DOMAIN}/`,
  description: "Reparación de celulares en Monterrey: pantalla, batería, cámara, puerto de carga y microsoldadura, con garantía por escrito.",
  image: `${DOMAIN}/assets/hc/hero-tecnico.webp`, logo: `${DOMAIN}/assets/hc/logo-v3-800.png`,
  telephone: "+52 81 8370 7373", email: "info@hospitalcelular.net",
  contactPoint: [
    { "@type": "ContactPoint", contactType: "customer service", name: "Llamadas", telephone: "+52 81 8370 7373", email: "info@hospitalcelular.net", areaServed: "MX", availableLanguage: "es" },
    { "@type": "ContactPoint", contactType: "customer service", name: "WhatsApp", telephone: "+52 81 1113 8300", url: "https://wa.me/528111138300", areaServed: "MX", availableLanguage: "es" },
  ],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "20:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "15:00" },
  ],
  address: { "@type": "PostalAddress", streetAddress: "Jaumave 4269, Col. Jardín de las Mitras", addressLocality: "Monterrey", addressRegion: "Nuevo León", addressCountry: "MX" },
  areaServed: { "@type": "City", name: "Monterrey" },
  sameAs: ["https://www.facebook.com/hospitalcelular.net", "https://www.instagram.com/hospitalcelular/"],
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Servicios de reparación", itemListElement: SERVICIOS.map(([n]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })) },
};
const crumbs = list => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: list.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: DOMAIN + p })) });
const servicio = (nombre, p) => ({ "@context": "https://schema.org", "@type": "Service", serviceType: `Reparación de ${nombre}`, name: `Reparación de ${nombre} en Monterrey`, url: DOMAIN + p, provider: { "@id": `${DOMAIN}/#negocio` }, areaServed: { "@type": "City", name: "Monterrey" } });
const ld = objs => objs.map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n");
// 23-dic-2026: Service con los servicios que la landing ya muestra (tarjetas «Servicios para tu …») y la dirección del taller.
const OFERTAS_SERVICIOS = { "@type": "OfferCatalog", name: "Servicios de reparación", itemListElement: SERVICIOS.map(([n]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })) };
const SEO_LANDINGS = new Set(["samsung", "iphone", "xiaomi"]);
const servicioLanding = (b) => ({ ...servicio(b.nombre, b.path), description: `Reparamos ${b.nombre}: cambio de pantalla, batería, cámara, puerto de carga y microsoldadura, con garantía por escrito.`, hasOfferCatalog: OFERTAS_SERVICIOS });
const servicioModelo = (f, p, image) => ({ "@context": "https://schema.org", "@type": "Service", serviceType: `Reparación de ${f}`, name: `Reparación de ${f} en Monterrey`, description: `Cambio de pantalla, batería, cámara, puerto de carga y microsoldadura para tu ${f}, con garantía por escrito.`, url: DOMAIN + p, provider: { "@id": `${DOMAIN}/#negocio` }, areaServed: { "@type": "City", name: "Monterrey" }, ...(image ? { image } : {}) });
const servicioRecuperacion = (p) => ({
  "@context": "https://schema.org", "@type": "Service", serviceType: "Recuperación de datos de celular", name: "Recuperación de datos de celular en Monterrey",
  description: "Recuperación de información de celulares en Monterrey en Hospital Celular.", url: DOMAIN + p,
  provider: { "@id": `${DOMAIN}/#negocio` }, areaServed: { "@type": "City", name: "Monterrey" },
});

// ---------- plantilla ----------
let TEMPLATE = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const VER = (TEMPLATE.match(/css\/hc-home\.css\?v=(\d+)/) || [])[1] || "0";
function setHead(t, { title, desc, p, image }) {
  t = t.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  t = t.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${DOMAIN}${p}">`);
  t = t.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`);
  t = t.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`);
  t = t.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`);
  if (image) t = t.replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${esc(image)}">`);
  t = t.replace('<meta property="og:type" content="website">', `<meta property="og:type" content="website">\n<meta property="og:url" content="${DOMAIN}${p}">`);
  return t;
}
const withLd = (t, objs) => t.replace("<!--SEO_JSONLD-->", objs.length ? ld(objs) : "");
const bootScript = (route, marcas, q, id) => { const o = { route }; if (marcas) o.marcas = marcas; if (q) o.q = q; if (id) o.id = id; return `<script>window.HC_BOOT=${JSON.stringify(o)};</script>\n`; };

// v80 · el preload de la imagen del hero solo sirve en la portada; en el resto de páginas no se usa.
const sinPreloadHero = t => t.replace(/<link rel="preload" as="image" href="assets\/hc\/hero-v4-bg\.webp[^"]*">\n?/, "");
const setMain = (t, inner) => t.replace(/<main id="app" tabindex="-1">[\s\S]*?<\/main>/, `<main id="app" tabindex="-1">${inner}</main>`);
function stub({ title, desc, p, route, marcas, q, id, pre, objs, image }) {
  let t = sinPreloadHero(setHead(TEMPLATE, { title, desc, p, image }));
  t = withLd(t, objs || []);
  t = t.replace('<script src="js/data.js', bootScript(route, marcas, q, id) + '<script src="js/data.js');
  if (pre) t = setMain(t, pre);
  return t;
}
function rootify(t) {
  return t.replace(/href="(#[^"]*)"/g, (m, h) => (h.startsWith("#/") ? `href="/${h}"` : m));
}
function landingPage({ title, desc, p, main, objs, key }) {
  let t = sinPreloadHero(setHead(TEMPLATE, { title, desc, p }));
  t = withLd(t, objs || []);
  t = rootify(t);
  if (!t.includes("css/hc-landing.css")) t = t.replace(/(<link rel="stylesheet" href="css\/hc-home\.css\?v=[^"]*">)/, `$1\n<link rel="stylesheet" href="css/hc-landing.css?v=${VER}">`);
  t = t.replace("<body>", `<body data-landing="${esc(key)}" data-route="landing">`);
  t = setMain(t, main);
  t = t.replace('<script src="js/data.js', '<script>window.HC_STATIC_PAGE=true;</script>\n<script src="js/data.js');
  return t;
}

// ---------- salida ----------
function copyTree(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    if (SKIP.has(e.name) || e.name === path.basename(OUT)) continue;
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyTree(s, d); else fs.copyFileSync(s, d);
  }
}
fs.rmSync(OUT, { recursive: true, force: true });
copyTree(ROOT, OUT);
// quitar stubs/landing antiguos copiados desde la fuente
fs.rmSync(path.join(OUT, "reparacion-de-celular-motorola-en-monterrey"), { recursive: true, force: true });
fs.rmSync(path.join(OUT, "reparacion-de-celular-honor-en-monterrey"), { recursive: true, force: true });
// 23-dic-2026 (SEO fase 2, punto 5): /favicon.ico en la raíz. Los navegadores y rastreadores lo piden en /favicon.ico
// aunque las páginas declaren <link rel="icon"> a /assets/hc/; antes respondía 404. Se publica el mismo icono (32x32).
fs.copyFileSync(path.join(ROOT, "assets", "hc", "favicon.ico"), path.join(OUT, "favicon.ico"));

const written = []; // {p, kind, prioridad}
function writePage(p, html, kind) {
  const dir = path.join(OUT, p.replace(/^\/|\/$/g, ""));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  written.push({ p, kind });
}

// 1) inicio
// SEO 17-dic-2026: H1 y texto estáticos en la portada (mismo bloque seo-pre que /servicios/); app.js lo reemplaza al cargar.
const PRE_INICIO = `<section class="sec seo-pre"><div class="wrap"><h1>Reparación de celulares en Monterrey</h1><p>En Hospital Celular reparamos tu celular de cualquier marca: cambio de pantalla, batería, centro de carga y fallas de software. Trae tu equipo a nuestro taller en Monterrey o cotiza por WhatsApp.</p><p><a class="btn btn-main btn-cotiza" href="/modelos/">Cotiza tu reparación</a></p></div></section>`;
// SEO 22-dic-2026 (auditoría, punto 5): la portada no pasa por setHead(), así que se le agrega og:url aquí (las internas ya lo traen).
const HOME_HTML = setMain(withLd(TEMPLATE, [NEGOCIO]), PRE_INICIO).replace(
  '<a class="btn btn-main" href="https://wa.me/528111138300?text=Hola%2C%20quiero%20cotizar%20una%20reparaci%C3%B3n." target="_blank" rel="noopener">Cotiza tu reparación</a>',
  '<a class="btn btn-main" href="/modelos/">Cotiza tu reparación</a>'
);
fs.writeFileSync(path.join(OUT, "index.html"), HOME_HTML.includes('property="og:url"') ? HOME_HTML : HOME_HTML.replace('<meta property="og:type" content="website">', `<meta property="og:type" content="website">\n<meta property="og:url" content="${DOMAIN}/">`));
written.push({ p: "/", kind: "inicio" });

// 2) rutas de modelo (mismos slugs que el generador original)
const used = new Set(OLD_STUB_PATHS);
for (const b of BRANDS) used.add(b.path.replace(/^\/|\/$/g, ""));
SECUNDARIAS.forEach(s => used.add(s.path.replace(/^\/|\/$/g, "")));
used.add("aviso-de-confidencialidad");
const RUTA_MODELO = {};
// v73: primero las rutas ya publicadas (no cambian), luego las nuevas evitando choques.
for (const m of MODELOS) if (PINNED[m.id]) { RUTA_MODELO[m.id] = PINNED[m.id]; used.add(PINNED[m.id].replace(/^\/|\/$/g, "")); }
for (const m of MODELOS) {
  if (RUTA_MODELO[m.id]) continue;
  const nombre = m.nombre || m.modelo || "";
  let slug = slugify(nombre);
  if (used.has(slug) && !OLD_STUB_PATHS.includes(slug)) {
    const alt = slugify((m.marca || "") + " " + nombre);
    if (!used.has(alt)) slug = alt; else { let n = 2; while (used.has(`${slug}-${n}`)) n++; slug = `${slug}-${n}`; }
  } else if (OLD_STUB_PATHS.includes(slug)) {
    const alt = slugify((m.marca || "") + " " + nombre); slug = used.has(alt) ? `${alt}-2` : alt;
  }
  used.add(slug);
  RUTA_MODELO[m.id] = `/${slug}/`;
}
const RUTA_MARCA = {};
for (const b of BRANDS) if (b.marcaId && !RUTA_MARCA[b.marcaId]) RUTA_MARCA[b.marcaId] = b.path;
// 17-dic-2026: un modelo cuya ruta es un 301 hacia otra ruta de modelo (duplicado) enlaza directo a la canonica.
const RUTAS_VIVAS = new Set(Object.values(RUTA_MODELO).filter(p => !REDIRECT_SOURCES.has(p.replace(/\/$/, ""))));
const REDIRECT_DEST = Object.fromEntries(REDIRECTS.map(([src, d]) => [src.replace(/\/$/, ""), d]));
const RUTA_MODELO_JS = Object.fromEntries(Object.entries(RUTA_MODELO).map(([id, p]) => { const d = REDIRECT_DEST[p.replace(/\/$/, "")]; return [id, d && RUTAS_VIVAS.has(d) ? d : p]; }));
fs.writeFileSync(path.join(OUT, "js/rutas.js"), `/* Generado por scripts/build.mjs — rutas reales de modelos y marcas (SEO). */\nwindow.HC_RUTAS=${JSON.stringify({ modelos: RUTA_MODELO_JS, marcas: RUTA_MARCA })};\n`);

// 3) secundarias
for (const s of SECUNDARIAS) {
  /* 22-dic-2026 (auditoría SEO, punto 2): /recuperacion-de-datos/ trae en el HTML estático el mismo texto de
     recuperación de información de las preguntas frecuentes (js/data.js), que app.js pinta en su vista propia. */
  const rawHC = fs.readFileSync(path.join(ROOT, "js/data.js"), "utf8");
  const FAQ_HC = (new Function("window", rawHC + "\nreturn window.HC;")({}) || {}).faq || [];
  const RECUP_FAQ = ((FAQ_HC.find(([q]) => /^Recuperación de información/.test(q)) || [])[1] || "");
  const RECUP_HTML = RECUP_FAQ.split(/<br\s*\/?>\s*<br\s*\/?>/).map(t => t.trim()).filter(Boolean).map(t => `<p>${t}</p>`).join("");
  const pre = s.path === "/recuperacion-de-datos/"
    ? `<section class="sec seo-pre"><div class="wrap"><h1>${esc(s.h1)}</h1><p>${esc(s.desc)}</p>${RECUP_HTML}</div></section>`
    : `<section class="sec seo-pre"><div class="wrap"><h1>${esc(s.h1)}</h1><p>${esc(s.desc)}</p></div></section>`;
  const objs = [crumbs([["Inicio", "/"], [s.nombre, s.path]])];
  if (s.local) objs.unshift(NEGOCIO);
  if (s.path === "/recuperacion-de-datos/") objs.unshift(servicioRecuperacion(s.path));
  writePage(s.path, stub({ title: s.title, desc: s.metaDesc || s.desc, p: s.path, route: s.route, pre, objs }), "secundaria");
}

// 4) páginas de marca (contenido estático real)
const FORM_ICO = '<svg class="hc-form-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>';
const WA_ICO = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3 29l7.3-1.9c1.8 1 3.8 1.5 5.8 1.5 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23.1c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4.3 1.1 1.2-4.2-.3-.4c-1-1.6-1.5-3.5-1.5-5.4C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26.1 16 26.1z"/></svg>';
// v78: catálogo dentro de cada página de marca (filtro solo con las series de la marca + cuadrícula de sus modelos).
// El HTML trae la primera página (12 modelos) y la lista completa de enlaces; app.js (initBrandShop) filtra, busca y pagina.
const PER_PAGE = DATA.pagina || 12;
const esTab = m => m && m.marcaId === "samsung" && /^Tab /.test(m.familia || "");
const TAB_SVC_ICOS = [
  ["Pantalla", "pantalla", '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M10 18h4"/></svg>'],
  ["Batería", "bateria", '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="16" height="8" rx="1.5"/><path d="M19 11h2v2h-2"/><path d="M7 12h6"/></svg>'],
  ["Cámara", "camara", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3"/></svg>'],
  ["Puerto", "puerto", '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="4" width="10" height="16" rx="2"/><path d="M10 8h4M10 12h4"/></svg>'],
  ["Micro", "micro", '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="8" height="8" rx="1"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/></svg>'],
];
// Mismos textos que las tarjetas de servicio de la landing (SERVICIOS).
const SVC_POP = {
  Pantalla: ["Cambio de pantalla", "Reparamos o sustituimos la pantalla de tu equipo. Te explicamos el servicio y el tiempo estimado al revisarlo."],
  "Batería": ["Batería", "Si la batería ya no dura o el equipo se apaga solo, la revisamos y te indicamos la reparación recomendada."],
  "Cámara": ["Cámara", "Atendemos fallas de cámara, enfoque o imagen. El diagnóstico se confirma al revisar el equipo."],
  Puerto: ["Puerto de carga", "Si tu equipo no carga o el puerto falla, lo revisamos y te explicamos cómo proceder."],
  Micro: ["Microsoldadura", "Reparación a nivel componente cuando el daño lo permite. Te informamos antes de comenzar."],
};
const tabSvcsHtml = uid => `<ul class="tab-svcs">${TAB_SVC_ICOS.map(([n, key, ico]) => {
  const id = `svc-pop-${esc(uid)}-${key}`;
  const [titulo, detalle] = SVC_POP[n];
  return `<li><button type="button" class="svc-ico" aria-describedby="${id}" aria-expanded="false" aria-label="${esc(titulo)}">${ico}<span>${esc(n)}</span></button><span class="svc-pop" id="${id}" role="tooltip" hidden><strong>${esc(titulo)}</strong><span>${esc(detalle)}</span></span></li>`;
}).join("")}</ul>`;
const grupoAnio = m => {
  const y = parseInt(m.anio, 10);
  if (!y) return "";
  return y <= 2021 ? "2021 o anterior" : String(y);
};
function cardStatic(m) {
  const r = RUTA_MODELO_JS[m.id];
  if (esTab(m) || m.catalogoReal) {
    const nombre = cleanName(m.nombre);
    const codes = String(m.codigos || "").trim();
    return `<article class="mod-card tab-card">
      <div class="mod-card-media"><img src="${esc(m.imagen || "")}" alt="${esc(m.imagenAlt || ("Parte trasera de " + fullName(m)))}" width="600" height="600" loading="lazy"></div>
      <span class="tab-chip">${esc(m.familia)}</span>
      <h3 class="mod-card-name"><a href="${esc(r)}">${esc(nombre)}</a></h3>
      ${codes ? `<p class="tab-codes">Modelos: ${esc(codes)}</p>` : ""}
      ${tabSvcsHtml(m.id)}
      <div class="mod-card-btn hc-card-actions">
        <a class="btn btn-main hc-wa-compact" href="${esc(WA(`Hola, quiero cotizar la reparación de mi ${fullName(m)}.`))}" target="_blank" rel="noopener" aria-label="Cotizar reparación por WhatsApp" title="Cotizar reparación por WhatsApp">${WA_ICO}<span class="hc-wa-caption" aria-hidden="true">WhatsApp</span></a>
        <button type="button" class="btn btn-main hc-form-open" aria-haspopup="dialog" aria-controls="hcCotDrawer" data-modelo="${esc(fullName(m))}" data-codigos="${esc(codes)}">${FORM_ICO} Cotizar con formulario</button>
      </div>
    </article>`;
  }
  const sub = [m.familia, m.ejemplo ? "Ejemplo" : ""].filter(Boolean).join(" · ");
  return `<article class="mod-card">
      <div class="mod-card-media"><img src="${esc(m.imagen || "")}" alt="${esc(m.nombre)}" width="160" height="200" loading="lazy"></div>
      ${m.imagenPrueba ? '<span class="mod-card-imgflag">Imagen de prueba</span>' : ""}
      <span class="mod-card-k">${esc(m.marca)}</span>
      <h3 class="mod-card-name"><a href="${esc(r)}">${esc(m.nombre)}</a></h3>
      <p class="mod-card-sub">${esc(sub)}</p>
      <div class="mod-card-btn"><a class="btn btn-main" href="${esc(WA(`Hola, quiero cotizar la reparación de mi ${fullName(m)}.`))}" target="_blank" rel="noopener">${WA_ICO} Cotizar reparación</a></div>
    </article>`;
}
function pagerStatic(pages) {
  if (pages <= 1) return "";
  const btn = (n, label, dis, on) => `<button type="button" data-page="${n}" ${dis ? "disabled" : ""} ${on ? 'class="is-on" aria-current="page"' : ""} aria-label="${label}">${label}</button>`;
  const nums = [];
  if (pages <= 7) for (let i = 1; i <= pages; i++) nums.push(i);
  else nums.push(1, 2, "…", pages);
  const mid = nums.map(n => n === "…" ? '<span class="mod-ellipsis" aria-hidden="true">…</span>' : btn(n, String(n), false, n === 1));
  return `<nav class="mod-pager" aria-label="Paginación de modelos">${btn(1, "‹", true, false)}${mid.join("")}${btn(2, "›", false, false)}</nav>`;
}
const FUNNEL_ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16l-6.5 8v5l-3 1.5v-6.5L4 5z"/></svg>';
const SEARCH_ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5" stroke-linecap="round"/></svg>';
function shopSectionTab(b, mods) {
  const fams = ["Tab Serie A", "Tab Serie S"].filter(f => mods.some(m => m.familia === f));
  const years = ["2025", "2024", "2023", "2022", "2021 o anterior"].filter(y => mods.some(m => grupoAnio(m) === y));
  const checks = fams.map(f => `<label class="mod-check"><input type="checkbox" name="familia" value="${esc(f)}"><span>${esc(f)}</span><span class="mod-check-count">${mods.filter(m => m.familia === f).length}</span></label>`).join("");
  const yearChecks = years.map(y => `<label class="mod-check"><input type="checkbox" name="anio" value="${esc(y)}"><span>${esc(y)}</span><span class="mod-check-count">${mods.filter(m => grupoAnio(m) === y).length}</span></label>`).join("");
  const cards = mods.map(cardStatic).join("\n    ");
  const lista = fams.map(f => `<h4>${esc(f)}</h4><ul>${mods.filter(m => m.familia === f && !REDIRECT_SOURCES.has(RUTA_MODELO[m.id].replace(/\/$/, ""))).map(m => `<li><a href="${esc(RUTA_MODELO[m.id])}">${esc(fullName(m))}</a></li>`).join("")}</ul>`).join("\n");
  return `
<section class="sec mod-shop land-shop tab-catalog hc-sec" id="land-shop" data-marca="samsung" data-fams="${esc(fams.join("|"))}" data-tab-catalog="1">
  <div class="wrap">
    <nav class="tab-crumb" aria-label="Migas de pan"><a href="/">Inicio</a><span>›</span><a href="/modelos/">Marcas</a><span>›</span><span>Samsung</span></nav>
    <div class="tab-head">
      <img src="/assets/hc/marcas/samsung.png" alt="Samsung" width="72" height="72">
      <div>
        <h2>Samsung Galaxy Tab</h2>
        <p>Reparación de tablets Samsung en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp.</p>
      </div>
    </div>
  </div>
  <div class="wrap mod-shop-grid">
    <div class="mod-filter-bg" id="mod-filter-bg" hidden></div>
    <aside class="mod-filter" id="mod-filter" aria-label="Filtros">
      <div class="mod-filter-hd">${FUNNEL_ICO} Filtros
        <button type="button" class="mod-filter-close" id="mod-filter-close" aria-label="Cerrar filtros">✕</button>
      </div>
      <div class="mod-filter-bd" id="mod-filter-bd">
        <div class="mod-filter-group"><span class="mod-filter-k">Serie</span>${checks}</div>
        <div class="mod-filter-group"><span class="mod-filter-k">Año</span>${yearChecks}</div>
        <button type="button" class="mod-filter-clear" hidden>Quitar filtros</button>
      </div>
    </aside>
    <div class="mod-catalog" id="hc20">
      <div class="mod-toolbar">
        <button type="button" class="mod-filter-open" id="mod-filter-open">${FUNNEL_ICO} Filtros</button>
        <p class="mod-count" id="mod-count-top">${mods.length} modelo${mods.length === 1 ? "" : "s"} encontrados</p>
        <form class="mod-search" id="mod-search" role="search" autocomplete="off">
          ${SEARCH_ICO}
          <input type="search" name="q" value="" placeholder="Buscar modelo Samsung…" aria-label="Buscar modelo Samsung" autocomplete="off">
        </form>
      </div>
      <div id="mod-catalog-body">
        <div class="mod-grid" id="mod-grid">
    ${cards}
        </div>
      </div>
    </div>
  </div>
  <div class="wrap">
    <details class="land-all"><summary>Ver la lista completa de modelos ${esc(b.nombre)}</summary>
${lista}
    </details>
    <div class="land-cta land-cta-bottom"><a class="btn btn-line" href="/modelos/">Ver otras marcas</a><a class="btn btn-line" href="/contacto/">Ir a contacto</a></div>
  </div>
</section>`;
}
const FASE1 = {
  iphone: { logo: "assets/hc/marcas/iphone.png", buscar: "Buscar modelo iPhone…", desc: "Reparación de iPhone en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  ipad: { logo: "assets/hc/marcas/ipad.png", buscar: "Buscar modelo iPad…", desc: "Reparación de iPad en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  applewatch: { logo: "assets/hc/marcas/apple-watch.png", buscar: "Buscar modelo Apple Watch…", desc: "Reparación de Apple Watch en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  samsung: { logo: "assets/hc/marcas/samsung.png", buscar: "Buscar modelo Samsung…", desc: "Reparación de celulares Samsung en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  motorola: { logo: "assets/hc/marcas/motorola.png", buscar: "Buscar modelo Motorola…", desc: "Reparación de Motorola en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  xiaomi: { logo: "assets/hc/marcas/xiaomi.png", buscar: "Buscar modelo Xiaomi…", desc: "Reparación de Xiaomi en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  redmi: { logo: "assets/hc/marcas/redmi.png", buscar: "Buscar modelo Redmi…", desc: "Reparación de Redmi en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  poco: { logo: "assets/hc/marcas/poco.png", buscar: "Buscar modelo POCO…", desc: "Reparación de POCO en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  huawei: { logo: "assets/hc/marcas/huawei.png", buscar: "Buscar modelo Huawei…", desc: "Reparación de Huawei en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  honor: { logo: "assets/hc/marcas/honor.png", buscar: "Buscar modelo Honor…", desc: "Reparación de Honor en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  oppo: { logo: "assets/hc/marcas/oppo.png", buscar: "Buscar modelo OPPO…", desc: "Reparación de OPPO en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  realme: { logo: "assets/hc/marcas/realme.png", buscar: "Buscar modelo Realme…", desc: "Reparación de Realme en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  oneplus: { logo: "assets/hc/marcas/oneplus.png", buscar: "Buscar modelo OnePlus…", desc: "Reparación de OnePlus en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  pixel: { logo: "assets/hc/marcas/google-pixel.png", buscar: "Buscar modelo Google Pixel…", desc: "Reparación de Google Pixel en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  lenovo: { logo: "assets/hc/marcas/lenovo.png", buscar: "Buscar modelo Lenovo…", desc: "Reparación de Lenovo en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  zte: { logo: "assets/hc/marcas/zte.png", buscar: "Buscar modelo ZTE…", desc: "Reparación de ZTE en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  lg: { logo: "assets/hc/marcas/lg.png", buscar: "Buscar modelo LG…", desc: "Reparación de LG en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
  alcatel: { logo: "assets/hc/marcas/alcatel.png", buscar: "Buscar modelo Alcatel…", desc: "Reparación de Alcatel en Monterrey. Elige tu modelo y cotiza la reparación por WhatsApp." },
};
function aniosCatalogo(mods) {
  const years = [...new Set(mods.map(m => parseInt(m.anio, 10)).filter(Boolean))].sort((a, b) => b - a);
  const recientes = years.filter(y => y >= 2022).map(String);
  if (years.some(y => y <= 2021)) recientes.push("2021 o anterior");
  return recientes;
}
function shopSectionFase1(b, mods) {
  const meta = FASE1[b.key];
  const orden = (DATA.familias && DATA.familias[mods[0].marcaId]) || [];
  const fams = orden.filter(f => mods.some(m => m.familia === f));
  const years = aniosCatalogo(mods);
  const checks = fams.map(f => `<label class="mod-check"><input type="checkbox" name="familia" value="${esc(f)}"><span>${esc(f)}</span><span class="mod-check-count">${mods.filter(m => m.familia === f).length}</span></label>`).join("");
  const yearChecks = years.map(y => `<label class="mod-check"><input type="checkbox" name="anio" value="${esc(y)}"><span>${esc(y)}</span><span class="mod-check-count">${mods.filter(m => grupoAnio(m) === y).length}</span></label>`).join("");
  const cards = mods.map(cardStatic).join("\n    ");
  const lista = fams.map(f => `<h4>${esc(f)}</h4><ul>${mods.filter(m => m.familia === f && !REDIRECT_SOURCES.has(RUTA_MODELO[m.id].replace(/\/$/, ""))).map(m => `<li><a href="${esc(RUTA_MODELO[m.id])}">${esc(fullName(m))}</a></li>`).join("")}</ul>`).join("\n");
  return `
<section class="sec mod-shop land-shop tab-catalog hc-sec" id="land-shop" data-marca="${esc(mods[0].marcaId)}" data-fams="${esc(fams.join("|"))}" data-catalogo="1">
  <div class="wrap">
    <nav class="tab-crumb" aria-label="Migas de pan"><a href="/">Inicio</a><span>›</span><a href="/modelos/">Marcas</a><span>›</span><span>${esc(b.nombre)}</span></nav>
    <div class="tab-head">
      <img src="/${esc(meta.logo)}" alt="${esc(b.nombre)}" width="72" height="72">
      <div>
        <h2>${esc(b.nombre)}</h2>
        <p>${esc(meta.desc)}</p>
      </div>
    </div>
  </div>
  <div class="wrap mod-shop-grid">
    <div class="mod-filter-bg" id="mod-filter-bg" hidden></div>
    <aside class="mod-filter" id="mod-filter" aria-label="Filtros">
      <div class="mod-filter-hd">${FUNNEL_ICO} Filtros
        <button type="button" class="mod-filter-close" id="mod-filter-close" aria-label="Cerrar filtros">✕</button>
      </div>
      <div class="mod-filter-bd" id="mod-filter-bd">
        <div class="mod-filter-group"><span class="mod-filter-k">Serie</span>${checks}</div>
        ${yearChecks ? `<div class="mod-filter-group"><span class="mod-filter-k">Año</span>${yearChecks}</div>` : ""}
        <button type="button" class="mod-filter-clear" hidden>Quitar filtros</button>
      </div>
    </aside>
    <div class="mod-catalog" id="hc20">
      <div class="mod-toolbar">
        <button type="button" class="mod-filter-open" id="mod-filter-open">${FUNNEL_ICO} Filtros</button>
        <p class="mod-count" id="mod-count-top">${mods.length} modelo${mods.length === 1 ? "" : "s"} encontrados</p>
        <form class="mod-search" id="mod-search" role="search" autocomplete="off">
          ${SEARCH_ICO}
          <input type="search" name="q" value="" placeholder="${esc(meta.buscar)}" aria-label="${esc(meta.buscar)}" autocomplete="off">
        </form>
      </div>
      <div id="mod-catalog-body">
        <div class="mod-grid" id="mod-grid">
    ${cards}
        </div>
      </div>
    </div>
  </div>
  <div class="wrap">
    <details class="land-all"><summary>Ver la lista completa de modelos ${esc(b.nombre)}</summary>
${lista}
    </details>
    <div class="land-cta land-cta-bottom"><a class="btn btn-line" href="/modelos/">Ver otras marcas</a><a class="btn btn-line" href="/contacto/">Ir a contacto</a></div>
  </div>
</section>`;
}
function shopSection(b, mods) {
  if (b.key === "samsungtab") return shopSectionTab(b, mods);
  if (FASE1[b.key]) return shopSectionFase1(b, mods);
  const marcaId = mods[0].marcaId;
  const orden = (DATA.familias && DATA.familias[marcaId]) || [];
  const fams = orden.filter(f => mods.some(m => m.familia === f));
  const checks = fams.map(f => `<label class="mod-check"><input type="checkbox" name="familia" value="${esc(f)}"><span>${esc(f)}</span><span class="mod-check-count">${mods.filter(m => m.familia === f).length}</span></label>`).join("");
  const pages = Math.max(1, Math.ceil(mods.length / PER_PAGE));
  const first = mods.slice(0, PER_PAGE).map(cardStatic).join("\n    ");
  const ejemplo = mods.some(m => m.ejemplo);
  const note = ejemplo ? `<p class="mod-note">Los modelos de ${esc(b.nombre)} son de ejemplo. Se sustituirán cuando lleguen los CSV de la marca.</p>` : "";
  // 17-dic-2026: los modelos duplicados (ruta con 301) no se repiten en la lista de enlaces.
  const lista = fams.map(f => `<h4>${esc(f)}</h4><ul>${mods.filter(m => m.familia === f && !REDIRECT_SOURCES.has(RUTA_MODELO[m.id].replace(/\/$/, ""))).map(m => `<li><a href="${esc(RUTA_MODELO[m.id])}">${esc(fullName(m))}</a></li>`).join("")}</ul>`).join("\n");
  return `
<section class="sec mod-shop land-shop hc-sec" id="land-shop" data-marca="${esc(marcaId)}" data-fams="${esc(fams.join("|"))}">
  <div class="wrap">
    <h2 class="h2 land-h2">Modelos ${esc(b.nombre)} que reparamos</h2>
    <p class="lead land-lead">${mods.length} ${mods.length === 1 ? "modelo" : "modelos"} en el catálogo. Elige la serie o busca tu modelo y cotiza la reparación por WhatsApp.</p>
  </div>
  <div class="wrap mod-shop-grid">
    <div class="mod-filter-bg" id="mod-filter-bg" hidden></div>
    <aside class="mod-filter" id="mod-filter" aria-label="Filtro">
      <div class="mod-filter-hd">${FUNNEL_ICO} Filtro
        <button type="button" class="mod-filter-close" id="mod-filter-close" aria-label="Cerrar filtro">✕</button>
      </div>
      <div class="mod-filter-bd" id="mod-filter-bd"><div class="mod-filter-group"><span class="mod-filter-k">Serie · ${esc(b.nombre)}</span>${checks}</div>
      <button type="button" class="mod-filter-clear" hidden>Quitar filtros</button></div>
    </aside>
    <div class="mod-catalog" id="hc20">
      <div class="mod-toolbar">
        <button type="button" class="mod-filter-open" id="mod-filter-open">${FUNNEL_ICO} Filtro</button>
        <p class="mod-count" id="mod-count-top">${mods.length} modelo${mods.length === 1 ? "" : "s"}</p>
        <form class="mod-search" id="mod-search" role="search" autocomplete="off">
          ${SEARCH_ICO}
          <input type="search" name="q" value="" placeholder="Buscar modelo" aria-label="Buscar modelo" autocomplete="off">
        </form>
      </div>
      <div id="mod-catalog-body">${note}
        <div class="mod-grid" id="mod-grid">
    ${first}
        </div>
        ${pagerStatic(pages)}
        <p class="mod-count" style="text-align:center;margin-top:12px">Mostrando <b>1–${Math.min(PER_PAGE, mods.length)}</b> de <b>${mods.length}</b></p>
      </div>
    </div>
  </div>
  <div class="wrap">
    <details class="land-all"><summary>Ver la lista completa de modelos ${esc(b.nombre)}</summary>
${lista}
    </details>
    <div class="land-cta land-cta-bottom"><a class="btn btn-line" href="/modelos/">Ver otras marcas</a><a class="btn btn-line" href="/contacto/">Ir a contacto</a></div>
  </div>
</section>`;
}

function brandMain(b) {
  const mods = MODELOS.filter(b.filtro);
  const sust = b.sustantivo || "celular";
  const svcs = SERVICIOS.map(([n, t]) => `        <article class="land-svc"><h3>${esc(n)}</h3><p>${esc(t)}</p></article>`).join("\n");
  const waTxt = `Hola, quiero cotizar la reparación de mi ${["iPhone", "iPad", "Apple Watch", "Samsung Galaxy Tab"].includes(b.nombre) ? b.nombre : sust + " " + b.nombre}.`;
  let modelos = "";
  if (mods.length) {
    modelos = shopSection(b, mods);
  } else {
    modelos = `
<section class="sec land-sec land-models">
  <div class="wrap">
    <h2 class="h2 land-h2">¿Tu ${esc(b.nombre)} no aparece en el catálogo?</h2>
    <p class="lead land-lead">Escríbenos con el modelo exacto de tu ${esc(b.nombre)} y la falla que presenta. Te orientamos y te decimos cómo agendar tu diagnóstico.</p>
    <div class="land-cta land-cta-bottom"><a class="btn btn-main" href="${esc(WA(waTxt))}" target="_blank" rel="noopener">${WA_ICO} Cotizar por WhatsApp</a><a class="btn btn-line" href="/modelos/">Ver modelos que reparamos</a></div>
  </div>
</section>`;
  }
  return `
<section class="phd hc-sec land-hero" id="land-${esc(b.key)}-hero">
  <div class="wrap">
    ${b.logo ? `<img class="land-logo" src="/${esc(b.logo)}" alt="Logo ${esc(b.nombre)}" height="64">\n    ` : ""}<span class="big ghost" aria-hidden="true">${esc(b.nombre)}</span>
    <span class="kick" style="color:#fff">Hospital Celular · Monterrey</span>
    <h1 class="big">Reparación de ${["iPhone", "iPad", "Apple Watch", "Samsung Galaxy Tab"].includes(b.nombre) ? esc(b.nombre) : "celulares " + esc(b.nombre)} en Monterrey</h1>
    <p>Reparamos ${esc(b.nombre)}: cambio de pantalla, batería, cámara, puerto de carga y microsoldadura, con garantía por escrito. Estamos en Jaumave #4269, Col. Jardín de las Mitras, Monterrey. Cotiza por WhatsApp al (81) 1113 8300 o llámanos al (81) 8370 7373.</p>
  </div>
</section>

<section class="sec land-sec">
  <div class="wrap">
    <div class="land-cta">
      <a class="btn btn-main" href="${esc(WA(waTxt))}" target="_blank" rel="noopener">${WA_ICO} Cotizar por WhatsApp</a>
      <a class="btn btn-line" href="/contacto/">Contacto</a>
      <a class="btn btn-line" href="${TEL}" aria-label="Llamar a Hospital Celular">Llamar</a>
      <a class="btn btn-main" href="mailto:info@hospitalcelular.net">Correo</a>
    </div>
    <h2 class="h2 land-h2">Servicios para tu ${esc(b.nombre)}</h2>
    <p class="lead land-lead">Te explicamos el servicio antes de comenzar y cada reparación lleva garantía por escrito.</p>
    <div class="land-svcs">
${svcs}
    </div>
  </div>
</section>
${modelos}
`;
}
for (const b of BRANDS) {
  const objs = [SEO_LANDINGS.has(b.key) ? servicioLanding(b) : servicio(b.nombre, b.path), crumbs([["Inicio", "/"], ["Marcas", "/modelos/"], [`Reparación ${b.nombre}`, b.path]])];
  writePage(b.path, landingPage({ title: b.title, desc: b.desc, p: b.path, main: brandMain(b), objs, key: b.key }), "marca");
}

// 5) aviso de privacidad (BORRADOR para validar con el cliente)
{
  const p = "/aviso-de-confidencialidad/";
  const main = `
<section class="phd hc-sec land-hero" id="land-aviso-hero"><div class="wrap"><span class="kick" style="color:#fff">Hospital Celular · Monterrey</span><h1 class="big">Aviso de privacidad</h1><p>Versión simplificada. Texto pendiente de validación por Hospital Celular.</p></div></section>
<section class="sec land-sec"><div class="wrap">
  <h2 class="h2 land-h2">Responsable</h2>
  <p class="lead land-lead">Hospital Celular, con domicilio en Jaumave #4269, Col. Jardín de las Mitras, Monterrey, N.L., es responsable del uso de los datos personales que nos proporcionas.</p>
  <h2 class="h2 land-h2">¿Para qué usamos tus datos?</h2>
  <p class="lead land-lead">Para atender tus solicitudes de cotización, darte seguimiento a la reparación de tu equipo y comunicarnos contigo por teléfono, WhatsApp o correo.</p>
  <h2 class="h2 land-h2">Analítica del sitio</h2>
  <p class="lead land-lead">Este sitio puede usar herramientas de medición (por ejemplo Google Analytics y Microsoft Clarity) para conocer cómo se usa y mejorarlo.</p>
  <h2 class="h2 land-h2">Tus derechos</h2>
  <p class="lead land-lead">Puedes solicitar el acceso, rectificación, cancelación u oposición al uso de tus datos escribiendo a <a href="mailto:info@hospitalcelular.net">info@hospitalcelular.net</a>.</p>
</div></section>`;
  writePage(p, landingPage({ title: "Aviso de Privacidad | Hospital Celular", desc: "Aviso de privacidad de Hospital Celular, taller de reparación de celulares en Monterrey: uso de datos personales y cómo ejercer tus derechos.", p, main, objs: [crumbs([["Inicio", "/"], ["Aviso de privacidad", p]])], key: "aviso" }), "legal");
}

// 6) stubs de modelo
const modelRows = [];
for (const m of MODELOS) {
  const p = RUTA_MODELO[m.id];
  if (REDIRECT_SOURCES.has(p.replace(/\/$/, ""))) continue;
  const f = fullName(m), b = brandForModel(m);
  const tab = esTab(m) || !!m.catalogoReal;
  const codes = String(m.codigos || "").trim();
  const foto = tab && m.imagen && !m.fotoPendiente ? `${DOMAIN}/${m.imagen}` : null;
  const marcaHref = b ? b.path : "/modelos/";
  const marcaNombre = esTab(m) ? "Samsung Galaxy Tab" : (b ? b.nombre : "Marcas");
  const pre = tab
    ? `<section class="sec tab-ficha seo-pre"><div class="wrap tab-ficha-grid"><div class="tab-ficha-photo"><img src="/${esc(m.imagen || "")}" alt="${esc(m.imagenAlt || ("Foto de " + f))}" width="600" height="600"></div><div><nav class="tab-crumb" aria-label="Migas de pan"><a href="/">Inicio</a><span>›</span><a href="/modelos/">Marcas</a><span>›</span><a href="${esc(marcaHref)}">${esc(marcaNombre)}</a></nav><h1>Reparación de ${esc(f)} en Monterrey</h1><p class="tab-meta"><span>${esc(m.familia || "")}</span>${m.anio ? `<span>${esc(m.anio)}</span>` : ""}</p>${codes ? `<p class="tab-codes">Modelos: ${esc(codes)}</p>` : ""}${m.fotoPendiente ? `<p class="tab-codes">Foto pendiente</p>` : ""}<p>Cambio de pantalla, batería, cámara, puerto de carga y microsoldadura para tu ${esc(f)}, con garantía por escrito. Hospital Celular, Jaumave #4269, Col. Jardín de las Mitras, Monterrey.</p>${tabSvcsHtml(m.id)}<p><a class="btn btn-main" href="${esc(WA(`Hola, quiero cotizar la reparación de mi ${f}.`))}">Cotizar reparación</a></p></div></div></section>`
    : `<section class="sec seo-pre"><div class="wrap"><h1>Reparación de ${esc(f)} en Monterrey</h1><p>Cambio de pantalla, batería, cámara, puerto de carga y microsoldadura para tu ${esc(f)}, con garantía por escrito. Hospital Celular, Jaumave #4269, Col. Jardín de las Mitras, Monterrey.</p><p><a href="${esc(WA(`Hola, quiero cotizar la reparación de mi ${f}.`))}">Cotizar por WhatsApp</a> · <a href="${TEL}">(81) 8370 7373</a>${b ? ` · <a href="${b.path}">Reparación ${esc(b.nombre)}</a>` : ""}</p></div></section>`;
  const cr = [["Inicio", "/"]]; if (b) cr.push([`Reparación ${b.nombre}`, b.path]); cr.push([`Reparación ${f}`, p]);
  const title = seoModelTitle(m, modelTitle(m)), desc = seoModelDesc(m, modelDesc(m));
  writePage(p, stub({ title, desc, p, route: "modelos", marcas: m.marcaId ? [m.marcaId] : null, q: m.nombre, id: m.id, pre, image: foto, objs: SEO_EXCLUIDAS.has(m.marcaId) ? [crumbs(cr)] : [servicioModelo(f, p, foto), crumbs(cr)] }), "modelo");
  modelRows.push([m.marcaId, m.nombre, p, title, desc]);
}
fs.mkdirSync(path.join(PROJ, "reportes"), { recursive: true });
fs.writeFileSync(path.join(PROJ, "reportes", `modelos-${MODE}.tsv`), modelRows.map(r => r.join("\t")).join("\n"));

// 6b) índice del buscador (marcas, modelos y página de pantalla). No entra al sitemap.
const FOTO_MARCA = {
  samsung: "assets/hc/marcas/v69t-samsung.webp",
  samsungtab: "assets/hc/marcas/v78t-samsung-tab.webp",
  motorola: "assets/hc/marcas/v69t-motorola.webp",
  iphone: "assets/hc/marcas/v69t-iphone.webp",
  xiaomi: "assets/hc/marcas/v69t-xiaomi.webp",
  redmi: "assets/hc/marcas/v69t-redmi.webp",
  poco: "assets/hc/marcas/v69t-poco.webp",
  honor: "assets/hc/marcas/v69t-honor.webp",
  pixel: "assets/hc/marcas/v69t-google-pixel.webp",
  oppo: "assets/hc/marcas/v69t-oppo.webp",
  oneplus: "assets/hc/marcas/v69t-oneplus.webp",
  realme: "assets/hc/marcas/v69t-realme.webp",
  huawei: "assets/hc/marcas/v69t-huawei.webp",
  lenovo: "assets/hc/marcas/v69t-lenovo.webp",
  zte: "assets/hc/marcas/v69t-zte.webp",
  applewatch: "assets/hc/marcas/v69t-apple-watch.webp",
  ipad: "assets/hc/marcas/v69t-ipad.webp",
};
const fotoCatalogo = Object.fromEntries((DATA.marcas || []).map(m => [m.id, m.imagen || ""]));
const indice = crearIndice({
  pantallas: [{
    n: "Cambio de pantalla",
    d: "Reparación de pantalla de celulares en Monterrey",
    k: "pantalla cristal display tactil lcd oled cambio",
    u: "/servicios/",
    i: "assets/hc/servicio-pantallas.webp",
  }],
  marcas: BRANDS.map(b => ({
    n: b.nombre,
    d: `Reparación de ${b.nombre} en Monterrey`,
    k: [b.nombre, b.key === "samsung" || b.key === "samsungtab" ? "galaxy" : "", b.key === "samsungtab" ? "tab tablet" : "", b.key === "iphone" || b.key === "ipad" || b.key === "applewatch" ? "apple" : "", "pantalla"].filter(Boolean).join(" "),
    u: b.path,
    i: FOTO_MARCA[b.key] || b.logo || fotoCatalogo[b.marcaId] || "",
  })),
  modelos: MODELOS.flatMap(m => {
    const p = RUTA_MODELO[m.id];
    if (!p || REDIRECT_SOURCES.has(p.replace(/\/$/, ""))) return [];
    const f = fullName(m);
    return [{
      n: f,
      d: [m.marca, m.familia, "Reparación de pantalla"].filter(Boolean).join(" · "),
      k: [m.marca, m.familia, m.modelo, m.nombre, m.anio, m.categoria, m.codigos].filter(Boolean).join(" "),
      u: p,
      i: m.imagen || "",
    }];
  }),
});
fs.writeFileSync(path.join(OUT, "buscador-indice.json"), JSON.stringify(indice));

// 7) sitemap + robots
const urlset = list => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${list.map(u => `  <url><loc>${DOMAIN}${u}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n")}\n</urlset>\n`;
const paginas = written.filter(w => w.kind !== "modelo").map(w => w.p);
const modelos = written.filter(w => w.kind === "modelo").map(w => w.p);
fs.writeFileSync(path.join(OUT, "sitemap-paginas.xml"), urlset(paginas));
fs.writeFileSync(path.join(OUT, "sitemap-modelos.xml"), urlset(modelos));
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap><loc>${DOMAIN}/sitemap-paginas.xml</loc><lastmod>${TODAY}</lastmod></sitemap>\n  <sitemap><loc>${DOMAIN}/sitemap-modelos.xml</loc><lastmod>${TODAY}</lastmod></sitemap>\n</sitemapindex>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), MODE === "produccion"
  ? `User-agent: *\nAllow: /\n\nSitemap: ${DOMAIN}/sitemap.xml\n`
  : `# Maqueta de revisión: no indexar.\nUser-agent: *\nDisallow: /\n`);

// 8) producción: sin noindex, etiquetas ocultas, .htaccess
const CLARITY_ID = "zlxl7x3ng0";
const GTM_ID = "GTM-WXGPKQRD";
const GTM_HEAD = `<!-- Google Tag Manager -->
<script>window.dataLayer=window.dataLayer||[];(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');</script>
<!-- End Google Tag Manager -->`;
const GTM_BODY = `<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->`;
const CLARITY_SNIPPET = `<!-- Microsoft Clarity (directo; quitar al instalar GTM para no duplicar) -->
<script type="text/javascript">(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${CLARITY_ID}");</script>`;
// WL ChatBot (ANFETA / WebLab), chatbot propio «Hospital Celular» (mismo esquema que mhad.com.mx). El ID es por sitio, del panel
// https://wl-chatbot.vercel.app (Instalación -> dominio hospitalcelular.net) y se pega aquí (o env HC_CHATBOT_PID).
// En el panel: posición "bottom-left" (el WhatsApp propio .wa-float va abajo a la derecha), color #d60000,
// Google Ads "direct" DESACTIVADO (analítica solo por GTM-WXGPKQRD; el script ya empuja chatbot_lead a dataLayer),
// y NO instalar el "whatsapp-widget" del panel (ya tenemos el botón propio).
const CHATBOT_BASE = "https://weblab-chatbot-backend-dxxn.onrender.com";
const CHATBOT_PID = process.env.HC_CHATBOT_PID ?? "72107219-368f-45cb-8b68-ce8ac569e717"; // ID por defecto: chatbot propio «Hospital Celular» (una sola línea); HC_CHATBOT_PID="" desactiva
const CHATBOT_SNIPPET = CHATBOT_PID ? `<!-- WL ChatBot (solo hospitalcelular.net; carga diferida) -->
<script>(function(w,d){var h=(location.hostname||"").toLowerCase();if(h!=="hospitalcelular.net"&&h!=="www.hospitalcelular.net"){try{if(localStorage.getItem("hc_chatbot")!=="prueba")return;}catch(e){return;}}
// GTM-only: el install.js carga gtag directo si el chatbot trae Google Ads "direct"; esto lo bloquea (marca todo ID como ya cargado).
if(typeof Proxy!=="function")return;try{w.__WEBLAB_GOOGLE_TAGS__=new Proxy({},{get:function(){return true;}});}catch(e){return;}
var s="${CHATBOT_BASE}/api/chatbot-integration/${CHATBOT_PID}/install",done=false,ev=["touchstart","scroll","mousemove","keydown","wheel"];
function load(){if(done)return;done=true;ev.forEach(function(e){w.removeEventListener(e,load,{passive:true});});var el=d.createElement("script");el.src=s;el.async=true;var go=function(){d.body.appendChild(el);};if("requestIdleCallback" in w)requestIdleCallback(go,{timeout:1500});else setTimeout(go,1);}
ev.forEach(function(e){w.addEventListener(e,load,{passive:true,once:true});});setTimeout(load,5000);})(window,document);</script>
<!-- End WL ChatBot -->` : "";
if (MODE === "produccion") {
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  for (const f of walk(OUT).filter(f => f.endsWith(".html"))) {
    let t = fs.readFileSync(f, "utf8");
    const o = t;
    t = t.replace(/[ \t]*<meta name="robots" content="[^"]*"\s*\/?>\s*\n?/i, "");
    t = t.replace(/[ \t]*<link rel="stylesheet" href="(?:\/)?css\/hc-labels\.css(?:\?v=[^"]*)?"\s*\/?>\s*\n?/i, "<style>.hc-label{display:none!important}</style>\n");
    // Google Tag Manager (solo producción): quitar bloques comentados viejos e insertar el snippet estándar.
    t = t.replace(/<!-- ===== Google Tag Manager \(PENDIENTE[\s\S]*?===== Fin Microsoft Clarity ===== -->\s*\n?/, "");
    t = t.replace(/<!-- ===== Google Tag Manager \(noscript\)[\s\S]*?===== Fin GTM noscript ===== -->\s*\n?/, "");
    if (!t.includes(GTM_ID)) {
      t = t.replace(/<head>/i, "<head>\n" + GTM_HEAD);
      t = t.replace(/<body([^>]*)>/i, (m) => m + "\n" + GTM_BODY);
    }
    if (CHATBOT_SNIPPET && !t.includes("/api/chatbot-integration/")) t = t.replace(/<\/head>/i, CHATBOT_SNIPPET + "\n</head>");
    // Microsoft Clarity directo (solo producción). Quitar cuando se instale GTM y Clarity se cargue desde GTM.
    // Clarity directo retirado el 1-dic-2026: ahora se carga desde GTM-WXGPKQRD (etiqueta Clarity activa). No volver a inyectarlo aquí.
    if (t !== o) fs.writeFileSync(f, t);
  }
  // v74: librería PHPMailer de send.php no accesible por web (solo la incluye send.php).
  fs.writeFileSync(path.join(OUT, "lib", ".htaccess"), "Require all denied\n");
  const rx = s => s.replace(/^\//, "").replace(/[.]/g, "\\.");
  const rules = REDIRECTS.filter(([s]) => s !== "/index.html").map(([s, d]) => `  RewriteRule ^${rx(s)}/?$ ${d} [R=301,L]`).join("\n");
  fs.writeFileSync(path.join(OUT, ".htaccess"), `DirectoryIndex index.html
Options -Indexes
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
  RewriteEngine On

  # www + /index.html -> portada sin www, en 1 solo salto (22-dic-2026, auditoría SEO punto 2)
  RewriteCond %{HTTP_HOST} ^www\\.hospitalcelular\\.net$ [NC]
  RewriteCond %{THE_REQUEST} \\s/+index\\.html[\\s?] [NC]
  RewriteRule ^index\\.html$ https://hospitalcelular.net/ [R=301,L]

  # www -> sin www (siempre https)
  RewriteCond %{HTTP_HOST} ^www\\.hospitalcelular\\.net$ [NC]
  RewriteRule ^(.*)$ https://hospitalcelular.net/$1 [R=301,L]

  # http -> https: Google ya ve esta redirección (la hace Hostinger/hPanel).
  # Si se desactiva "Forzar HTTPS" en hPanel, descomentar estas 2 líneas:
  # RewriteCond %{HTTPS} off
  # RewriteRule ^(.*)$ https://hospitalcelular.net/$1 [R=301,L]

  # /index.html -> /
  RewriteCond %{THE_REQUEST} \\s/+index\\.html[\\s?] [NC]
  RewriteRule ^index\\.html$ / [R=301,L]

  # URLs duplicadas o con error de escritura -> URL histórica (Search Console)
${rules}

  # Si /iphone-13 existe como carpeta, enviar /iphone-13 a /iphone-13/
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{DOCUMENT_ROOT}/$1/index.html -f
  RewriteCond %{REQUEST_URI} !/$
  RewriteRule ^(.+)$ /$1/ [R=301,L]
</IfModule>

<IfModule mod_headers.c>
  <FilesMatch "\\.(html|htm)$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
  <FilesMatch "\\.(css|js|webp|png|jpg|jpeg|svg|woff2)$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
</IfModule>
`);
}
if (MODE !== "produccion") {
  // v74: Vercel no ejecuta PHP: sin send.php ni PHPMailer en la vista previa (el botón de correo muestra la opción de WhatsApp).
  fs.rmSync(path.join(OUT, "send.php"), { force: true });
  fs.rmSync(path.join(OUT, "lib"), { recursive: true, force: true });
  // Vercel (vista previa): noindex en cabecera, mismas 301 que el .htaccess, barra final.
  fs.writeFileSync(path.join(OUT, "vercel.json"), JSON.stringify({
    trailingSlash: true,
    headers: [{ source: "/(.*)", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }],
    // Con trailingSlash, Vercel primero agrega la barra: se declaran ambas formas (con y sin "/").
    redirects: REDIRECTS.filter(([s]) => s !== "/index.html").flatMap(([s, d]) => { const x = s.replace(/\/$/, ""); return [{ source: x, destination: d, permanent: true }, { source: x + "/", destination: d, permanent: true }]; }),
  }, null, 2) + "\n");
}
// 23-dic-2026 (velocidad móvil, punto 2): modelos.js (catálogo) ya no viene en la plantilla. Se vuelve a incluir,
// igual que antes (defer, antes de rutas.js), solo en las páginas que lo necesitan al arrancar: /modelos/, las fichas
// de modelo (HC_BOOT con route "modelos") y los catálogos de marca (#land-shop). En portada y páginas informativas
// app.js lo carga bajo demanda (buscador o navegación a modelos). Así esas vistas se pintan igual que antes, sin CLS extra.
{
  const MARCA_MODELOS = "<!-- modelos.js (catálogo) ya no se descarga al inicio: app.js lo carga bajo demanda (23-dic-2026, velocidad móvil). -->";
  const walkM = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walkM(path.join(d, e.name)) : [path.join(d, e.name)]);
  let conModelos = 0, sinModelos = 0;
  for (const f of walkM(OUT).filter(f => f.endsWith(".html"))) {
    const t = fs.readFileSync(f, "utf8");
    if (!t.includes(MARCA_MODELOS)) continue;
    const boot = t.match(/window\.HC_BOOT=(\{.*?\});/);
    let necesita = t.includes('id="land-shop"');
    if (boot) { try { necesita = necesita || JSON.parse(boot[1]).route === "modelos"; } catch (e) {} }
    if (necesita) { fs.writeFileSync(f, t.replace(MARCA_MODELOS, '<script src="js/modelos.js?v=95" defer></script>')); conModelos++; }
    else sinModelos++;
  }
  console.log(`[${MODE}] modelos.js en HTML: ${conModelos} páginas que lo usan al arrancar; bajo demanda en ${sinModelos} páginas`);
}
// 23-dic-2026 (SEO fase 2, punto 5): Twitter Cards en el <head> de todas las páginas. Espejan exactamente los og:*
// existentes (og:title, og:description, og:image); twitter:card = summary_large_image si la página tiene og:image.
// La 404 no tiene og:*: usa su <title>, su meta description y summary. No se duplica ninguna etiqueta que ya exista.
// Solo toca el <head>; el texto visible no cambia.
{
  const walkT = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walkT(path.join(d, e.name)) : [path.join(d, e.name)]);
  const meta = (h, attr, key) => { const m = h.match(new RegExp(`<meta ${attr}="${key}" content="([^"]*)">`)); return m ? m[1] : null; };
  let twN = 0;
  for (const f of walkT(OUT).filter(f => f.endsWith(".html"))) {
    const t = fs.readFileSync(f, "utf8");
    const corte = t.indexOf("</head>");
    if (corte < 0) continue;
    const head = t.slice(0, corte), resto = t.slice(corte);
    const ogTitle = meta(head, "property", "og:title"), ogDesc = meta(head, "property", "og:description"), ogImage = meta(head, "property", "og:image");
    const tt = (head.match(/<title>([\s\S]*?)<\/title>/) || [])[1] ?? null;
    const title = ogTitle ?? tt, desc = ogDesc ?? meta(head, "name", "description");
    const nuevas = [];
    if (!/<meta\s+name="twitter:card"/.test(head)) nuevas.push(`<meta name="twitter:card" content="${ogImage ? "summary_large_image" : "summary"}">`);
    if (title !== null && !/<meta\s+name="twitter:title"/.test(head)) nuevas.push(`<meta name="twitter:title" content="${title}">`);
    if (desc !== null && !/<meta\s+name="twitter:description"/.test(head)) nuevas.push(`<meta name="twitter:description" content="${desc}">`);
    // Sin og:image (solo la 404): se usa la misma imagen og:image del resto del sitio para que todas las páginas tengan twitter:image.
    const twImage = ogImage ?? `${DOMAIN}/assets/hc/hero-tecnico.webp`;
    if (!/<meta\s+name="twitter:image"/.test(head)) nuevas.push(`<meta name="twitter:image" content="${twImage}">`);
    if (!nuevas.length) continue;
    const bloque = nuevas.join("\n") + "\n";
    const ancla = head.match(/<meta property="og:site_name" content="[^"]*">\n/);
    let nuevoHead;
    if (ancla) { const i = ancla.index + ancla[0].length; nuevoHead = head.slice(0, i) + bloque + head.slice(i); }
    else nuevoHead = head + bloque;
    fs.writeFileSync(f, nuevoHead + resto);
    twN++;
  }
  console.log(`[${MODE}] Twitter Cards agregadas en ${twN} páginas`);
}
console.log(`[${MODE}] ${written.length} páginas (${paginas.length} principales, ${modelos.length} modelos, índice ${indice.length}) -> ${OUT}`);
