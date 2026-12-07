# Hospital Celular · hospitalcelular.net (Método B: GitHub + FTP automático)

Sitio estático de Hospital Celular (reparación de celulares y pantallas, Monterrey) con la capa SEO de producción integrada. Versión **v73** (7 dic 2026).

## Estructura

```
/
├── site/                  # LO QUE SE PUBLICA en public_html (Hostinger). Generado, no editar a mano.
├── fuente/                # Fuente única (maqueta) para regenerar site/
│   ├── sitio/             # HTML, CSS, JS, imágenes, fuentes
│   ├── scripts/           # build-produccion.mjs y utilidades
│   ├── despliegue-vercel/ # vercel.json de la vista previa (noindex)
│   └── SECCIONES.md       # Documentación de secciones hc01–hc36 y versiones
├── docs/
│   └── deploy-hostinger.yml.txt  # Workflow de GitHub Actions para pegar a mano
├── .gitignore
└── README.md
```

## Cómo regenerar `site/`

Requiere Node 18+ (sin dependencias).

```bash
node fuente/scripts/build-produccion.mjs produccion site          # producción -> site/
node fuente/scripts/build-produccion.mjs vista fuente/vista-previa  # vista previa (noindex), no se sube
```

`site/` sale **sin noindex**, con etiquetas hc ocultas, GTM-WXGPKQRD (head + noscript), `.htaccess` (404, DirectoryIndex, www→sin www, 301, caché), `robots.txt`, sitemaps y 1,755 páginas con URL propia. No lleva `vercel.json`. Clarity y GA solo cargan desde GTM.

Las rutas de modelo ya indexadas están fijadas en `fuente/scripts/rutas-produccion-v70.json`: no cambiarlas.

## Publicación (Método B)

1. Copiar el contenido de `docs/deploy-hostinger.yml.txt` en GitHub: **Add file → Create new file → `.github/workflows/deploy-hostinger.yml`** → Commit.
2. Crear en hPanel una cuenta FTP que apunte a `public_html` de hospitalcelular.net.
3. En **Settings → Secrets and variables → Actions** crear `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` (y opcional `FTP_SERVER_DIR`).
4. Cada push a `main` que cambie `site/` sube por FTPS (`SamKirkland/FTP-Deploy-Action@v4.4.0`, puerto 21, `dangerous-clean-slate: false`: **no borra nada** del servidor). Si faltan los secretos, el job se salta.
5. Después de la primera subida: borrar caché en hPanel y revisar en incógnito (inicio, `/modelos/`, `/reparacion-de-celular-honor-en-monterrey/`, un modelo, `/robots.txt`, `/sitemap.xml`; 412 y 1440 px; claro y oscuro). Reenviar el sitemap en Search Console.

## Reglas

- **Nunca** subir contraseñas, tokens ni archivos `.env` a este repositorio. Las credenciales FTP van solo en *GitHub Secrets*.
- Antes de la primera subida: respaldo completo de `public_html`.
- No tocar DNS, correo (MX), otros sitios del hosting ni `wp-viejo-2026-11-25.zip`.
- Un solo camino de publicación: si otro flujo publica su propio build sobre `public_html`, pisa esta versión.
