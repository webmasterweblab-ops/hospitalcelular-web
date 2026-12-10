# Secciones de la maqueta Hospital Celular

Réplica visual basada en el sistema de diseño de la maqueta original, con textos, contacto e imágenes de Hospital Celular (reparación de celulares y pantallas). Las etiquetas `hc01`–`hc36` siguen visibles; para ocultarlas, añade `class="hc-labels-off"` al `body` o quita `css/hc-labels.css`.

## Publicación

- Producción: https://hospitalcelular-maqueta.vercel.app
- Alias del equipo: https://hospitalcelular-maqueta-weblab5.vercel.app
- Proyecto Vercel: `hospitalcelular-maqueta` (equipo Weblab, `weblab5`)

## Contenido v3

| Sección | Qué hay ahora |
|---|---|
| hc01 Menú | Logo oficial (cruz roja + HospitalCelular phones&more) en color sobre el menú blanco y en versión con texto blanco sobre el pie oscuro. Enlaces: Servicios, ¿Cómo funciona?, Garantía, Preguntas, Nosotros, Contacto. Botones Llamar (`tel:+528183707373`, (81) 8370 7373) y Diagnóstico (WhatsApp al (81) 1113 8300). Sin Explorar, Mapa, Planes, Iniciar sesión, Publicar, favoritos ni notificaciones. |
| hc02 Portada | Palabra gigante rotativa **arriba** (PANTALLA, BATERÍA, CÁMARA, CARGA) y el texto **abajo**, sin solaparse. Etiqueta lateral `01 PANTALLA` (y equivalentes). Fondo con fotos de reparación (stock libre, locales). Chip, título, párrafo, Cotiza / Ver servicios, checks y chips de tipo de reparación hacia WhatsApp. Tarjeta de ejemplo «Orden de servicio» a la derecha. |
| hc03 Marcas | Banda: Reparamos todas las marcas (iPhone, Samsung, Xiaomi, Motorola, Huawei, Honor, OPPO, Google Pixel, LG, ZTE). |
| hc16 Categorías destacadas | Fila de 6 tarjetas (iPhone, Samsung Galaxy, Xiaomi / Redmi, Motorola, Huawei, Google Pixel) debajo de la franja de marcas. Cada una lleva a `#/modelos` filtrado por esa marca (iPhone abre la familia iPhone de Apple). En móvil, carrusel horizontal con scroll-snap (~2.2 tarjetas). Fotos de Wikimedia Commons (CC BY-SA 4.0), no se usaron imágenes de MobileSentrix. |
| hc04 Testimonios | Tres reseñas de ejemplo (María R., Jorge L., Ana C.), sin ciudades. Pendientes de confirmación. |
| hc05 Servicios | Cuatro tarjetas: cambio de pantalla, batería, cámara y puerto de carga, con fotos de reparación y enlace a WhatsApp. «Ver todos» lleva a `#/servicios`. |
| hc06 Fallas comunes | «¿Qué le pasó a tu celular?»: pantalla rota, batería agotada, no carga, cámara, no enciende y microsoldadura. Cada poster abre WhatsApp. El fondo claro es el predeterminado; hay dos propuestas de fondo oscuro activables con `?hc06=humo` (humo y haz rojo) y `?hc06=geo` (polígonos negros con líneas rojas). El título pasa a blanco y el acento `FALLAS COMUNES` se mantiene en `#d60000`. |
| hc07 Cómo funciona | En escritorio, tres pasos: Diagnóstico, Reparación, Entrega (v71: sin «mismo día»). Foto de microscopio de reparación. Desde v65, en móvil (≤860px) hay un 4.º paso, «Garantía de 30 días por escrito»: «Cada reparación sale con garantía por escrito. Si algo falla dentro del periodo, lo revisamos.» El título pasa a «en 4 pasos». |
| hc08 Confianza | (v71) Cuatro celdas: 30 días / Garantía por escrito, 1 a 1 / Reparación a nivel componente, +25 años / De experiencia, +50,000 / Reparaciones realizadas (cifras del cliente). Ya no hay «mismo día» ni «+2,500». Desde v65 esta sección se oculta en móvil; el punto de garantía queda en el 4.º paso de hc07. |
| hc09 Tipos de servicio | Diagnóstico, Reparación de pantalla, Batería/cámara/carga y Microsoldadura. **Sin precios.** Cada tarjeta cotiza por WhatsApp. |
| hc10 Cotiza | Recordatorio con campo opcional «qué le pasa al equipo» que abre WhatsApp. No es un alta de alertas ni pide correo. |
| hc11 FAQ | 6 de las 12 preguntas oficiales de Hospital Celular (las más consultadas), con enlace a `#/ayuda` para ver el set completo. Incluye notas importantes resaltadas y el mapa de la sucursal. |
| hc12 Pie | CTA final, wordmark, navegación, columna Contacto (teléfono, WhatsApp, correo, dirección con Google Maps), aviso/términos (enlaces `#`, pendientes), Facebook e Instagram. |
| hc13 WhatsApp | Botón flotante a `https://wa.me/528111138300`. |

### Páginas internas

| Ruta | Sección | Contenido |
|---|---|---|
| `#/servicios` | hc14, hc15 | Portada y listado de servicios (reemplaza el catálogo). |
| `#/nosotros` | hc23, hc24 | Taller en Monterrey, servicios y dirección real. Sin historia inventada. |
| `#/ayuda` | hc25, hc26 | Las 12 preguntas frecuentes oficiales de Hospital Celular, con correo y WhatsApp. |
| `#/contacto` | hc27, hc28, hc29 | Datos reales, formulario que abre WhatsApp (no envía solo) y cómo llegar con Google Maps. |
| `#/modelos` | hc17, hc18, hc19, hc20 | Catálogo de modelos para cotizar la reparación por WhatsApp: cabecera, losetas de marca, filtro (marca y serie) y rejilla con búsqueda y paginación. Un solo botón por tarjeta: «Cotizar reparación». |
| `#/` (404) | hc36 | Página no encontrada. |

### Rutas retiradas (redirigen al inicio)

`#/acciones`, `#/accion/…`, `#/publicar`, `#/planes`, `#/descuentos`, `#/alianzas` y `#/blog` (y artículos) redirigen a `#/`. Eran de la plataforma anterior (catálogo, ficha, publicar, planes, cupones, alianzas y blog) y no aplican a un taller de reparación. hc16 se usa en el inicio (Categorías destacadas). hc17–hc20 se usan en `#/modelos`. Las etiquetas hc21–hc22 y hc30–hc35 quedan sin página propia, documentadas aquí.

### Contacto (solo Hospital Celular)

- Llamadas: (81) 8370 7373 → `tel:+528183707373`
- WhatsApp: (81) 1113 8300 → `https://wa.me/528111138300`
- Correo: info@hospitalcelular.net → `mailto:info@hospitalcelular.net` (botón en Contacto, pie, menú móvil y landing de Motorola)
- Correo: info@hospitalcelular.net
- Dirección: Jaumave #4269 entre Jardín de Babilonia y Jardín de Versalles, Col. Jardín de las Mitras, Monterrey, N.L. (enlace a búsqueda en Google Maps)
- Facebook: https://www.facebook.com/hospitalcelular.net
- Instagram: https://www.instagram.com/hospitalcelular/
- Horario (v67): lunes a viernes 10:00 a.m. – 8:00 p.m.; sábados 10:00 a.m. – 3:00 p.m.; domingo cerrado (Contacto y pie).

### Pendientes de confirmar con John

- (Resuelto en v71) La cifra «+2,500» se reemplazó por «+50,000» (cliente).
- Testimonios de María R., Jorge L. y Ana C. (hc04): son de ejemplo.
- Textos y URLs de Aviso de privacidad y Términos (hoy apuntan a `#`).
- La tarjeta «Orden de servicio» del hero (iPhone 14 Pro, 45 min) es un ejemplo de la referencia de contenido, no un caso real.

## Logo v3.1

El logo oficial que envió John (`/workspace/hospitalcelular/assets/logo-hospital-celular.png`, 2172×724, ya con fondo transparente) se recortó y se exportó en:

- `sitio/assets/hc/logo-400.png` y `logo-800.png` (1x / 2x, color, para el menú blanco)
- `sitio/assets/hc/logo-dark-400.png` y `logo-dark-800.png` (texto negro pasado a blanco; la cruz y «Celular» siguen en rojo, para el pie oscuro)
- Favicon con la cruz roja: `favicon-32.png`, `favicon-48.png`, `apple-touch-180.png`

El color primario del sitio es `#d60000` (botones, acentos, enlaces, chips, overlay del hero, badges e iconos; hover `#b00000`, activo `#8a0000`). El texto sobre rojo es blanco (contraste 5.44:1, AA). `theme-color` y la barra de progreso usan el mismo rojo.

### Capturas v3.1 (logo)

- `/workspace/hospitalcelular/replica-ludis/capturas/replica-hero-v3-1-1440.png`
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-footer-v3-1-1440.png`

### Capturas v3.2 (logo + color primario #d60000)

- `/workspace/hospitalcelular/replica-ludis/capturas/replica-hero-v3-2-1440.png`
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-home-v3-2-1440.png`
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-hero-v3-2-390.png`

### Capturas v3.3 (logo v2 + WhatsApp fijo + logo más grande)

- `/workspace/hospitalcelular/replica-ludis/capturas/replica-hero-v3-3-1440.png` (1440×900)
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-footer-v3-3-1440.png` (1440×1020, pie completo)
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-hero-v3-3-390.png` (390×844)
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-contacto-v3-3-1440.png` (1440×900)

Logo v2: fuente `/workspace/hospitalcelular/assets/logo-hospital-celular-v2.png`. El mismo arte (contorno blanco) se usa en menú y pie. Tamaños CSS: menú 50 px (antes 42), pie 66 px (antes 54); en móvil 42 / 56 px. Favicon: cruz recortada del logo v2.

hc13: `position: fixed` (antes lo pisaba `.hc-sec { position: relative }`), 60 px, z-index 200, verde #25D366, `https://wa.me/528111138300?text=Hola,%20quiero%20cotizar%20una%20reparación.`


## Capturas v3

- `/workspace/hospitalcelular/replica-ludis/capturas/replica-home-v3-1440.png`
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-hero-v3-1440.png`
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-hero-v3-390.png`

También se comprobó el hero a 1280 px: la palabra gigante no solapa el texto en 1440, 1280 ni 390.

## Imágenes (licencia libre, copias locales en `sitio/assets/hc/`)

Todas se descargaron y recortaron para la maqueta. Licencias: [Pexels License](https://www.pexels.com/license/) y [Unsplash License](https://unsplash.com/license) (uso libre; la atribución no es obligatoria).

| Archivo | Motivo | Fuente |
|---|---|---|
| hero-tecnico.webp / poster-tecnico.webp | Técnico revisando un equipo (hero PANTALLA y poster «No enciende») | Pexels, Bulat843, [Technician Fixing Smartphone in Workshop](https://www.pexels.com/photo/technician-fixing-smartphone-in-workshop-37688152/) |
| hero-microscopio.webp / servicio-microscopio.webp | Microscopio de reparación (hc07 y Diagnóstico) | Pexels, Tima Miroshnichenko, [Technician Repairing Phone with Microscope](https://www.pexels.com/photo/man-person-smartphone-broken-6755092/) |
| hero-soldadura.webp / poster-soldadura.webp | Microsoldadura | Pexels, Bulat843, [Close-up of an Electronic Repair Technician at Work](https://www.pexels.com/photo/close-up-of-an-electronic-repair-technician-at-work-40645010/) |
| hero-inspeccion.webp / poster-inspeccion.webp | Técnico inspeccionando un celular (batería; en Nosotros hasta v60) | Pexels, Bulat843, [Mechanic Inspecting Smartphone in Workshop](https://www.pexels.com/photo/mechanic-inspecting-smartphone-in-workshop-40012869/) |
| nosotros-taller-v62.webp | Nosotros · «EL TALLER» (v62) | Imagen proporcionada por el cliente (técnico de Hospital Celular con lupa y desarmador sobre tapete azul; logo visible en la sudadera). Convertida a webp de alta calidad (1437×1095, q90), sin recorte ni alteración de color. La foto de Pexels de v61 (Tima Miroshnichenko) ya no se usa en el sitio. |
| hero-internos.webp / servicio-internos.webp | Interior de un equipo (hero BATERÍA) | Unsplash, [photo-1581092918056-0c4c3acd3789](https://unsplash.com/photos/8qEB0fJrySY) |
| hero-carga.webp / poster-carga.webp | Celular y cable (hero CARGA / no carga) | Pexels, [photo 4195325](https://www.pexels.com/photo/4195325/) |
| hero-camara.webp / servicio-camara.webp | Uso de la cámara del celular | Pexels, [photo 5082579](https://www.pexels.com/photo/5082579/) |
| servicio-pantallas.webp | Varios iPhone (servicio de pantalla) | Unsplash, [photo-1556656793-08538906a9f8](https://unsplash.com/photos/xD5SFht7hKk) |
| poster-pantalla.webp | Celular sobre mesa («Pantalla rota») | Pexels, [photo 699122](https://www.pexels.com/photo/699122/) |
| servicio-iphone.webp | Celular en la mano (disponible) | Pexels, [photo 887751](https://www.pexels.com/photo/887751/) |

| categorias/iphone.webp | iPhone 15 Pro y 15 Pro Max (hc16) | Wikimedia Commons, IPHONE 15, [IPhone 15 Pro & iPhone 15 Pro Max](https://commons.wikimedia.org/wiki/File:IPhone_15_Pro_%26_iPhone_15_Pro_Max.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (recortado, fondo removido, rotado) |
| categorias/samsung.webp | Samsung Galaxy S24 Ultra (hc16) | Wikimedia Commons, Dinkun Chen, [SAMSUNG Galaxy S24 Ultra (2)](https://commons.wikimedia.org/wiki/File:SAMSUNG_Galaxy_S24_Ultra_(2).jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (recortado, fondo removido, rotado) |
| categorias/xiaomi.webp | Xiaomi 13T (hc16) | Wikimedia Commons, けいあ, [Xiaomi 13T XIG04](https://commons.wikimedia.org/wiki/File:Xiaomi_13T_XIG04(%E3%82%A2%E3%83%AB%E3%83%91%E3%82%A4%E3%83%B3%E3%83%96%E3%83%AB%E3%83%BC).jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (recortado, fondo removido) |
| categorias/motorola.webp | Motorola Moto G Play 2021 (hc16) | Wikimedia Commons, Andrepoiy, [Motorola moto g play (2021) Rear](https://commons.wikimedia.org/wiki/File:Motorola_moto_g_play_(2021)_Rear.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (recortado, fondo removido, rotado) |
| categorias/huawei.webp | Huawei Pura 70 Ultra (hc16) | Wikimedia Commons, HundenvonPenang, [Huawei Pura 70 Ultra](https://commons.wikimedia.org/wiki/File:Huawei_Pura_70_Ultra.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (recortado, fondo removido, rotado) |
| categorias/pixel.webp | Google Pixel 8 Pro y Pixel 7 Pro (hc16) | Wikimedia Commons, SimonWaldherr, [Google Pixel 8 Pro and Google Pixel 7 Pro](https://commons.wikimedia.org/wiki/File:Google_Pixel_8_Pro_and_Google_Pixel_7_Pro.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (recortado, fondo removido, rotado) |

## Notas de implementación

- Sitio estático con enrutado por hash (`#/`, `#/servicios`, etc.). Los anclas internas usan `data-scroll` (no `href="#hc05"`) para no romper el router.
- El menú y el pie son compartidos en todas las páginas.
- `vercel.json` mantiene `X-Robots-Tag: noindex`.

### Capturas v4 (nuevo menú + hero según la referencia de John)

- `/workspace/hospitalcelular/replica-ludis/capturas/replica-hero-v4-1440.png` (1440×900)
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-hero-v4-390.png` (390×844)
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-hero-v4-comparacion.png` (referencia vs réplica)

Recortado de la referencia (`/workspace/hospitalcelular/assets/referencia-hero-menu.png`): fondo de luces + iPhone + pedestal (`assets/hc/hero-v4-bg.webp`, texto/tarjeta/puntos pintados por inpaint) y el trazo rojo bajo «mismo día» (`assets/hc/hero-v4-brush.png`). El resto (menú, tipografía, chip, botones, tarjeta de orden, paginación) es HTML/CSS. Slider de 4 slides (PANTALLA, BATERÍA, CÁMARA, CARGA) con la misma escena; cambia la etiqueta lateral y los datos de la tarjeta.



### Capturas v4.1 (carrusel de marcas con logos de John, fondo blanco)

John envió una rejilla de logos (`/workspace/hospitalcelular/assets/logos-marcas.png`, 944×1086, 4×7). Se recortó cada logo a color, con fondo transparente y un margen de 10 px. Se omitieron los duplicados de Alcatel y Hisense: 25 logos únicos en `sitio/assets/hc/marcas/`.

La banda hc03 ahora es blanca (ya no roja), con el título «Reparamos todas las marcas» y un marquee horizontal infinito. Los logos miden 44 px de alto en escritorio y 32 px en móvil. La animación se pausa al pasar el mouse.

- `/workspace/hospitalcelular/replica-ludis/capturas/replica-marcas-v4-1-1440.png` (1440×900, con el hero arriba)
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-marcas-v4-1-390.png` (390×844)

Logos (en el orden de la rejilla, sin duplicados): iPhone, iPad, Apple Watch, Samsung, Huawei, Honor, Motorola, Xiaomi, Redmi by Xiaomi, Alcatel, Hisense, Google Pixel, Sony, Lenovo, ZTE, LG, Nokia, vivo, TCL, Infinix, Lanix, OnePlus, Tecno Mobile, Wiko, Cubot.



### Capturas v4.2 (slider de 2 slides, hero más bajo, carrusel de marcas en movimiento)

El slider principal (hc02) ahora tiene **2 slides** de la misma altura:

1. El diseño oscuro actual (luces rojas, iPhone en pedestal, tarjeta de orden).
2. «Tu celular, en buenas manos» según la referencia de John (`/workspace/hospitalcelular/assets/referencia-slide2.png`). Fondo: foto de la referencia con el texto, el botón y la barra blanca recortados por inpaint (`assets/hc/hero-v4-2-bg.webp`). Título, subtítulo, botón «SOLICITAR COTIZACIÓN» (WhatsApp) y barra de 3 ítems (Pantallas, Baterías, Reparaciones) son HTML/CSS con íconos SVG.

Se quitaron los slides 3 y 4 (batería, cámara, carga). Si John quiere más, se pueden agregar.

Altura del hero en escritorio 1440: **antes ~798 px** (`100svh - 102 px` en un viewport de 900). **Ahora 600 px**. La franja de marcas queda visible en el primer pantallazo (header 102 + hero 600 + marcas 126 = 828, cabe en 1440×900). En móvil 390 el contenido va apilado y compacto.

La franja hc03 (logos) gira sola, en bucle infinito y sin saltos: 36 s por vuelta en escritorio, 32 s en móvil. Sigue animando aunque el sistema tenga `prefers-reduced-motion`. Se pausa al pasar el mouse.

- `/workspace/hospitalcelular/replica-ludis/capturas/replica-hero-v4-2-slide1-1440.png` (1440×900)
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-hero-v4-2-slide2-1440.png` (1440×900)
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-hero-v4-2-slide1-390.png` (390×844)
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-hero-v4-2-slide2-390.png` (390×844)
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-slide2-comparacion.png` (referencia vs slide 2)
- `/workspace/hospitalcelular/replica-ludis/capturas/replica-marcas-v4-2-t0.png` y `replica-marcas-v4-2-t1.png` (misma sección, 2.5 s de diferencia; el transform pasó de −283 px a −618 px y se ven logos distintos)


## Página de modelos (`#/modelos`) y CSV

Página tipo catálogo (referencia de John: «Nuestra Tienda») para cotizar la reparación de un modelo por WhatsApp. Ruta: `https://hospitalcelular-maqueta.vercel.app/#/modelos`.

- **hc17** Cabecera oscura: «Modelos que reparamos», acento rojo y diagonal roja.
- **hc18** Losetas de marca (fotos de `assets/hc/categorias/` cuando existen; logos de `assets/hc/marcas/` para Redmi, POCO, OPPO, OnePlus, Realme, Lenovo, ZTE, LG y Alcatel). En escritorio las losetas se acomodan en dos filas. En anchos de 900 px o menos es un carrusel horizontal: se desliza solo hacia la derecha en bucle, se puede arrastrar, muestra un recorte de la siguiente loseta y una flecha roja, y se pausa al tocarlo (reanuda a los 3 s). Con `prefers-reduced-motion` no se mueve solo, pero sigue siendo deslizable. Al pulsar, filtran el listado.
- **hc19** Filtro lateral por marca y, si hay marca elegida, por serie. En móvil se abre como panel.
- **hc20** Rejilla de 12 modelos por página, buscador por nombre y paginación. Cada tarjeta tiene un solo botón, «Cotizar reparación», que abre `https://wa.me/528111138300?text=` con el mensaje *Hola, quiero cotizar la reparación de mi [Marca] [Modelo].* No hay «Añadir» ni «Ver más». Sin precios ni especificaciones inventadas. Las fotos son imágenes de prueba (producto sobre fondo blanco, WebP 800×1000, `object-fit: contain`, carga diferida). Si no hay foto propia en el CSV, se asigna una foto representativa por generación o familia y la tarjeta lleva la leyenda «Imagen de prueba».

El menú, el pie y las tarjetas de hc16 enlazan a esta página. Filtros en la URL: `#/modelos?marca=apple&serie=iPhone&q=15&p=2`. El parámetro anterior `familia=` sigue funcionando, para no romper los enlaces de hc16.

### Cómo agregar una marca

1. Coloca un CSV en `/workspace/hospitalcelular/replica-ludis/modelos-csv/` (por ejemplo `samsung.csv`, `zte.csv`, `lg.csv`, `alcatel.csv`). El nombre del archivo es solo una pista; la marca se lee de la columna.
2. Corre, desde `replica-ludis/`:

       python3 scripts/csv-a-modelos.py

   Eso regenera `sitio/js/modelos.js`. Vuelve a publicar la maqueta en Vercel.

Columnas aceptadas (mayúsculas, acentos y sinónimos en inglés no importan):

| Dato | Encabezados que acepta |
|---|---|
| Marca | `Marca`, `brand`, `manufacturer`, `fabricante` |
| Modelo | `Modelo o concepto`, `Modelo`, `model`, `nombre`, `name`, `equipo` |
| Serie / familia (filtro) | `Familia`, `family`, `serie`, `series`, `linea`, `line`, `gama` |
| Categoría (opcional) | `Categoría`, `categoria`, `category` |
| Año (opcional) | `Año`, `ano`, `year` |
| Imagen (opcional) | `imagen`, `image`, `img`, `foto`, `photo` |
| Ejemplo | `ejemplo`, `example`, `sample` (`sí` / `yes` / `true` / `1`) |

Los CSV reales que envió John usan: `Marca`, `Categoría`, `Serie`, `Modelo` (el de Apple también acepta `Modelo o concepto`). La columna que antes se llamaba `Familia` pasó a llamarse `Serie`; el convertidor acepta ambos encabezados.

Si una marca ya tiene un CSV real, las filas de ejemplo de esa misma marca se descartan. En v53 llegaron CSV reales de Samsung, Xiaomi/Redmi/POCO, Huawei, OPPO, OnePlus, Realme, Google Pixel y Lenovo. Siguen como ejemplo (porque no vino su CSV): Motorola (4), ZTE (3), LG (3) y Alcatel (3).

Redmi y POCO se tratan como marcas propias (así vienen en la columna `Marca` de `xiaomi-poco.csv`), no se agrupan con Xiaomi.

John confirmó que se repara todo lo que viene en el CSV: cada fila con modelo o concepto se convierte en tarjeta, incluida la familia `Otros` de Apple y las series de tablet/laptop de Lenovo. Ya no se omiten conceptos. `HC_MODELOS.omitidos` queda vacío. En `xiaomi-poco.csv` hay dos filas idénticas de Redmi 10 (Redmi Series); las dos se dejaron, con id distinto.

En esta versión (v53): **1362 modelos y 15 marcas**. Del CSV real: Apple 132 (51 iPhone, 45 iPad, 34 Apple Watch y 2 de Otros: «All iPhone LCDs» e «iPhone Duo»), Samsung 257, Xiaomi 93, Redmi 167, POCO 49, Huawei 193, OPPO 200, OnePlus 62, Realme 117, Google Pixel 38 y Lenovo 41 (1349). Más 13 de ejemplo: Motorola 4, ZTE 3, LG 3 y Alcatel 3.

Si el CSV trae la columna `imagen` (también `image`, `img`, `foto` o `photo`), esa ruta se usa tal cual y no se marca como prueba. Debe ser un archivo ya dentro del sitio, por ejemplo `assets/hc/modelos/mios/foto.webp`. Las URLs externas no se descargan solas. Si la celda va vacía, el convertidor asigna una imagen de prueba de `sitio/assets/hc/modelos/prueba/` según la generación o la familia (todas las tarjetas quedan con imagen). En `modelos.js` eso queda como `imagenPrueba: true` e `imagenClave`.

### Imágenes de prueba de `#/modelos` (licencia libre)

Copias locales en `sitio/assets/hc/modelos/prueba/`, recortadas y pasadas a WebP 800×1000 con fondo blanco. Varias se reutilizan de `categorias/`. **Si estas fotos pasan al sitio final hay que dejar visible la atribución** (casi todas son CC BY o CC BY-SA).

| Archivo | Foto de (se aplica a) | Fuente y licencia |
|---|---|---|
| modelos/prueba/iphone-15.webp | iPhone 15 Pro y 15 Pro Max (iPhone 15, y de forma representativa 16, 17, 18, Air, 16e y 17e) | Wikimedia Commons, IPHONE 15, [IPhone 15 Pro & iPhone 15 Pro Max](https://commons.wikimedia.org/wiki/File:IPhone_15_Pro_%26_iPhone_15_Pro_Max.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (la misma que categorias/iphone.webp) |
| modelos/prueba/iphone-14.webp | iPhone 14 Pro (iPhone 14, y de forma representativa el 13) | Wikimedia Commons, Hajoon0102, [Back of the iPhone 14 Pro](https://commons.wikimedia.org/wiki/File:Back_of_the_iPhone_14_Pro.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/iphone-12.webp | iPhone 12 Pro | Wikimedia Commons, 茅野ふたば, [IPhone 12 Pro backside](https://commons.wikimedia.org/wiki/File:IPhone_12_Pro_backside.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/iphone-11.webp | iPhone 11 Pro Max | Wikimedia Commons, Ahmadkurdi44, [Iphone 11 pro max](https://commons.wikimedia.org/wiki/File:Iphone_11_pro_max.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/iphone-x.webp | iPhone X (también XS y XR) | Wikimedia Commons, MichalPL, [IPhone X rear](https://commons.wikimedia.org/wiki/File:IPhone_X_rear.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/iphone-8.webp | iPhone 8 Plus (también SE 2020) | Wikimedia Commons, 茅野ふたば, [IPhone 8 Plus silver](https://commons.wikimedia.org/wiki/File:IPhone_8_Plus_silver.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/iphone-se3.webp | iPhone SE (3.ª gen, 2022) | Wikimedia Commons, Hajoon0102, [Back of the iPhone SE (3rd generation)](https://commons.wikimedia.org/wiki/File:Back_of_the_iPhone_SE_(3rd_generation).jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/iphone-7.webp | iPhone 7 Rose Gold | Wikimedia Commons, MacRepairDundee.co.uk, [IPhone 7 - A1778 Rose Gold - Back (retouch) (white BG no shadow)](https://commons.wikimedia.org/wiki/File:IPhone_7_-_A1778_Rose_Gold_-_Back_(retouch)_(white_BG_no_shadow).jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/iphone-6s.webp | iPhone 6s (también 6 y SE 2016) | Wikimedia Commons, Raimond Spekking, [IPhone 6s - rear view-92671](https://commons.wikimedia.org/wiki/File:IPhone_6s_-_rear_view-92671.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/iphone-5s.webp | iPhone 5s (también 5 y 5C) | Wikimedia Commons, Raimond Spekking, [IPhone 5s (model A1457)-3319](https://commons.wikimedia.org/wiki/File:IPhone_5s_(model_A1457)-3319.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/iphone-4s.webp | iPhone 4S (también 4; recortado y rotado de una comparación) | Wikimedia Commons, 246-You, [IPhone 4S Compared to iPhone 3GS](https://commons.wikimedia.org/wiki/File:IPhone_4S_Compared_to_iPhone_3GS.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| modelos/prueba/ipad-pro.webp | iPad Pro 11" 2.ª gen (toda la familia iPad Pro) | Wikimedia Commons, 茅野ふたば, [IPad Pro 11-inch (2nd generation) back side (20250525 154809)](https://commons.wikimedia.org/wiki/File:IPad_Pro_11-inch_(2nd_generation)_back_side_(20250525_154809).jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/ipad-air.webp | iPad Air 11" M2 (toda la familia iPad Air) | Wikimedia Commons, 茅野ふたば, [IPad Air 11-inch (M2) back side (20250525 154602)](https://commons.wikimedia.org/wiki/File:IPad_Air_11-inch_(M2)_back_side_(20250525_154602).jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/ipad-mini.webp | iPad Mini 6 (toda la familia iPad Mini) | Wikimedia Commons, 茅野ふたば, [IPad Mini 6 back side (20250525 154241)](https://commons.wikimedia.org/wiki/File:IPad_Mini_6_back_side_(20250525_154241).jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/ipad.webp | iPad 10.ª gen (iPad de línea base) | Wikimedia Commons, Wiikiipediia, [Ipadtenthgen](https://commons.wikimedia.org/wiki/File:Ipadtenthgen.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/watch-series.webp | Apple Watch Series 8 (todos los Watch, Ultra y SE) | Wikimedia Commons, Terminator216, [Apple Watch Series 8 Midnight Aluminium Case](https://commons.wikimedia.org/wiki/File:Apple_Watch_Series_8_Midnight_Aluminium_Case.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/samsung-s.webp | Samsung Galaxy S24 Ultra (Serie S, Serie Note y Tab Serie S) | Wikimedia Commons, Dinkun Chen, [SAMSUNG Galaxy S24 Ultra (2)](https://commons.wikimedia.org/wiki/File:SAMSUNG_Galaxy_S24_Ultra_(2).jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (la misma que categorias/samsung.webp) |
| modelos/prueba/samsung-a.webp | Samsung Galaxy A55 5G (Serie A, Serie M y Tab Serie A) | Wikimedia Commons, Captainmorlypogi1959, [Samsung Galaxy A55 5G 2024 (cropped)](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_A55_5G_2024_(cropped).jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/samsung-z.webp | Samsung Galaxy Z Flip (familia Galaxy Z) | Wikimedia Commons, marcusph, [Samsung Galaxy Z Flip (unfolded)](https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_Z_Flip_(unfolded).png), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/xiaomi.webp | Xiaomi 13T (Xiaomi, Mi, Black Shark; también stand-in de POCO) | Wikimedia Commons, けいあ, [Xiaomi 13T XIG04](https://commons.wikimedia.org/wiki/File:Xiaomi_13T_XIG04(%E3%82%A2%E3%83%AB%E3%83%91%E3%82%A4%E3%83%B3%E3%83%96%E3%83%AB%E3%83%BC).jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (la misma que categorias/xiaomi.webp) |
| modelos/prueba/redmi.webp | Redmi Note 12 (todas las series Redmi) | Wikimedia Commons, Maksdroider, [Redmi Note 12 back](https://commons.wikimedia.org/wiki/File:Redmi_Note_12_back.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/motorola-g.webp | Motorola Moto G Play 2021 (familia Moto G) | Wikimedia Commons, Andrepoiy, [Motorola moto g play (2021) Rear](https://commons.wikimedia.org/wiki/File:Motorola_moto_g_play_(2021)_Rear.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (la misma que categorias/motorola.webp) |
| modelos/prueba/moto-edge.webp | Motorola Edge 30 Ultra (familia Edge) | Wikimedia Commons, Maksdroider, [Motorola Edge 30 Ultra front](https://commons.wikimedia.org/wiki/File:Motorola_Edge_30_Ultra_front.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/moto-razr.webp | Motorola Razr 40 (familia Razr) | Wikimedia Commons, X-SHLIED, [Motorola Razr 40](https://commons.wikimedia.org/wiki/File:Motorola_Razr_40.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| modelos/prueba/huawei-pura.webp | Huawei Pura 70 Ultra (familia Pura) | Wikimedia Commons, HundenvonPenang, [Huawei Pura 70 Ultra](https://commons.wikimedia.org/wiki/File:Huawei_Pura_70_Ultra.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (la misma que categorias/huawei.webp) |
| modelos/prueba/huawei-p.webp | Huawei P60 Pro (P, P Smart y Enjoy) | Wikimedia Commons, Maksdroider, [Huawei P60 Pro](https://commons.wikimedia.org/wiki/File:Huawei_P60_Pro.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/huawei-mate.webp | Huawei Mate 80 (Mate y Mate X) | Wikimedia Commons, 茅野ふたば, [Huawei Mate 80 rear](https://commons.wikimedia.org/wiki/File:Huawei_Mate_80_rear.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/huawei-nova.webp | Huawei nova 15 (nova, nova Y e Y) | Wikimedia Commons, 茅野ふたば, [Huawei nova 15 rear](https://commons.wikimedia.org/wiki/File:Huawei_nova_15_rear.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/pixel.webp | Google Pixel 8 Pro y Pixel 7 Pro (Pixel, Pixel a y Pixel Fold) | Wikimedia Commons, SimonWaldherr, [Google Pixel 8 Pro and Google Pixel 7 Pro](https://commons.wikimedia.org/wiki/File:Google_Pixel_8_Pro_and_Google_Pixel_7_Pro.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (la misma que categorias/pixel.webp) |
| modelos/prueba/oppo.webp | OPPO Reno 6 Pro+ (todas las series OPPO; hay un sello de seguridad de tienda) | Wikimedia Commons, 30000lightyears, [OPPO Reno 6 Pro+ back](https://commons.wikimedia.org/wiki/File:OPPO_Reno_6_Pro%2B_back.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/oneplus.webp | OnePlus 15 (todas las series OnePlus; hay un sello de seguridad de tienda) | Wikimedia Commons, Maksdroider, [OnePlus 15 back](https://commons.wikimedia.org/wiki/File:OnePlus_15_back.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/realme.webp | Realme 14 Pro Plus (todas las series Realme; hay un sujetador de exhibición) | Wikimedia Commons, Maksdroider, [Realme 14 Pro Plus back](https://commons.wikimedia.org/wiki/File:Realme_14_Pro_Plus_back.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/ipad.webp | (también stand-in de Lenovo: Tab, IdeaPad, Yoga, Chromebook y K) | (la misma foto de iPad 10.ª gen, más arriba) |
| modelos/prueba/zte-blade.webp | Orange San Francisco / ZTE Blade (familia Blade) | Wikimedia Commons, Asim Saleem (Asim18), [Orange San Francisco (ZTE Blade)](https://commons.wikimedia.org/wiki/File:Orange_San_Francisco_(ZTE_Blade).jpg), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| modelos/prueba/zte-axon.webp | ZTE Axon 10 Pro (familia Axon) | Wikimedia Commons, Willwongprd, [Front of ZTE Axon 10 Pro](https://commons.wikimedia.org/wiki/File:Front_of_ZTE_Axon_10_Pro.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| modelos/prueba/lg-velvet.webp | LG Velvet (también el Wing, no hubo foto de producto limpia) | Wikimedia Commons, LG전자, [LG Velvet Aurora Green version (cropped)](https://commons.wikimedia.org/wiki/File:LG_Velvet_Aurora_Green_version_(cropped).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| modelos/prueba/lg-k.webp | LG K62 (familia K; recorte del teléfono izquierdo) | Wikimedia Commons, LGEPR, [producto LG K62, K52, K42](https://commons.wikimedia.org/wiki/File:LG%EC%A0%84%EC%9E%90%EA%B0%80_%EB%8C%80%ED%99%94%EB%A9%B4,_%ED%9B%84%EB%A9%B4_%EC%BF%BC%EB%93%9C_%EC%B9%B4%EB%A9%94%EB%9D%BC,_%EB%8C%80%EC%9A%A9%EB%9F%89_%EB%B0%B0%ED%84%B0%EB%A6%AC_%EB%93%B1_%EC%B5%9C%EC%8B%A0_%ED%8A%B8%EB%A0%8C%EB%93%9C%EB%A5%BC_%EB%B0%98%EC%98%81%ED%95%9C_%EC%8B%A4%EC%86%8D%ED%98%95_%EC%8A%A4%EB%A7%88%ED%8A%B8%ED%8F%B0_3%EC%A2%85(K62,_K52,_K42)%EC%9D%84_%EC%84%A0%EB%B3%B4%EC%9D%B8%EB%8B%A4._%EC%99%BC%EC%AA%BD%EB%B6%80%ED%84%B0_LG_K62,_K52,_K42_%EC%A0%9C%ED%92%88_%EC%82%AC%EC%A7%84_-_50377115956.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| modelos/prueba/alcatel.webp | Alcatel 1S (todas las familias Alcatel) | Wikimedia Commons, MK-n-1742, [Alcatel 1S](https://commons.wikimedia.org/wiki/File:Alcatel_1S.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |

### Logos de marca añadidos en v53

Además de los 25 logos de la rejilla de John (`sitio/assets/hc/marcas/`), se agregaron tres wordmarks para las marcas nuevas que no estaban en esa rejilla:

| Archivo | Marca | Fuente y licencia |
|---|---|---|
| marcas/oppo.png | OPPO | Wikimedia Commons, OPPO, [OPPO logo](https://commons.wikimedia.org/wiki/File:OPPO_logo.svg), dominio público |
| marcas/realme.png | Realme | Wikimedia Commons, [Realme logo](https://commons.wikimedia.org/wiki/File:Realme_logo.svg), dominio público |
| marcas/poco.png | POCO | Wikimedia Commons, [Poco logo 2022](https://commons.wikimedia.org/wiki/File:Poco_logo_2022.svg), dominio público |

OnePlus, Lenovo y Redmi ya venían en la rejilla de John (`oneplus.png`, `lenovo.png`, `redmi.png`).

## Landings SEO (v63)

- `/reparacion-de-celular-motorola-en-monterrey/` — página real de aterrizaje de Motorola (no es un stub). Title, H1 y listado de los modelos Motorola del catálogo (desde v67: 212 modelos reales del CSV). El generador `generar-rutas-viejas.py` no la sobrescribe. Se regenera con `scripts/generar-landing-marca.py motorola` (o el envoltorio `generar-landing-motorola.py`).
- `/reparacion-de-celular-honor-en-monterrey/` — (v67) landing de Honor con 159 modelos reales. Se regenera con `scripts/generar-landing-marca.py honor`.

## v65 (móvil)

- En hc07, solo en móvil, se agregó la tarjeta **04 Garantía de 30 días por escrito**, con el texto: «Cada reparación sale con garantía por escrito. Si algo falla dentro del periodo, lo revisamos.» No usa «sin costo» ni «express». En escritorio la rejilla sigue en 3 columnas y esta tarjeta no se muestra. El título «Tu reparación en 3 pasos» pasa a «en 4 pasos» solo en móvil.
- La sección hc08 («Por qué Hospital Celular — Confianza que se gana en cada reparación») se oculta en móvil (`display:none` a ≤860px) y se mantiene en escritorio. En móvil, el enlace de menú «Garantía» lleva al paso 04 de hc07.

## v66 (teléfonos y correo)

- Las llamadas usan el teléfono de oficina **(81) 8370 7373** (`tel:+528183707373`) en encabezado, menú móvil, pie, Contacto y landing de Motorola. El número anterior (81) 1113 8300 ya no aparece como teléfono de llamada.
- WhatsApp se mantiene en **(81) 1113 8300** (`https://wa.me/528111138300`), incluido el botón flotante. Donde se muestra un número junto a una etiqueta de WhatsApp, queda rotulado como WhatsApp. En el pie y en Contacto se ven ambos, rotulados: «Llamadas: (81) 8370 7373» y «WhatsApp: (81) 1113 8300».
- Se agregó el botón **Correo** (`mailto:info@hospitalcelular.net`) en la sección Contacto, en las acciones del pie, en las acciones rápidas del menú móvil y en el área de contacto de la landing de Motorola. Color principal `#d60000`.
- Los generadores `generar-rutas-viejas.py` y `generar-landing-motorola.py` ya no vuelven a poner el teléfono viejo en los enlaces `tel:`. Las descripciones de cotización por WhatsApp de los stubs de modelo siguen con el (81) 1113 8300. No hay JSON-LD/schema con teléfono en el sitio.

## v67 (checks del cliente, 3 dic 2026)

Fuente de los checks: Notion «Checks según capturas del cliente (3 dic 2026)». Respaldo previo: `/workspace/hospitalcelular/respaldos/2026-12-03-antes-v67/` (ver LEEME.md). Solo maqueta Vercel; producción la integra el bot SEO.

- **hc01 / hc12, botón «Llamar»:** solo la palabra «Llamar» (sin número) con `tel:+528183707373` en encabezado, menú móvil y bloque «¿Listo para darle vida nueva a tu celular?». En el pie y en Contacto se siguen viendo los números rotulados (Llamadas / WhatsApp).
- **hc01, botón «Diagnóstico»** (encabezado y menú móvil) ahora lleva a `#/cotizar` (formulario). Antes abría WhatsApp. Decisión por defecto, por confirmar con John.
- **hc02, hero:** el slide «Tu celular, en buenas manos» (barra Pantallas / Baterías / Reparaciones) queda **oculto** con la bandera `oculto: true` en `js/data.js`. El código vive en `heroSlide2()` de `js/app.js`. Con un solo slide no hay rotación ni puntos (`.hero-single`), así que en móvil ya no brinca (altura constante medida). Para reactivarlo, quitar `oculto: true`.
- **«Más de 25 años nos respaldan.»** (clase `.hc-25`, rojo #d60000 sobre fondo rosa claro): en el hero (bajo los checks), en «Información de contacto» y en el pie (columna del sello). Decisión por defecto, por confirmar con John.
- **hc08:** «+2,500» ahora dice «Reparaciones realizadas» (antes el título decía «Técnicos con experiencia», que contradecía la cifra). Se quitó «sin costo» de la tarjeta de 30 días: «lo revisamos y lo resolvemos sin discusión». Sigue oculta en móvil y visible en escritorio.
- **Horario** en Contacto (lista) y pie (columna Contacto). Sin JSON-LD en esta fuente; el LocalBusiness vive en `build.mjs` del bot SEO.
- **hc03, banda de marcas:** orden del cliente (23): iPhone, iPad, Apple Watch, Samsung, Samsung Tab, Motorola, Google Pixel, Honor, Huawei, Xiaomi, Poco, Redmi, Oppo, OnePlus, Realme, ZTE, TCL, Vivo, Lenovo, Infinix, Tecno, Cubot, Otras marcas. Samsung Tab y Otras marcas van en texto (no hay logo). Salieron de la banda Alcatel, Hisense, Sony, LG, Nokia, Lanix y Wiko (quedan como «Otras marcas»).
- **hc16:** Categorías destacadas en el mismo orden relativo (iPhone, Samsung, Motorola, Google Pixel, Huawei, Xiaomi/Redmi).
- **hc18, losetas de `#/modelos`:** `BRAND_TILES` en `js/app.js`, mismo orden de 23. iPhone, iPad y Apple Watch filtran `apple` por serie; Samsung y Samsung Tab filtran `samsung` por serie (Tab Serie A/S). TCL, Vivo, Infinix, Tecno, Cubot y «Otras marcas» no tienen modelos: la loseta abre WhatsApp con «Cotizar reparación». LG y Alcatel (con modelos de ejemplo) van al final, antes de «Otras marcas». Todas las losetas usan los logos de `assets/hc/marcas/` (los 9 logos nuevos del cliente no están en disco).
- **Modelos (CSV):** `modelos-csv/motorola.csv` (212) y `modelos-csv/honor.csv` (159), copiados de `insumos/checks-3dic/`. `csv-a-modelos.py` ya normaliza BOM, Familia/Serie y Categoria/Categoría; se agregó la marca `honor` y el orden nuevo. Total 1,729 modelos en 16 marcas. Los 4 Motorola de ejemplo se descartan solos. El aviso ahora dice «Los modelos de ZTE, LG y Alcatel son de ejemplo…». Honor usa la silueta `placeholder-telefono.svg` (no hay foto de prueba).
- **Formulario «Solicita tu cotización»** (hc28, `#cForm`, también en `#/cotizar`): Hospital Celular / Solicita tu cotización; datos del cliente (nombre completo*, número de contacto, WhatsApp 10 dígitos* validado, correo), dispositivo (marca* con selector en el orden del cliente, modelo*), descripción de la falla*. Pie «Hospital Celular · Centro de servicio especializado». Sin backend: «Enviar por WhatsApp» abre `wa.me/528111138300` con el mensaje armado; «Enviar por correo» abre `mailto:info@hospitalcelular.net` con asunto y cuerpo. Ubicación y destino son decisión por defecto.
- **Pie:** nuevo enlace «Solicita tu cotización» en Navegación.
- **Generadores:** `generar-landing-marca.py` (nuevo, Motorola y Honor); `generar-landing-motorola.py` queda como envoltorio. `generar-rutas-viejas.py`: `/honor-reparaciones-moterrey/` filtra `marca=honor`, la landing de Honor queda protegida y en LANDING_PAGES, 404 a `?v=67`. `vercel.json` excluye la landing de Honor del rewrite.
- **Capturas:** `capturas/v67/` (412 y 1440 px, claro y oscuro).

## v68-maqueta (logos del cliente, 3 dic 2026)

- Llegaron 22 logos de marca (fondo negro) del cliente: Cubot, Google Pixel, Honor, Infinix, Huawei, iPad, iPhone, Apple Watch, Lenovo (los 9 pedidos) y OnePlus, Motorola, Oppo, Poco, Realme, Samsung Tab, Redmi, Samsung, TCL, Tecno, Vivo, ZTE, Xiaomi. Originales en `insumos/checks-3dic/` (ver `INDICE.md`).
- Se recortaron y se pusieron en lienzos de proporción fija: `assets/hc/marcas/v68-<id>.webp` (360×150: banda hc03 y landings) y `v68t-<id>.webp` (320×240: losetas de hc18). Van en tarjeta negra redondeada, igual en modo claro y oscuro.
- Banda hc03 y losetas de `#/modelos`: todas las marcas del orden del cliente con logo, excepto «Otras marcas» (texto). LG y Alcatel conservan su logo anterior.
- Landings de Honor y Motorola: logo sobre el título (`.land-logo`).
- CSV de Motorola y Honor idénticos a los de v67 (sha256 igual): sin reimportar.
- Capturas: `capturas/v68/`. Respaldo previo: `respaldos/2026-12-03-antes-v68/`.

## v69 (tarjetas de marca BLANCAS, 3 dic 2026)

Orden del comandante: **todas** las tarjetas de marca son blancas (como LG, Alcatel y «Otras marcas»), no negras. Respaldo previo: `respaldos/2026-12-03-antes-v69/` (fuente v68). Solo maqueta Vercel.

- **Logos con transparencia:** a partir de los originales del cliente (1254×1254 sobre negro, `insumos/checks-3dic/logo-*.jpg`) se quitó el fondo negro (alfa por luminancia, color des-premultiplicado, sin halo) y los elementos blancos/grises (manzana, texto de iPhone/iPad/iWatch/Samsung/Motorola/«by Xiaomi», etc.) pasaron a #111. Se conservan los colores de marca (Redmi, OPPO, Realme, TCL, vivo, ZTE, Lenovo, Tecno, Cubot, Pixel, Honor, Huawei, Poco, OnePlus, Xiaomi). Honor: cian claro reforzado para no perderse en blanco.
- Archivos: `assets/hc/marcas/v69-<id>.webp` (360×150, banda hc03 y landings) y `v69t-<id>.webp` (320×240, losetas hc18), WebP con alfa. Los `v68-*` y `v68t-*` (fondo negro) ya no se usan.
- `js/app.js`: banda hc03 usa `v69-<id>`; `BRAND_TILES` usa `v69t-<id>` con clase `is-fit`; sin `band-dark` ni `is-dark`. LG y Alcatel vuelven a sus logos originales (`lg.png`, `alcatel.png`); «Otras marcas» vuelve a texto rojo sobre tarjeta blanca.
- `css/hc-home.css`: se quitó el bloque v68 (negro) y el de v69 negro; nuevo bloque «v69» (`.mod-brand-tile.is-fit`, `.land-logo` blanco con sombra). Modo oscuro: las tarjetas siguen blancas (regla existente `html[data-theme=dark] .mod-brand-tile`) y la banda usa chips blancos.
- Landings Honor y Motorola: logo `v69-*` en tarjeta blanca (`generar-landing-marca.py` actualizado y regenerado).
- Versión de assets `?v=70` (el `?v=69` estuvo unos minutos en la maqueta con tarjetas negras; se subió el número para no servir caché).
- Capturas: `capturas/v69/`.

## v71 (capturas del chat del cliente, 3 dic 2026)

Fuente: `insumos/chat-cliente-3dic/` (`chat-formulario-cliente.png`, `chat-confianza-25anos-50000.png`, `chat-csv-motorola-honor.png`). Respaldo previo: `respaldos/2026-12-03-antes-v71/` (fuente v70). Solo maqueta Vercel; sin producción ni bot SEO. Versión de assets `?v=71`.

- **hc08 Confianza:** 4 celdas: 30 días, 1 a 1, **+25 años de experiencia** («Más de 25 años de experiencia reparando equipos en el mismo lugar») y **+50,000 reparaciones realizadas** (en lugar de «Mismo día»). Se quitó **+2,500** (estaba en hc08, `js/app.js` línea ~224, y en SECCIONES.md). Sigue oculto en móvil (≤860px).
- **«Mismo día» eliminado de todo el código** (`grep` limpio): titular del hero (ahora «Tu celular, en manos expertas.»), casilla del hero («Reparación a nivel componente»), paso 3 de hc07 («Entrega: te avisamos cuando tu equipo esté listo… pagas al entregar»), paquete «Reparación de pantalla» (`js/data.js`: «Te confirmamos el tiempo al revisar el equipo»), id y nombre del slide (`principal`, «Reparación de pantalla»). El ejemplo «Tiempo estimado: 45 min» de la orden de servicio del hero se dejó porque es un ejemplo de equipo, no una promesa de mismo día.
- **«Más de 25 años nos respaldan.»** se queda en hero, contacto y pie. En hc08 va aparte (celda), sin quedar pegada a la frase.
- **Formulario «Solicita tu cotización»** (hc28, `#cForm`, `#/cotizar`): igual al del cliente: HOSPITAL CELULAR / SOLICITA TU COTIZACIÓN / introducción / 1. Datos del cliente / 2. Información del dispositivo / 3. Descripción de la falla / pie «HOSPITAL CELULAR · CENTRO DE SERVICIO ESPECIALIZADO». Una columna, etiquetas en negrita, campos redondeados, marcadores de posición del cliente. Se mantiene el envío por WhatsApp (`wa.me/528111138300`) o correo, la validación de 10 dígitos y #d60000. El mensaje incluye nombre, contacto, WhatsApp, correo, marca, modelo y falla.
- **Corrección de un fallo del formulario:** al corregir un WhatsApp inválido, el primer clic en «Enviar» se perdía porque el aviso se ocultaba al salir del campo y movía el botón. Ahora el aviso del WhatsApp se actualiza al escribir (`input`), no en `blur`.
- Capturas: `capturas/v71/`.

## v72 (buscador se llena al elegir marca, 4 dic 2026)

Pedido del comandante: al dar clic en una loseta de marca en `#/modelos`, el buscador se llena con el nombre visible y un espacio (ej. «LG »), con el foco y el cursor al final, listo para seguir escribiendo. Respaldo previo: `respaldos/2026-12-04-antes-v72/` (fuente v71). Solo maqueta Vercel; sin producción ni bot SEO. Versión de assets `?v=72`.

- **Clic en marca con modelos** (incluidas LG, Alcatel, iPhone, Samsung Tab, Apple Watch, etc.): se mantiene el filtro de marca/familia como hoy; el input muestra «Nombre » (con espacio). El nombre no se escribe en el hash (`q=`) hasta que el usuario añada texto; el recorte (`trim` / `searchTokens`) evita que el espacio final rompa resultados o sugerencias. Al escribir más (ej. «LG K6») la búsqueda sigue filtrando sobre esa marca.
- **Volver a dar clic en la misma marca** quita el filtro; si el buscador solo tenía el nombre de la marca, también se limpia.
- **«Otras marcas»** (y cualquier loseta sin modelos, que abre WhatsApp): no se llena el buscador, porque no hay catálogo que filtrar. Sigue abriendo WhatsApp para cotizar.
- **Móvil (≤860px):** `focus({ preventScroll: true })` para no saltar la página; el buscador se acerca con `scrollIntoView({ block: "nearest" })` solo si hace falta. El carrusel deja a la vista la marca elegida y pausa el giro 4 s para que no se escape la loseta.
- Capturas: `capturas/v72/`.

## v73 · Maqueta autosuficiente para producción (7 dic 2026, hora de Ciudad de México)

Orden del comandante (t103u): «ajustaremos la maqueta para que contenga todo para que funcione correctamente como en el actual». La maqueta pasa a ser la **fuente única** y genera las dos salidas, con la capa SEO de producción (v70 del bot SEO) integrada.

- **Respaldo previo:** `/workspace/hospitalcelular/respaldos/2026-12-07-antes-v73/` (v72, `dpl_AqNY7U6n1TWBkuxMMogkAo9u4QkN`).
- **Build:** `node scripts/build-produccion.mjs produccion` → `site/` (Hostinger, Método B) · `node scripts/build-produccion.mjs vista` → `vista-previa/` (Vercel).
  - `site/`: sin noindex, etiquetas hc ocultas con `<style>.hc-label{display:none!important}</style>`, GTM-WXGPKQRD (head + noscript), `.htaccess`, robots con sitemap, sin `vercel.json`.
  - `vista-previa/`: noindex (meta + X-Robots-Tag), etiquetas visibles, robots `Disallow: /`, sin GTM, 301 en `vercel.json`.
- **Integrado desde el bot SEO** (fusión 3-way v66 → SEO / v72):
  - `index.html`: title, description, canonical, OG completo, tema claro por defecto, menú y pie con URLs reales, «Aviso de privacidad», `js/rutas.js`.
  - `js/app.js`: TITLES y DESCS SEO, HC_BOOT, href reales, dataLayer `virtual_page_view`, `form_cotiza`, `click_whatsapp`, `click_llamada` y `click_email`.
  - `scripts/build-produccion.mjs`, basado en su `build.mjs`:
    - 1,729 páginas de modelo, 17 landings de marca, 6 secundarias y el aviso de privacidad;
    - JSON-LD LocalBusiness, Service y BreadcrumbList;
    - sitemaps, robots y `.htaccess`.
- **Cambios contra producción v70:**
  - Honor publicada (sin el 301 a inicio; `/honor-reparaciones-moterrey` → landing Honor).
  - Motorola y Honor con todos sus modelos.
  - Horario en el JSON-LD.
  - Rutas de modelo fijadas (`scripts/rutas-produccion-v70.json`).
  - 4 Motorola de ejemplo con 301 a su modelo real.
  - 404 con botón flotante de WhatsApp.
- **Losetas de marca (#/modelos):** el href ahora es la landing real (para buscadores), pero el clic sigue igual que en la v72: filtra y llena el buscador («LG »).
- **Vercel v73:** `dpl_3ERiGCETpojTkCz6AJQ5m9FKYMA4` → https://hospitalcelular-maqueta.vercel.app (antes `dpl_CT59Byd2okjPa1Wf4tvE7wLAbSs1`, igual pero con las 301 de Vercel sin barra final). Vercel compila la fuente con `node scripts/build-produccion.mjs vista vista-previa`. La configuración de despliegue está en `despliegue-vercel/`.
- **Verificación:** `scripts/verificar-v73.py` (Chrome; resultado en `reportes/verificacion-v73-vercel.json`). Sin errores JS. Clic en LG → buscador «LG », 3 modelos LG. Honor con 159 modelos. Botón WhatsApp en todas las páginas.
- **Capturas:** `capturas/v73/` (claro y oscuro, 1440 y 412: inicio, inicio completa, modelos, modelos tras clic en LG; Honor 1440 claro).
- **Comparativo con producción:** `/workspace/hospitalcelular/respaldos/v73-comparativo-produccion.md` (`scripts/comparar-produccion.mjs`).
- **Método B (borrador, no publicado):** `/workspace/hospitalcelular/metodo-b/`.
- Las carpetas `sitio/reparacion-de-celular-{motorola,honor}-en-monterrey/` (landings v72 hechas con Python) quedan como referencia. El build las reemplaza con las landings generadas.

## v78 · Modelos por marca (9 dic 2026)

- **/modelos/**: solo cabecera + losetas de marca. Sin filtro, búsqueda ni cuadrícula. En móvil las losetas salen todas en rejilla de 3 columnas (se quitó el carrusel con giro automático). La loseta «Samsung Tab» usa el logo nuevo en negro sobre tarjeta blanca en ambos temas, igual que las demás marcas (`v78t-samsung-tab.webp`); el hero de la página Tab usa `v78-samsung-tab.webp`.
- **Cada loseta con modelos lleva a la página de su marca** (hero + servicios, como antes) y ahora también: filtro con **solo las series de esa marca** (sin grupo «Marca»), búsqueda dentro de la marca y cuadrícula de sus modelos (12 por página; en móvil 2 columnas, todas visibles). El HTML trae la primera página y una lista completa de enlaces a modelos (`<details class="land-all">`); `app.js` (`initBrandShop`) filtra y pagina.
- **Página nueva**: `/samsung-galaxy-tab-reparacion-monterrey/` (series Tab Serie A y Tab Serie S). La página de Samsung ya no incluye las Tab (210 modelos; Tab: 47).
- iPhone incluye la serie «Otros» (2 modelos que antes no salían en ninguna página de marca).
- **Páginas de modelo** (`/a20s-a207-2019/`…): hero + servicios del modelo + filtro con solo su serie + su tarjeta. Los enlaces viejos `#/modelos?marca=…` redirigen a la página de la marca.
- Avisos «modelos de ejemplo» (ZTE, LG, Alcatel) solo en sus páginas. Assets `?v=78`.

## v79 · menú (fix/menu-movil)

- «¿Cómo funciona?» y «Garantía» (menú móvil y de escritorio) ya funcionan desde cualquier página: desde /modelos/, /servicios/, páginas por marca, Galaxy Tab, preguntas, etc. llevan al inicio y bajan a la sección (en móvil, Garantía baja al 4.º paso). Antes solo cerraban el menú y te dejaban en la misma página.
- Botones del menú móvil Llamar / Diagnóstico / Correo: una sola fila de 3, mismo tamaño, sin sombra. En modo claro «Correo» va en contorno blanco (rojo sobre rojo no se veía); en oscuro sigue rojo.
- Con el menú abierto se oculta todo el chatbot (también el globo y el contador), no solo su iframe.
- **Encabezado fijo al hacer scroll (la falla principal):** el menú (fila de escritorio y hamburguesa en celular) se iba con la página al bajar, en todas las páginas. Dos causas: `.hd { top: 0; inset: auto }` dejaba `top` en `auto` (sticky sin top no pega) y `html, body { overflow-x: hidden }` (v56) rompía el sticky. Ahora `#hc01.hd { position: sticky; top: 0 }` y `overflow-x: clip` en html/body (recorta igual, sin romper el sticky). Las anclas siguen con su `scroll-margin-top`.
- Celulares de 320px (iPhone SE 1.ª gen., Galaxy S9+): el logo se encoge para que la hamburguesa no quede cortada en el borde.
- Celular en horizontal: el menú abierto usa letra más chica para que los 7 enlaces y los 3 botones quepan sin desplazar.
- Panel del menú móvil reforzado: fijo a la ventana con top/right/bottom/left explícitos, sin transform en el contenedor (aparece con opacidad), los enlaces se desplazan dentro si no caben, arranca en scrollTop 0, el foco no desplaza (preventScroll), la página de atrás queda bloqueada mientras está abierto y, si el panel llegara vacío, se rellena con los enlaces del menú principal.
- **Menú hamburguesa = menú de escritorio:** muestra los mismos 7 enlaces, en el mismo orden, con el mismo texto y destino (Servicios, Modelos, ¿Cómo funciona?, Garantía, Preguntas, Nosotros, Contacto), ya sin mayúsculas forzadas ni letra gigante: lista con separadores, más Llamar / Diagnóstico / Correo. «¿Cómo funciona?» y «Garantía» ahora tienen `href="/"` (si el JS fallara, igual llevan al inicio). En pantallas bajas (320×568) la lista se compacta para que los botones no queden bajo el botón de WhatsApp; en horizontal cabe completa.
- Assets v=79.
