# Hospital Celular · hospitalcelular.net (Método B: GitHub → Hostinger por SSH)

Sitio estático de Hospital Celular (reparación de celulares y pantallas, Monterrey) con la capa SEO de producción integrada. Versión **v75** (7 dic 2026): v73 + envío del formulario por correo (`send.php`, v74) + hover legible de botones contorno (v75).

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
│   └── deploy-hostinger.yml.txt  # Copia del workflow FTP anterior (inactivo)
├── .github/workflows/
│   ├── deploy-produccion.yml     # PUBLICA en hospitalcelular.net (manual, escribir PUBLICAR)
│   └── deploy-hostinger.yml      # FTP anterior: inactivo (no hay secretos FTP)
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

1. **Verificar antes de publicar:** regenerar `site/` y revisarlo en local (`npx serve site` o similar) o en la vista previa de Vercel (noindex). Ya no existe subdominio de prueba (`prueba.hospitalcelular.net` se retiró el 7 dic 2026).
2. Hacer commit y push a `main`. **El push no publica nada.**
3. Solo con la aprobación del comandante: en GitHub → **Actions → «Deploy PRODUCCIÓN (hospitalcelular.net)» → Run workflow**, escribir `PUBLICAR`.
4. El workflow revisa `site/` (sin noindex, con GTM-WXGPKQRD, sin `vercel.json`) y que el destino sea `.../hospitalcelular.net/public_html`, y sube por **rsync/SSH sin `--delete`**: **no borra nada** del servidor (WordPress viejo, `wp-viejo-*.zip` y respaldos quedan intactos).
5. Secretos usados (GitHub → Settings → Secrets → Actions): `SSH_PRIVATE_KEY`, `SSH_HOST`, `SSH_PORT`, `SSH_USER`, `PROD_DIR`. La llave pública está en hPanel → Acceso SSH (`github-actions-hospitalcelular-prueba`); no quitarla.
6. Después de publicar: revisar en incógnito (inicio, `/modelos/`, un modelo, `/robots.txt`, `/sitemap.xml`; móvil y escritorio).

El workflow FTP anterior (`deploy-hostinger.yml`) queda inactivo: no se crean secretos FTP.

## Reglas

- **Nunca** subir contraseñas, tokens ni archivos `.env` a este repositorio. Las credenciales (llave SSH) van solo en *GitHub Secrets*.
- Antes de cada publicación importante: respaldo de `public_html` fuera de esa carpeta (p. ej. `~/respaldos-hospitalcelular/`).
- No tocar DNS, correo (MX), otros sitios del hosting ni `wp-viejo-2026-11-25.zip`.
- Un solo camino de publicación: si otro flujo publica su propio build sobre `public_html`, pisa esta versión.

## Formulario de cotización (`send.php`, v74)

- `#cForm` («Solicita tu cotización» en `/#/contacto` y `/#/cotizar`): **Enviar por WhatsApp** (principal) abre el chat; **Enviar por correo** hace `fetch` POST a `/send.php`.
- `send.php` envía por SMTP de Zoho (`smtp.zoho.com:587` STARTTLS) como `info@hospitalcelular.net` («Hospital Celular») con PHPMailer (`lib/phpmailer/`, bloqueado por `lib/.htaccess`). Asunto `Nueva cotización · Marca Modelo`, Reply-To = correo del visitante. Responde JSON.
- Anti-spam: honeypot `website`, tiempo mínimo de llenado (campo `t`, 4 s), validación, 5 envíos/hora por IP, Origin del propio dominio.
- **Credenciales y destinatarios** en `~/domains/hospitalcelular.net/hc-mail.php` (fuera de `public_html`, chmod 600). **Nunca** en el repositorio. Destinatarios actuales: los mismos que usaban los formularios de WordPress.
- GTM: evento `form_submit` (`form_id: cForm`, `form_method: whatsapp|correo`, `form_ok`).
- La vista previa de Vercel no lleva `send.php` (no ejecuta PHP).
