/* Datos de la maqueta de Hospital Celular. Las cifras y testimonios marcados como ejemplo están pendientes de confirmación. */
window.HC = {
  /* Slider principal: 2 slides (v4.2). Se quitaron los de batería, cámara y carga;
     John puede pedir más slides si los quiere. */
  hero: [
    { id: "principal", palabra: "PANTALLA", nombre: "Reparación de pantalla", equipo: "iPhone 14 Pro", servicio: "Cambio de pantalla", tiempo: "45 min" },
    /* v67: oculto de momento (en móvil «brincaba»). Para reactivarlo, borra "oculto: true". */
    { id: "buenas-manos", palabra: "CUIDADO", nombre: "Buenas manos", oculto: true }
  ],
  servicios: [
    { nombre: "Cambio de pantalla", texto: "Reparamos o sustituimos la pantalla de tu celular. Te explicamos el servicio y el tiempo estimado al revisar el equipo.", img: "assets/hc/servicio-pantallas.webp", wa: "Hola, quiero cotizar un cambio de pantalla." },
    { nombre: "Batería", texto: "Si tu batería ya no dura o el equipo se apaga solo, la revisamos y te indicamos la reparación recomendada.", img: "assets/hc/servicio-internos.webp", wa: "Hola, quiero cotizar una reparación de batería." },
    { nombre: "Cámara", texto: "Atendemos fallas de cámara, enfoque o imagen. El diagnóstico se confirma al revisar el equipo.", img: "assets/hc/servicio-camara.webp", wa: "Hola, quiero cotizar una reparación de cámara." },
    { nombre: "Puerto de carga", texto: "Si tu celular no carga o el puerto falla, lo revisamos y te explicamos cómo proceder.", img: "assets/hc/hero-carga.webp", wa: "Hola, quiero cotizar una reparación de puerto de carga." },
    { nombre: "Microsoldadura", texto: "Reparación a nivel componente cuando el daño lo permite. Te informamos antes de comenzar.", img: "assets/hc/hero-soldadura.webp", wa: "Hola, quiero información sobre microsoldadura o reparación a nivel componente." },
    { nombre: "Diagnóstico", texto: "Revisamos tu equipo y te explicamos el servicio antes de comenzar.", img: "assets/hc/hero-microscopio.webp", wa: "Hola, quiero agendar un diagnóstico." }
  ],
  fallas: [
    { nombre: "Pantalla rota", palabra: "PANTALLA", texto: "Cristal quebrado, manchas o sin imagen.", img: "assets/hc/poster-pantalla.webp", bg: "#d60000", word: "#fff", acc: "#ffffff", wa: "Hola, se me rompió la pantalla y quiero una cotización." },
    { nombre: "Batería agotada", palabra: "BATERÍA", texto: "Dura poco, se hincha o se apaga solo.", img: "assets/hc/poster-inspeccion.webp", bg: "#b00000", word: "#fff", acc: "#ffffff", wa: "Hola, quiero cotizar una reparación de batería." },
    { nombre: "No carga", palabra: "CARGA", texto: "El puerto falla o ya no reconoce el cable.", img: "assets/hc/poster-carga.webp", bg: "#6b0000", word: "#fff", acc: "#ffffff", wa: "Hola, mi celular no carga y quiero una cotización." },
    { nombre: "Cámara", palabra: "CÁMARA", texto: "No enfoca, está negra o sale borrosa.", img: "assets/hc/servicio-camara.webp", bg: "#d60000", word: "#fff", acc: "#ffffff", wa: "Hola, quiero cotizar una reparación de cámara." },
    { nombre: "No enciende", palabra: "EQUIPO", texto: "Se quedó en negro o ya no responde.", img: "assets/hc/poster-tecnico.webp", bg: "#6b0000", word: "#fff", acc: "#ffffff", wa: "Hola, mi celular no enciende y quiero que lo revisen." },
    { nombre: "Microsoldadura", palabra: "PLACA", texto: "Daño a nivel componente o placa.", img: "assets/hc/poster-soldadura.webp", bg: "#b00000", word: "#fff", acc: "#ffffff", wa: "Hola, quiero información sobre microsoldadura." }
  ],
  paquetes: [
    { nombre: "Diagnóstico", top: false, puntos: ["Revisamos tu equipo en el taller", "Te explicamos el servicio antes de comenzar", "El tiempo se confirma al revisar el celular"] },
    { nombre: "Reparación de pantalla", top: true, flag: "La más solicitada", puntos: ["Cambio o reparación de pantalla", "Garantía por escrito de 30 días", "Te confirmamos el tiempo al revisar el equipo"] },
    { nombre: "Batería, cámara o carga", top: false, puntos: ["Atendemos las fallas más comunes", "Precio definido tras revisar el equipo", "Pago al entregar"] },
    { nombre: "Microsoldadura", top: false, puntos: ["Reparación a nivel componente", "Te avisamos si aparece una falla adicional", "Garantía por escrito en lo que se reparó"] }
  ],
  /* v67: banda de logos en el orden pedido por el cliente (3 dic 2026).
     v69: logos del cliente con transparencia en assets/hc/marcas/v69-<id>.webp (tarjeta blanca). logo:false = aún sin logo propio; se muestra el nombre en texto. */
  marcas: [
    { id: "iphone", nombre: "iPhone" },
    { id: "ipad", nombre: "iPad" },
    { id: "apple-watch", nombre: "Apple Watch" },
    { id: "samsung", nombre: "Samsung" },
    { id: "samsung-tab", nombre: "Samsung Tab" },
    { id: "motorola", nombre: "Motorola" },
    { id: "google-pixel", nombre: "Google Pixel" },
    { id: "honor", nombre: "Honor" },
    { id: "huawei", nombre: "Huawei" },
    { id: "xiaomi", nombre: "Xiaomi" },
    { id: "poco", nombre: "Poco" },
    { id: "redmi", nombre: "Redmi" },
    { id: "oppo", nombre: "Oppo" },
    { id: "oneplus", nombre: "OnePlus" },
    { id: "realme", nombre: "Realme" },
    { id: "zte", nombre: "ZTE" },
    { id: "tcl", nombre: "TCL" },
    { id: "vivo", nombre: "Vivo" },
    { id: "lenovo", nombre: "Lenovo" },
    { id: "infinix", nombre: "Infinix" },
    { id: "tecno-mobile", nombre: "Tecno" },
    { id: "cubot", nombre: "Cubot" },
    { id: "otras", nombre: "Otras marcas", logo: false }
  ],
  faq: [
    ["¿Qué tipos de celulares reparan?", "Reparamos una amplia gama de modelos de iPhone, Samsung, Huawei, Xiaomi y otras marcas populares."],
    ["¿Qué hacer con celulares mojados?", "En caso de que se haya mojado es necesario revisarlo físicamente para determinar el daño que sufrió al tener el contacto con el agua o en su defecto con el líquido.<p class=\"faq-note\"><strong>Nota importante:</strong> Aunque el celular ya se haya mojado hace horas, días o meses y ya esté seco, se quedan residuos de sarro y eso es causa que el equipo se pueda calentar, no cargar, reiniciarse, no dar imagen, quedarse en el logo, touch o simplemente no encender el equipo.</p>"],
    ["Cambios de batería o centros de carga", "En su caso habría que revisar todo el sistema de carga: cuando es un cambio de batería o centro de carga, nosotros tenemos que revisar todo el sistema de carga (pin de carga, flex, diodos, transistores, batería, etc.), puesto que hay veces por experiencia que nos comentan nuestros clientes que ya fueron a otros lugares a cambiar una u otra refacción y que comoquiera no dieron la solución y todavía así les cobran; es por eso que preferimos nosotros primero revisar y dar solución, para que no hagan un gasto innecesario… comoquiera la revisión no lleva costo."],
    ["Reparación a nivel componente", "Estas NO son las típicas fallas de cambio de pantalla, una batería o algún flexor de tu dispositivo; estas son fallas más complejas que en algunos talleres no las reparan. Nosotros contamos con la experiencia, conocimiento y herramientas para desarrollar este tipo de trabajo de la mejor manera.<br><br>Si en algún lugar te dijeron que no tenía solución, es muy probable que nosotros sí la tengamos.<br><br>Fallas como: encendido, señal, no imagen, no táctil, no wifi, problemas de carga, entre otros, son fallas consideradas a nivel componente."],
    ["¿Qué debo hacer si mi celular no enciende?", "Si su celular no enciende, le recomendamos traerlo para un diagnóstico. Podría ser un problema de batería o hardware."],
    ["¿Dónde están ubicados?", "Estamos ubicados en Jaumave #4269, sucursal poniente Monterrey (Matriz). <a href=\"https://www.google.com/maps/search/?api=1&query=Jaumave%204269%2C%20Col.%20Jard%C3%ADn%20de%20las%20Mitras%2C%20Monterrey%2C%20N.L.\" target=\"_blank\" rel=\"noopener\">Mapa de cómo llegar</a>"],
    ["¿Realizan cambios de batería?", "Sí, tenemos cambios de batería para las marcas iPhone, Samsung, Huawei, Xiaomi y Motorola."],
    ["¿Utilizan piezas originales?", "Utilizamos tanto piezas originales como alternativas de alta calidad, según su preferencia y disponibilidad."],
    ["Recuperación de información (datos) de la memoria", "Algunos clientes nos contactan para recuperación de información de algunos dispositivos que piensan que ya no son operativos o no tienen solución.<br><br>Esta recuperación de información se hace mucho en dispositivos móviles iPhone o Android que son mojados, o que cuentan con algún cortocircuito o fueron trabajados de mala manera y al usuario le interesan mucho sus fotos, contactos, mensajes, etc.<br><br>La recuperación de información consiste en hacer encender el dispositivo, ya sea Android o iPhone, y dar solución a su problema."],
    ["¿Se perderán los datos de mi celular durante la reparación?", "Siempre tratamos de preservar los datos, pero recomendamos hacer una copia de seguridad antes de cualquier reparación."],
    ["¿Realizan cambios de pantalla?", "Somos expertos en cambio y reparación de pantalla, como Samsung S23, S23 Ultra, S24 Ultra, S24+, Note y mucho más."],
    ["¿Qué hacer si mi batería está inflada?", "En su caso habría que revisar todo el sistema de carga: cuando es un cambio de batería o centro de carga, nosotros tenemos que revisar todo el sistema de carga (pin de carga, flex, diodos, transistores, batería, etc.), puesto que hay veces por experiencia que nos comentan nuestros clientes que ya fueron a otros lugares a cambiar una u otra refacción y que comoquiera no dieron la solución y todavía así les cobran; es por eso que preferimos nosotros primero revisar y dar solución, para que no hagan un gasto innecesario… comoquiera la revisión no lleva costo.<p class=\"faq-note\"><strong>Nota importante:</strong> No es normal que se inflen las baterías; por eso se tiene que revisar el sistema de carga.</p>"]
  ],
  /* En el inicio se muestran las más consultadas; las 12 completas están en #/ayuda. */
  faqHome: [0, 1, 5, 6, 9, 10]
};
