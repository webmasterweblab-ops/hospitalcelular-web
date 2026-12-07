#!/usr/bin/env node
// Compara la capa SEO de producción (snapshot v70) contra ./site generado. Salida JSON en stdout.
import fs from "node:fs"; import path from "node:path"; import crypto from "node:crypto";
const [P, S] = [process.argv[2], process.argv[3]];
const walk = (d, b = d) => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name), b) : [path.relative(b, path.join(d, e.name))]);
const fp = new Set(walk(P)), fs_ = new Set(walk(S));
const h = f => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
const onlyP = [...fp].filter(f => !fs_.has(f)).sort(), onlyS = [...fs_].filter(f => !fp.has(f)).sort();
const both = [...fp].filter(f => fs_.has(f)).sort();
const same = [], diff = [];
for (const f of both) (h(path.join(P, f)) === h(path.join(S, f)) ? same : diff).push(f);
const get = (t, re) => { const m = t.match(re); return m ? m[1] : null; };
const ext = t => ({
  title: get(t, /<title>([^<]*)<\/title>/),
  description: get(t, /<meta name="description" content="([^"]*)"/),
  canonical: get(t, /<link rel="canonical" href="([^"]*)"/),
  robots: get(t, /<meta name="robots" content="([^"]*)"/),
  og_title: get(t, /<meta property="og:title" content="([^"]*)"/),
  og_description: get(t, /<meta property="og:description" content="([^"]*)"/),
  og_url: get(t, /<meta property="og:url" content="([^"]*)"/),
  og_image: get(t, /<meta property="og:image" content="([^"]*)"/),
  og_type: get(t, /<meta property="og:type" content="([^"]*)"/),
  og_locale: get(t, /<meta property="og:locale" content="([^"]*)"/),
  og_site_name: get(t, /<meta property="og:site_name" content="([^"]*)"/),
  gtm_head: /googletagmanager\.com\/gtm\.js/.test(t) && /GTM-WXGPKQRD/.test(t) ? "sí" : "no",
  gtm_noscript: /ns\.html\?id=GTM-WXGPKQRD/.test(t) ? "sí" : "no",
  clarity_directo: /clarity\.ms\/tag/.test(t.replace(/<!--[\s\S]*?-->/g, "")) ? "sí" : "no",
  hc_labels_ocultas: /\.hc-label\{display:none!important\}/.test(t) ? "sí" : "no",
  hc_labels_css: /css\/hc-labels\.css/.test(t) ? "sí" : "no",
  jsonld: JSON.stringify([...t.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]))),
  jsonld_types: [...t.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1])["@type"]).join("+") || null,
  h1: get(t, /<h1[^>]*>([\s\S]*?)<\/h1>/)?.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() || null,
  hc_boot: get(t, /window\.HC_BOOT=([^<]*);<\/script>/),
  version: get(t, /css\/styles\.css\?v=(\d+)/),
});
const KEYS = Object.keys(ext(""));
const stats = Object.fromEntries(KEYS.map(k => [k, { igual: 0, cambia: 0, falta: 0, nuevo: 0, ejemplos: [] }]));
const pagesP = [...fp].filter(f => f.endsWith(".html"));
for (const f of pagesP) {
  if (!fs_.has(f)) continue;
  const a = ext(fs.readFileSync(path.join(P, f), "utf8")), b = ext(fs.readFileSync(path.join(S, f), "utf8"));
  for (const k of KEYS) {
    const st = stats[k];
    if (a[k] === b[k]) st.igual++;
    else if (a[k] && !b[k]) { st.falta++; if (st.ejemplos.length < 6) st.ejemplos.push({ f, prod: a[k], site: b[k] }); }
    else if (!a[k] && b[k]) { st.nuevo++; if (st.ejemplos.length < 6) st.ejemplos.push({ f, prod: a[k], site: b[k] }); }
    else { st.cambia++; if (st.ejemplos.length < 6) st.ejemplos.push({ f, prod: a[k]?.slice(0, 400), site: b[k]?.slice(0, 400) }); }
  }
}
const urls = f => fs.existsSync(f) ? [...fs.readFileSync(f, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]) : [];
const sm = n => { const a = urls(path.join(P, n)), b = urls(path.join(S, n)); return { prod: a.length, site: b.length, quitadas: a.filter(u => !b.includes(u)), nuevas: b.filter(u => !a.includes(u)) }; };
const dirsOnlyP = [...new Set(onlyP.map(f => f.split("/")[0]))];
console.log(JSON.stringify({ archivos: { prod: fp.size, site: fs_.size, iguales: same.length, distintos: diff.length, soloProd: onlyP, soloSite: onlyS.length, soloSiteEjemplos: onlyS.slice(0, 50), carpetasSoloProd: dirsOnlyP, distintosNoHtml: diff.filter(f => !f.endsWith(".html")) },
  seo: stats, sitemaps: { paginas: sm("sitemap-paginas.xml"), modelos: sm("sitemap-modelos.xml"), indice: sm("sitemap.xml") } }, null, 1));
