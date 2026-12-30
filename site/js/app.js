(() => {
  const D = window.HC;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const app = $("#app");
  const WA = "https://wa.me/528111138300";
  const wa = t => `${WA}?text=${encodeURIComponent(t)}`;
  const TEL = "tel:+528183707373";
  const MAIL = "info@hospitalcelular.net";
  /* v67: horario de atención (cliente, 3 dic 2026). */
  const HORARIO = ["Lunes a viernes: 10:00 a.m. – 8:00 p.m.", "Sábados: 10:00 a.m. – 3:00 p.m.", "Domingo: cerrado"];
  /* v67: frase destacada pedida por el cliente. */
  const ANIOS = `<p class="hc-25"><b>Más de 25 años nos respaldan.</b></p>`;
  /* v67: slides activos del hero. Para reactivar uno, quita "oculto: true" en js/data.js. */
  const HEROS = (D.hero || []).filter(s => !s.oculto);
  const heroOn = id => HEROS.some(s => s.id === id);
  /* v67: marcas del selector del formulario, en el orden pedido por el cliente. */
  const COT_MARCAS = ["iPhone", "iPad", "Apple Watch", "Samsung", "Samsung Tab", "Motorola", "Google Pixel", "Honor", "Huawei", "Xiaomi", "Poco", "Redmi", "Oppo", "OnePlus", "Realme", "ZTE", "TCL", "Vivo", "Lenovo", "Infinix", "Tecno", "Cubot", "Otra marca"];
  const WA_ICO_S = `<svg class="cot-wa-ico" viewBox="0 0 32 32" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3 29l7.3-1.9c1.8 1 3.8 1.5 5.8 1.5 7 0 12.7-5.6 12.7-12.6S23 3 16 3z"/></svg>`;
  const ARROW = `<svg class="arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
  const hcl = (id, name) => `<!-- ${id}: ${name} --><span class="hc-label" aria-hidden="true">${id}</span>`;
  const letters = w => [...w.toUpperCase()].map((c, i) => `<span style="--d:${i * 45}ms">${c}</span>`).join("");

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 3200);
  }

  const faqList = (items, openFirst = true) => items.map(([q, a], i) =>
    `<details class="q" ${openFirst && i === 0 ? "open" : ""}><summary>${q}<i aria-hidden="true"></i></summary><div class="a">${a}</div></details>`
  ).join("");

  const phd = (ghost, kick, title, lead, id, name) =>
    `<section class="phd hc-sec" id="${id}">${hcl(id, name)}<div class="wrap"><span class="big ghost" aria-hidden="true">${ghost}</span><span class="kick" style="color:#fff">${kick}</span><h1 class="big">${title}</h1>${lead ? `<p>${lead}</p>` : ""}</div></section>`;

  const V = {};

  /* v67: slide «Tu celular, en buenas manos» (Pantallas / Baterías / Reparaciones).
     Oculto de momento a pedido del cliente (en móvil «brincaba»). No se borra:
     para reactivarlo, quita "oculto: true" del slide "buenas-manos" en js/data.js. */
  const heroSlide2 = () => `
      <div class="hero-slide hero-s2" data-id="buenas-manos">
        <div class="hero-s2-bg" aria-hidden="true"></div>
        <div class="hero-s2-shade" aria-hidden="true"></div>
        <div class="hero-s2-in wrap">
          <div class="hero-s2-copy">
            <h1>Tu celular,<br><span class="s2-red">en buenas manos.</span></h1>
            <p class="lead">Reparación y cuidado para seguir conectado.</p>
            <a class="btn btn-s2" href="${wa("Hola, quiero solicitar una cotización.")}" target="_blank" rel="noopener">Solicitar cotización</a>
          </div>
        </div>
        <div class="hero-s2-bar-wrap">
          <div class="hero-s2-bar" aria-label="Servicios destacados">
            <div class="s2-item">
              <svg viewBox="0 0 40 40" width="44" height="44" aria-hidden="true"><rect x="10" y="3.5" width="20" height="33" rx="4.2" fill="none" stroke="#111" stroke-width="2.3"/><path d="M16.2 13.8l7.6 13.2" fill="none" stroke="#d60000" stroke-width="2.4" stroke-linecap="round"/><path d="M21 12.2l7.6 13.2" fill="none" stroke="#d60000" stroke-width="2.4" stroke-linecap="round"/></svg>
              <span>Pantallas</span>
            </div>
            <div class="s2-item">
              <svg viewBox="0 0 40 40" width="44" height="44" aria-hidden="true"><rect x="15.5" y="2.8" width="9" height="4.2" rx="1.2" fill="#111"/><rect x="9.5" y="6.2" width="21" height="30.5" rx="4.4" fill="none" stroke="#111" stroke-width="2.3"/><path d="M21.8 12.6l-6.4 9.4h5.6L18 28.8l8-10.4h-5.4L23.4 12.6z" fill="#d60000"/></svg>
              <span>Baterías</span>
            </div>
            <div class="s2-item">
              <svg viewBox="0 0 40 40" width="44" height="44" aria-hidden="true">
                <g fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M8.4 10.2l2.4-2.4 2.8 1.1-1.3 3.1-2.4 2.4-2.6-2.6 1.1-1.6z"/>
                  <path d="M12.2 11.8l9.2 9.2"/>
                </g>
                <path d="M20.6 20.2l11.2 11.2c.9.9 2.5.9 3.4 0s.9-2.5 0-3.4L24 16.8" fill="#d60000" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>
                <g fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22.6 8.2c2.8-2.6 7.2-2.4 9.6.4 2.2 2.6 2 6.6-.4 9.1l-3.2-3.2 1.8-1.8-2.6-2.6-1.8 1.8-3.4 3.4"/>
                  <path d="M22.4 16.6L10.6 28.4c-1.2 1.2-1.2 3.2 0 4.4s3.2 1.2 4.4 0l8.2-8.2"/>
                </g>
              </svg>
              <span>Reparaciones</span>
            </div>
          </div>
        </div>
      </div>`;

  V.home = () => {
    const S0 = HEROS[0];
    const dots = HEROS.map((s, i) => `<button type="button" class="hero-dot${i===0?" is-on":""}" data-i="${i}" aria-label="Ir a ${s.nombre}" aria-current="${i===0?"true":"false"}"></button>`).join("");
    return `
    <section class="hero hero-v4 hc-sec${HEROS.length < 2 ? " hero-single" : ""}" id="hc02" data-slide="${S0.id}">
      ${hcl("hc02", "Portada principal")}

      <div class="hero-slide hero-s1 is-on" data-id="principal">
        <div class="hero-v4-bg" aria-hidden="true"></div>
        <div class="hero-v4-in wrap">
          <div class="hero-copy">
            <span class="hero-chip">Abierto hoy · Reparación de celulares</span>
            <h1>Tu celular,<br>en manos<br><span class="hl">expertas.<img class="brush" src="assets/hc/hero-v4-brush.png" alt="" aria-hidden="true"></span></h1>
            <p class="lead">Expertos en microsoldadura y reparación a nivel componente, con garantía por escrito en cada reparación.</p>
            <div class="hero-cta">
              <a class="btn btn-main btn-cotiza" href="/modelos/"><svg class="ico-tools" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.6 5.6L4 17l3 3 5.1-5.1a4 4 0 0 0 5.6-5.6L16 11l-3-3 1.7-1.7z"/><path d="M16 8l3-3"/></svg> Cotiza tu reparación</a>
              <a class="link hero-link" href="#/" data-scroll="hc09">Ver servicios ${ARROW}</a>
            </div>
            <ul class="hero-checks">
              <li>Diagnóstico</li>
              <li>Garantía 30 días</li>
              <li>Reparación a nivel componente</li>
              <li>Pago al entregar</li>
            </ul>
            ${ANIOS}
          </div>
          <div class="hero-visual" aria-hidden="true"></div>
          <aside class="hero-order" aria-label="Orden de servicio de ejemplo">
            <span class="hero-order-k">Orden de servicio</span>
            <ul class="hero-order-rows">
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg><span>Equipo: <b id="hEquipo">${S0.equipo}</b></span></li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14.7 6.3a4.5 4.5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a4.5 4.5 0 0 0 6.4-6.4L16 11l-3-3 1.7-1.7z"/></svg><span>Servicio: <b id="hServ">${S0.servicio}</b></span></li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span>Tiempo estimado: <b id="hTime">${S0.tiempo}</b></span></li>
            </ul>
            <p class="hero-order-steps">
              <span class="st is-done"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#d60000"/><path d="M6 10.2l2.4 2.4L14.2 7" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> Recibido</span>
              <i></i>
              <span class="st is-done"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#d60000"/><path d="M6 10.2l2.4 2.4L14.2 7" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> Reparando</span>
              <i></i>
              <span class="st "><span class="step-open" aria-hidden="true"></span> Listo</span>
            </p>
          </aside>
        </div>
      </div>

      ${heroOn("buenas-manos") ? heroSlide2() : ""}

      <div class="hero-side" aria-hidden="true"><span id="hNum">01</span><span id="hName">${S0.palabra}</span>
        <div class="hero-side-dots" id="hSideDots">${dots}</div>
      </div>
      <div class="hero-dots" id="hDots">${dots}</div>
    </section>

    <div class="band band-marcas hc-sec" id="hc03">${hcl("hc03", "Marcas que reparamos")}
      <p class="band-title">Reparamos todas las marcas</p>
      <div class="band-track">
        <div class="band-move">
          <div class="band-row">${(window.HC.marcas||[]).map(m=>m.logo===false?`<span class="band-logo band-txt">${m.nombre}</span>`:`<img class="band-logo" src="assets/hc/marcas/v69-${m.id}.webp" alt="${m.nombre}" height="44">`).join("")}</div>
          <div class="band-row" aria-hidden="true">${(window.HC.marcas||[]).map(m=>m.logo===false?`<span class="band-logo band-txt">${m.nombre}</span>`:`<img class="band-logo" src="assets/hc/marcas/v69-${m.id}.webp" alt="" height="44">`).join("")}</div>
        </div>
      </div>
    </div>

    <section class="cats-dest hc-sec" id="hc16">
      ${hcl("hc16", "Categorías destacadas")}
      <div class="wrap">
        <h2 class="cats-dest-title">Categorías destacadas</h2>
        <div class="cats-dest-row">
          ${[
            ["iphone", "iPhone", "/iphone-reparacion-en-monterrey/"],
            ["samsung", "Samsung Galaxy", "/reparacion-de-celular-samsung-monterrey/"],
            ["motorola", "Motorola", "/reparacion-de-celular-motorola-en-monterrey/"],
            ["pixel", "Google Pixel", "/reparacion-de-celular-google-pixel-en-monterrey/"],
            ["huawei", "Huawei", "/reparacion-de-celular-huawei-monterrey/"],
            ["xiaomi", "Xiaomi / Redmi", "/reparacion-de-celular-xiaomi-en-monterrey/"],
          ].map(([id, label, href]) => `
          <a class="cats-dest-card" href="${href}">
            <span class="cats-dest-name">${label}</span>
            <img src="assets/hc/categorias/${id === "pixel" ? "pixel" : id + "-2x"}.webp" srcset="assets/hc/categorias/${id}-1x.webp 1x, assets/hc/categorias/${id === "pixel" ? "pixel" : id + "-2x"}.webp 2x" alt="${label}" loading="lazy" decoding="async">
          </a>`).join("")}
        </div>
      </div>
    </section>

    <section class="sec hc-sec" id="hc04">
      ${hcl("hc04", "Testimonios")}
      <div class="wrap">
        <div class="sec-hd rv"><div><span class="kick" style="color:var(--blue)">Clientes felices</span><h2 class="h2">Lo que dicen de nosotros.</h2></div></div>
        <div class="quotes rv">
          <blockquote class="box">
            <p class="quote-who"><b>María R.</b> <span aria-label="5 de 5 estrellas">★★★★★</span></p>
            <p>“Mi iPhone tenía la pantalla destrozada. En dos horas me lo entregaron como nuevo. El precio fue exactamente el que me dijeron, sin un peso más.”</p>
          </blockquote>
          <blockquote class="box">
            <p class="quote-who"><b>Jorge L.</b> <span aria-label="5 de 5 estrellas">★★★★★</span></p>
            <p>“Se me cayó al agua y ya lo daba por muerto. Lo llevé a Hospital Celular y al día siguiente estaba funcionando perfecto. Hasta recuperaron mis fotos.”</p>
          </blockquote>
          <blockquote class="box">
            <p class="quote-who"><b>Ana C.</b> <span aria-label="5 de 5 estrellas">★★★★★</span></p>
            <p>“La batería de mi Samsung duraba menos de 3 horas. La cambiaron en 40 minutos y ahora me aguanta todo el día. Precios honestos.”</p>
          </blockquote>
        </div>
      </div>
    </section>

    <section class="sec posters-sec hc-sec" id="hc06" style="padding-top:0">
      ${hcl("hc06", "Fallas comunes")}
      <div class="wrap">
        <div class="sec-hd rv"><div><span class="kick" style="color:var(--blue)">Fallas comunes</span><h2 class="h2 split">¿Qué le pasó a tu celular?</h2></div>
          <p class="lead" style="max-width:36ch">Cuéntanos la falla y te orientamos. El diagnóstico se confirma al revisar el equipo.</p></div>
      </div>
      <div class="posters" id="posters">${D.fallas.map((s, i) => `
        <a class="poster" href="${wa(s.wa)}" target="_blank" rel="noopener" style="--bg:${s.bg};--wordc:${s.word};--acc:${s.acc}">
          <img class="p-photo" src="${s.img}" alt="" loading="lazy">
          <span class="p-word big" style="--len:${s.palabra.length}">${s.palabra}</span>
          <span class="p-num">0${i + 1}</span>
          <span class="p-ft"><b>${s.nombre}</b><span>${s.texto} ${ARROW}</span></span>
        </a>`).join("")}</div>
    </section>

    <section class="sec dark hc-sec" id="hc07">
      ${hcl("hc07", "Cómo funciona")}
      <div class="wrap">
        <div class="sec-hd steps-hd rv"><div><span class="kick" style="color:#fff">Cómo funciona</span><h2 class="h2 steps-title-desk">Tu reparación<br>en 3 pasos</h2><h2 class="h2 steps-title-mob">Tu reparación<br>en 4 pasos</h2>
          <p class="lead">Expertos en microsoldadura y reparación a nivel componente, con garantía por escrito en cada reparación.</p></div>
          <img class="steps-photo" src="assets/hc/hero-microscopio.webp" alt="" loading="lazy"></div>
        <div class="plays">
          ${[["Diagnóstico", "Revisamos tu equipo y te explicamos el servicio antes de comenzar."], ["Reparación", "Pantalla, batería, cámara o puerto de carga, a cargo de técnicos con experiencia."], ["Entrega", "Te avisamos cuando tu equipo esté listo. Lo revisas con nosotros y pagas al entregar."]].map(([t, p], i) => `
          <div class="play rv rv-d${i}"><span class="num">0${i + 1}</span><h3 class="h3">${t}</h3><p>${p}</p></div>`).join("")}
          <div class="play play-garantia rv" id="paso-garantia"><span class="num">04</span><h3 class="h3">Garantía de 30 días por escrito</h3><p>Cada reparación sale con garantía por escrito. Si algo falla dentro del periodo, lo revisamos.</p></div>
        </div>
        <div style="margin-top:32px" class="rv"><a class="btn btn-main" href="/modelos/">Cotiza tu reparación</a></div>
      </div>
    </section>

    <section class="sec hc-sec" id="hc08">
      ${hcl("hc08", "Confianza en cada reparación")}
      <div class="wrap">
        <div class="sec-hd rv"><div><span class="kick" style="color:var(--blue)">Por qué Hospital Celular</span><h2 class="h2">Confianza que se gana en cada reparación.</h2>
          <p class="lead">Cada equipo que sale de nuestro taller lleva nuestra firma. Por eso damos garantía real y precios honestos.</p></div></div>
        <div class="score rv">
          <div><b>30 días</b><h4>Garantía por escrito</h4><p>Si algo falla dentro del periodo, lo revisamos y lo resolvemos sin discusión.</p></div>
          <div><b>1 a 1</b><h4>Reparación a nivel componente</h4><p>Precio definido tras revisar el equipo. Si durante la reparación aparece una falla adicional, te avisamos antes de continuar.</p></div>
          <div><b>+25 años</b><h4>De experiencia</h4><p>Más de 25 años de experiencia reparando equipos en el mismo lugar.</p></div>
          <div><b>+50,000</b><h4>Reparaciones realizadas</h4><p>Más de 50,000 equipos reparados y entregados con garantía por escrito.</p></div>
        </div>
      </div>
    </section>

    <section class="sec hc-sec svc-tipos" id="hc09">
      ${hcl("hc09", "Tipos de servicio")}
      <span class="svc-tipos-brand" aria-hidden="true">Hospital Celular</span>
      <span class="svc-tipos-url" aria-hidden="true">hospitalcelular.net</span>
      <div class="wrap">
        <div class="svc-tipos-hd rv">
          <span class="kick">Tipos de servicio</span>
          <h2 class="h2">Elige cómo te ayudamos</h2>
          <p class="lead">Te explicamos el servicio y el tiempo al revisar tu equipo. El precio se confirma en el taller.</p>
        </div>
        <div class="svc-tipos-grid">
          <div class="svc-tipos-cards">
            ${D.paquetes.map((p, i) => `
            <article class="svc-glass ${p.top ? "is-hot" : ""} rv rv-d${i}">
              ${p.flag ? `<span class="svc-glass-flag">${p.flag}</span>` : ""}
              <h3 class="svc-glass-name">${p.nombre}</h3>
              <ul>${p.puntos.map(x => `<li>${x}</li>`).join("")}</ul>
              <a class="btn btn-main svc-glass-btn" href="/modelos/">Cotiza este servicio</a>
            </article>`).join("")}
          </div>
          <div class="svc-tipos-art" aria-hidden="true">
            <img src="assets/hc/svc-phone.webp" width="982" height="1260" alt="" loading="lazy" decoding="async">
          </div>
        </div>
      </div>
    </section>

    <section class="sec hc-sec" id="hc10" style="padding-top:0">
      ${hcl("hc10", "Cotiza por WhatsApp")}
      <div class="wrap">
        <div class="alert-band rv">
          <div>
            <span class="kick" style="color:var(--blue)">Cotización</span>
            <h2 class="h2">Cuéntanos qué le pasó<br>a tu celular</h2>
            <p class="lead">Escríbenos por WhatsApp. Te orientamos y te decimos cómo agendar tu diagnóstico.</p>
          </div>
          <form id="cotizaForm" class="form-inline">
            <label class="full"><small>¿Qué le pasa al equipo?</small><textarea class="inp" name="detalle" rows="3" placeholder="Ejemplo: se me rompió la pantalla de un Samsung"></textarea></label>
            <a class="btn btn-ink" href="/modelos/">Cotiza por WhatsApp ${ARROW}</a>
          </form>
        </div>
      </div>
    </section>

    <section class="sec hc-sec faq-scene" id="hc11">
      ${hcl("hc11", "Preguntas frecuentes")}
      <div class="wrap">
        <div class="faq">
          <div class="faq-copy rv"><span class="kick">Preguntas frecuentes</span><h2 class="h2">Resolvemos tus dudas antes de que las preguntes.</h2></div>
          <img class="faq-robot" src="assets/hc/faq-robot-v56.webp" width="382" height="441" alt="" loading="lazy" decoding="async">
          <div class="faq-qs">
            <div class="qs rv">${faqList(D.faqHome.map(i => D.faq[i]))}</div>
            <p class="faq-more rv"><a href="/preguntas-frecuentes/">Ver todas las preguntas frecuentes</a></p>
          </div>
        </div>
      </div>
    </section>`;
  };

  V.servicios = () => phd("Servicios", "Servicios", "Reparación de<br>celulares y pantallas", "Pantalla, batería, cámara, puerto de carga y microsoldadura. Te explicamos el servicio antes de comenzar.", "hc14", "Portada servicios") + `
    <section class="sec hc-sec" id="hc15" style="padding-top:0">
      ${hcl("hc15", "Listado de servicios")}
      <div class="wrap">
        <div class="svc-grid">
          ${D.servicios.map((s, i) => `
          <article class="box svc-card rv rv-d${i % 3}">
            <img src="${s.img}" alt="" loading="lazy">
            <h2 class="h3">${s.nombre}</h2>
            <p>${s.texto}</p>
            <a class="btn btn-ink" href="${wa(s.wa)}" target="_blank" rel="noopener">Cotiza este servicio</a>
          </article>`).join("")}
        </div>
        <p class="faq-more rv">¿Necesitas recuperar fotos, contactos o mensajes de tu celular? Conoce la <a href="/recuperacion-de-datos/">recuperación de datos de celular en Monterrey.</a></p>
      </div>
    </section>`;

  V.nosotros = () => phd("Taller", "Nosotros", "Hospital<br>Celular", "Reparación profesional de celulares y pantallas en Monterrey.", "hc23", "Portada nosotros") + `
    <section class="sec hc-sec" id="hc24" style="padding-top:0">
      ${hcl("hc24", "Quiénes somos")}
      <div class="wrap about">
        <div class="rv">
          <span class="kick" style="color:var(--blue)">El taller</span>
          <h2 class="h2">Expertos en pantallas, baterías y microsoldadura.</h2>
          <p class="lead">En Hospital Celular atendemos reparación de celulares y pantallas: diagnóstico, reparación a nivel componente y garantía por escrito en cada servicio.</p>
          <p>Estamos en Jaumave #4269 entre Jardín de Babilonia y Jardín de Versalles, Col. Jardín de las Mitras, Monterrey, N.L. Puedes llamarnos, escribirnos por WhatsApp o visitarnos en el taller.</p>
          <div class="hero-cta" style="margin-top:24px">
            <a class="btn btn-main" href="${wa("Hola, quiero cotizar una reparación.")}" target="_blank" rel="noopener">Cotiza tu reparación</a>
            <a class="link" href="/contacto/">Ver contacto ${ARROW}</a>
          </div>
        </div>
        <img class="rv about-taller" src="assets/hc/nosotros-taller-v62.webp" width="1437" height="1095" alt="Técnico de Hospital Celular reparando la placa de un celular con lupa y desarmador de precisión" loading="lazy">
      </div>
    </section>`;

  V.ayuda = () => phd("Ayuda", "Ayuda", "Preguntas<br>frecuentes", "Resolvemos tus dudas antes de que las preguntes.", "hc25", "Portada ayuda") + `
    <section class="sec hc-sec faq-scene" id="hc26">
      ${hcl("hc26", "Preguntas frecuentes")}
      <div class="wrap">
        <div class="faq">
          <div class="faq-copy rv"><span class="kick">Preguntas frecuentes</span><h2 class="h2">Lo que más nos preguntan.</h2></div>
          <img class="faq-robot" src="assets/hc/faq-robot-v56.webp" width="382" height="441" alt="" loading="lazy" decoding="async">
          <div class="faq-qs">
            <div class="qs rv">${faqList(D.faq)}</div>
            <p class="faq-more rv">¿Buscas recuperar la información de tu celular? Conoce la <a href="/recuperacion-de-datos/">recuperación de datos de celular en Monterrey.</a></p>
            <p class="faq-more rv">¿No encuentras tu respuesta? Escríbenos a <a href="mailto:info@hospitalcelular.net">info@hospitalcelular.net</a> o por <a href="${wa("Hola, tengo una pregunta sobre una reparación.")}" target="_blank" rel="noopener">WhatsApp</a>.</p>
          </div>
        </div>
      </div>
    </section>`;

  /* 22-dic-2026 (auditoría SEO, punto 2): /recuperacion-de-datos/ tenía su propia URL pero route() pintaba la vista
     de Preguntas frecuentes (HC_BOOT route "ayuda"). Ahora tiene vista propia con el texto de recuperación de
     información que ya está publicado en las preguntas frecuentes (data.js). El H1 conserva el texto estático. */
  const RECUP_FAQ = (D.faq.find(([q]) => /^Recuperación de información/.test(q)) || [])[1] || "";
  const RECUP_PARRAFOS = RECUP_FAQ.split(/<br\s*\/?>\s*<br\s*\/?>/).map(t => t.trim()).filter(Boolean);
  V.recuperacion = () => phd("Datos", "Recuperación de datos", "Recuperación de<br>datos", "Recuperación de información de celulares en Monterrey en Hospital Celular. Cotiza tu caso por WhatsApp al (81) 1113 8300.", "hc37", "Portada recuperación de datos") + `
    <section class="sec hc-sec" id="hc38" style="padding-top:0">
      ${hcl("hc38", "Recuperación de información")}
      <div class="wrap about">
        <div class="rv">
          <span class="kick" style="color:var(--blue)">Recuperación de información</span>
          <h2 class="h2">Recuperación de información (datos) de la memoria.</h2>
          ${RECUP_PARRAFOS.map((t, i) => `<p${i === 0 ? ' class="lead"' : ""}>${t}</p>`).join("\n          ")}
          <div class="hero-cta" style="margin-top:24px">
            <a class="btn btn-main" href="${wa("Hola, quiero cotizar una recuperación de información de mi celular.")}" target="_blank" rel="noopener">Cotiza tu caso por WhatsApp</a>
            <a class="link" href="/contacto/">Ver contacto ${ARROW}</a>
          </div>
        </div>
        <img class="rv about-taller" src="assets/hc/nosotros-taller-v62.webp" width="1437" height="1095" alt="Técnico de Hospital Celular reparando la placa de un celular con lupa y desarmador de precisión" loading="lazy">
      </div>
    </section>
    <section class="sec hc-sec" id="hc39" style="padding-top:0">
      ${hcl("hc39", "Más servicios y preguntas")}
      <div class="wrap rv">
        <p class="faq-more" style="margin-top:0">Conoce <a href="/servicios/" style="display:inline">todos nuestros servicios de reparación</a> o revisa las <a href="/preguntas-frecuentes/" style="display:inline">preguntas frecuentes</a>.</p>
      </div>
    </section>`;

  V.contacto = () => phd("Hola", "Contacto", "Contáctanos", "Llámanos, escríbenos o visítanos en Monterrey.", "hc27", "Portada contacto") + `
    <section class="sec hc-sec" id="hc28" style="padding-top:0">
      ${hcl("hc28", "Datos y formulario")}
      <div class="wrap contact-grid">
        <div class="box rv">
          <h2 class="h3">Información de contacto</h2>
          ${ANIOS}
          <ul class="clist">
            <li><small>Llamadas</small><a href="${TEL}"><b>(81) 8370 7373</b></a></li>
            <li><small>WhatsApp</small><a href="${WA}" target="_blank" rel="noopener"><b>(81) 1113 8300</b></a></li>
            <li><small>Correo</small><a href="mailto:info@hospitalcelular.net"><b>info@hospitalcelular.net</b></a></li>
            <li class="clist-horario"><small>Horario de atención</small><b>${HORARIO.join("<br>")}</b></li>
            <li><small>Dirección</small><a href="https://www.google.com/maps/search/?api=1&query=Jaumave%204269%2C%20Col.%20Jard%C3%ADn%20de%20las%20Mitras%2C%20Monterrey%2C%20N.L." target="_blank" rel="noopener"><b>Jaumave #4269 entre Jardín de Babilonia y Jardín de Versalles, Col. Jardín de las Mitras, Monterrey, N.L.</b></a></li>
          </ul>
          <div class="contact-actions">
            <a class="btn btn-line" href="${TEL}">Llamar</a>
            <a class="btn btn-main" href="${wa("Hola, quiero cotizar una reparación.")}" target="_blank" rel="noopener">WhatsApp</a>
            <a class="btn btn-main" href="mailto:info@hospitalcelular.net">Correo</a>
          </div>
          <div class="pills" style="margin-top:16px">
            <a href="https://www.facebook.com/hospitalcelular.net" target="_blank" rel="noopener">Facebook</a>
            <a href="https://www.instagram.com/hospitalcelular/" target="_blank" rel="noopener">Instagram</a>
          </div>
        </div>
        <form class="box rv cot-form" id="cForm" novalidate>
          <span class="cot-k" id="cotizacion">Hospital Celular</span>
          <h2 class="h3 cot-title">Solicita tu cotización</h2>
          <p class="cot-intro">Complete el siguiente formulario con los datos de su equipo y la falla que presenta. Uno de nuestros asesores se pondrá en contacto con usted para brindarle información sobre el costo de reparación.</p>
          <fieldset class="cot-group">
            <legend>1. Datos del cliente</legend>
            <label><b>Nombre completo</b><input class="inp" name="nombre" required autocomplete="name" placeholder="Nombre del cliente"></label>
            <label><b>Número de contacto</b><input class="inp" name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="Teléfono de contacto"></label>
            <label><b>Número de WhatsApp</b><input class="inp" name="whatsapp" type="tel" inputmode="numeric" required maxlength="14" placeholder="Número de WhatsApp a 10 dígitos" aria-describedby="cot-wa-err"></label>
            <p class="cot-err" id="cot-wa-err" hidden>Escriba un número de WhatsApp de 10 dígitos.</p>
            <label><b>Correo electrónico</b><input class="inp" name="correo" type="email" autocomplete="email" placeholder="correo@ejemplo.com"></label>
          </fieldset>
          <fieldset class="cot-group">
            <legend>2. Información del dispositivo</legend>
            <label><b>Marca del dispositivo</b><select class="inp" name="marca" required>
              <option value="">Seleccione la marca</option>
              ${COT_MARCAS.map(m => `<option>${m}</option>`).join("")}
            </select></label>
            <label><b>Modelo del dispositivo</b><input class="inp" name="modelo" required placeholder="Ej. iPhone 17 Pro Max"></label>
          </fieldset>
          <fieldset class="cot-group">
            <legend>3. Descripción de la falla que presenta</legend>
            <label><b>Describa detalladamente la falla del dispositivo</b><textarea class="inp" name="mensaje" rows="4" required placeholder="Ej. El dispositivo presenta pantalla estrellada, no responde al touch, se apaga repentinamente, no carga, etc."></textarea></label>
          </fieldset>
          <p class="cot-err" id="cot-err" hidden>Revise los campos obligatorios: nombre, WhatsApp a 10 dígitos, marca, modelo y falla.</p>
          <div class="cot-actions">
            <button class="btn btn-main" type="submit">${WA_ICO_S} Enviar por WhatsApp</button>
            <button class="btn btn-line cot-mail" type="button" id="cotMail">Enviar por correo</button>
          </div>
          <label class="cot-hp" aria-hidden="true">No llenar este campo<input name="website" tabindex="-1" autocomplete="off"></label>
          <input type="hidden" name="t" value="">
          <p class="cot-status" id="cot-status" role="status" aria-live="polite" hidden></p>
          <p class="cot-note">«Enviar por WhatsApp» abre tu chat con los datos listos. «Enviar por correo» nos manda tu solicitud directamente.</p>
          <p class="cot-foot">Hospital Celular · Centro de servicio especializado</p>
        </form>
      </div>
    </section>
    <section class="sec hc-sec" id="hc29" style="padding-top:0">
      ${hcl("hc29", "Cómo llegar")}
      <div class="wrap rv">
        <span class="kick" style="color:var(--blue)">Cómo llegar</span>
        <h2 class="h2">Visítanos en Jardín de las Mitras.</h2>
        <p class="lead">Jaumave #4269 entre Jardín de Babilonia y Jardín de Versalles, Col. Jardín de las Mitras, Monterrey, N.L.</p>
        <a class="btn btn-ink" href="https://www.google.com/maps/search/?api=1&query=Jaumave%204269%2C%20Col.%20Jard%C3%ADn%20de%20las%20Mitras%2C%20Monterrey%2C%20N.L." target="_blank" rel="noopener">Abrir en Google Maps</a>
      </div>
    </section>`;

  V.contacto.after = () => {
    const f = $("#cForm");
    if (!f) return;
    const waNum = () => f.whatsapp.value.replace(/\D/g, "").replace(/^(52|521)(?=\d{10}$)/, "");
    const check = () => {
      const okWa = waNum().length === 10;
      $("#cot-wa-err").hidden = okWa || !f.whatsapp.value.trim();
      f.whatsapp.classList.toggle("is-bad", !okWa && !!f.whatsapp.value.trim());
      const req = ["nombre", "marca", "modelo", "mensaje"].every(n => f[n].value.trim());
      const okMail = !f.correo.value.trim() || f.correo.checkValidity();
      f.correo.classList.toggle("is-bad", !okMail);
      const ok = okWa && req && okMail;
      $("#cot-err").hidden = ok;
      if (!okWa) $("#cot-wa-err").hidden = false;
      return ok;
    };
    const msg = () => {
      const L = [
        "Hola, quiero solicitar una cotización.",
        `Nombre: ${f.nombre.value.trim()}`,
        f.tel.value.trim() ? `Teléfono de contacto: ${f.tel.value.trim()}` : "",
        `WhatsApp: ${waNum()}`,
        f.correo.value.trim() ? `Correo: ${f.correo.value.trim()}` : "",
        `Marca: ${f.marca.value}`,
        `Modelo: ${f.modelo.value.trim()}`,
        `Falla: ${f.mensaje.value.trim()}`
      ];
      return L.filter(Boolean).join("\n");
    };
    /* v71: el aviso de WhatsApp se actualiza al escribir (no al salir del campo) para que el botón no se mueva entre mousedown y click. */
    f.whatsapp.addEventListener("input", () => {
      const okWa = waNum().length === 10;
      $("#cot-wa-err").hidden = okWa || !f.whatsapp.value.trim();
      f.whatsapp.classList.toggle("is-bad", !okWa && !!f.whatsapp.value.trim());
    });
    /* v74: tiempo de llenado (anti-spam) y envío por correo directo con send.php (SMTP Zoho). */
    f.t.value = String(Date.now());
    const st = $("#cot-status");
    const showStatus = (ok, text) => {
      st.hidden = false;
      st.className = "cot-status " + (ok ? "is-ok" : "is-err");
      st.innerHTML = ok ? esc(text)
        : `${esc(text)} <a href="${wa(msg())}" target="_blank" rel="noopener">Enviar por WhatsApp</a>`;
    };
    const pushSubmit = (metodo, ok) => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "form_submit", form_id: "cForm", form_method: metodo, form_ok: ok, marca: f.marca.value });
    };
    f.addEventListener("submit", e => {
      e.preventDefault();
      if (!check()) { (f.querySelector(".is-bad") || f.querySelector(":invalid"))?.focus(); return; }
      pushSubmit("whatsapp", true);
      window.open(wa(msg()), "_blank", "noopener");
    });
    const mailBtn = $("#cotMail");
    mailBtn?.addEventListener("click", async () => {
      if (!check()) { (f.querySelector(".is-bad") || f.querySelector(":invalid"))?.focus(); return; }
      const fd = new FormData(f);
      fd.set("whatsapp", waNum());
      fd.set("pagina", location.pathname + location.hash);
      mailBtn.disabled = true;
      const label = mailBtn.textContent;
      mailBtn.textContent = "Enviando…";
      st.hidden = true;
      let ok = false, text = "No pudimos enviar tu solicitud por correo. Por favor envíala por WhatsApp.";
      try {
        const r = await fetch("/send.php", { method: "POST", body: fd, headers: { Accept: "application/json" } });
        const j = await r.json().catch(() => ({}));
        ok = r.ok && j.ok === true;
        if (ok) text = j.mensaje || "Pronto nos pondremos en contacto";
        else if (j.error) text = j.error;
      } catch (_) { /* red caída: se ofrece WhatsApp */ }
      pushSubmit("correo", ok);
      showStatus(ok, ok ? "¡Gracias! Pronto nos pondremos en contacto." : text);
      mailBtn.disabled = false;
      mailBtn.textContent = label;
      if (ok) { f.reset(); f.t.value = String(Date.now()); }
    });
  };
  /* v67: #/cotizar abre contacto y baja al formulario «Solicita tu cotización». */
  V.cotizar = () => V.contacto();
  V.cotizar.after = () => {
    V.contacto.after();
    setTimeout(() => $("#cForm")?.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" }), 60);
  };


  const MDATA = () => window.HC_MODELOS || { marcas: [], modelos: [], familias: {}, omitidos: [], pagina: 12 };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const FORM_ICO = `<svg class="hc-form-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>`;
  const WA_ICO = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3 29l7.3-1.9c1.8 1 3.8 1.5 5.8 1.5 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23.1c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4.3 1.1 1.2-4.2-.3-.4c-1-1.6-1.5-3.5-1.5-5.4C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26.1 16 26.1zm5.8-7.8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.7-2.1s0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5-.3-.2-.6-.4z"/></svg>`;
  const FUNNEL = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16l-6.5 8v5l-3 1.5v-6.5L4 5z"/></svg>`;
  const SEARCH_ICO = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5" stroke-linecap="round"/></svg>`;
  const BRAND_ALIAS = {
    apple: "apple", iphone: "apple", ipad: "apple", "apple-watch": "apple",
    samsung: "samsung", galaxy: "samsung",
    xiaomi: "xiaomi", redmi: "xiaomi",
    motorola: "motorola", moto: "motorola",
    huawei: "huawei",
    pixel: "pixel", "google-pixel": "pixel", google: "pixel",
    zte: "zte", lg: "lg", lge: "lg", alcatel: "alcatel", honor: "honor"
  };
  const aliasBrand = s => BRAND_ALIAS[String(s || "").trim().toLowerCase()] || String(s || "").trim().toLowerCase();
  const foldTxt = s => String(s || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  /* 22-dic-2026 (auditoría SEO, punto 4): algunos nombres traen pulgadas con comilla recta y una comilla extra al final,
     p. ej. 'Tab S9 FE 10.9" (2023)"'. El HTML estático ya los limpia (cleanName del build); aquí se aplica la misma
     limpieza para que el H1 renderizado y el texto de WhatsApp coincidan: 10.9″ (2023). */
  const cleanNombre = n => String(n || "").replace(/\s*\(NEW\)/i, "").replace(/"/g, "″").replace(/\)″$/, ")").replace(/\s+/g, " ").trim();
  const waModelo = m => {
    const n = cleanNombre(m.nombre || m.modelo);
    const marca = m.marca || "";
    if (marca && new RegExp("^" + marca.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(n)) return n;
    if (/^(iPhone|iPad|Apple Watch)\b/.test(n)) return n;
    return marca ? `${marca} ${n}` : n;
  };

  const SEARCH_ALIASES = {
    samsung: ["samsung","samsumg","samsug","samsnug","sansung","samsun","galaxy","galaxi"],
    apple: ["apple","aple","aplle","iphone","ipone","ifone","ifhone"],
    xiaomi: ["xiaomi","xaomi","shaomi"],
    redmi: ["redmi","redi"],
    poco: ["poco","poko"],
    huawei: ["huawei","huawai","hauwei"],
    motorola: ["motorola","moto","motorla"],
    oppo: ["oppo"],
    oneplus: ["oneplus","one plus"],
    realme: ["realme"],
    pixel: ["pixel","pixle","google"],
    lenovo: ["lenovo","lenova"],
    zte: ["zte"],
    lg: ["lg"],
    alcatel: ["alcatel","alcatell"],
    honor: ["honor","onor","hounor"]
  };

  function lev(a, b) {
    if (a === b) return 0;
    const al = a.length, bl = b.length;
    if (!al) return bl;
    if (!bl) return al;
    const v0 = new Array(bl + 1);
    const v1 = new Array(bl + 1);
    for (let i = 0; i <= bl; i++) v0[i] = i;
    for (let i = 0; i < al; i++) {
      v1[0] = i + 1;
      for (let j = 0; j < bl; j++) {
        v1[j + 1] = Math.min(v1[j] + 1, v0[j + 1] + 1, v0[j] + (a[i] === b[j] ? 0 : 1));
      }
      for (let j = 0; j <= bl; j++) v0[j] = v1[j];
    }
    return v1[bl];
  }

  function searchTokens(q) {
    return foldTxt(q).split(/[^a-z0-9]+/).filter(Boolean);
  }

  function tokenHits(tok, blob, words, marcaId) {
    if (!tok) return 0;
    const aliases = SEARCH_ALIASES[marcaId] || [];
    if (aliases.some(a => a === tok || (tok.length >= 3 && (a.startsWith(tok) || a.includes(tok))))) return 3;
    if (/^\d+$/.test(tok)) {
      const series = ["s","note","z","a","m","f","x","k","c","n","g","i"];
      if (words.some(w => w === "s" + tok || w === "s" + tok + "fe" || w === "s" + tok + "plus" || w === "s" + tok + "ultra" || w === "s" + tok + "e")) return 8;
      if (words.some(w => w === tok || series.some(p => w === p + tok))) return 6;
      if (words.some(w => /^20\d{2}$/.test(w) && w.includes(tok))) return 1;
      if (words.some(w => w.includes(tok))) return 2;
      return -1;
    }
    if (/\d/.test(tok) && !/^\d+$/.test(tok)) return blob.includes(tok) ? 6 : -1;
    if (blob.includes(tok)) return tok.length >= 2 ? 4 : 3;
    const pool = words.concat(aliases);
    let best = 99;
    for (const w of pool) {
      if (!w) continue;
      if (w.startsWith(tok) || (tok.length >= 3 && w.includes(tok))) return 3;
      const allow = tok.length >= 6 && w.length >= 6 ? 2 : (tok.length >= 4 && w.length >= 4 ? 1 : 0);
      if (!allow) continue;
      const d = lev(tok, w);
      if (d <= allow && d < best) best = d;
    }
    if (best <= 2) return 1;
    return -1;
  }

  function modeloBlob(m) {
    return foldTxt([m.nombre, m.modelo, m.marca, m.familia, m.categoria, m.marcaId, m.anio, m.codigos].join(" "));
  }
  const esTab = m => m && m.marcaId === "samsung" && /^Tab /.test(m.familia || "");
  const grupoAnio = m => {
    const y = parseInt(m && m.anio, 10);
    if (!y) return "";
    return y <= 2021 ? "2021 o anterior" : String(y);
  };
  const TAB_SVC_ICOS = [
    ["Pantalla", "pantalla", `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M10 18h4"/></svg>`],
    ["Batería", "bateria", `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="16" height="8" rx="1.5"/><path d="M19 11h2v2h-2"/><path d="M7 12h6"/></svg>`],
    ["Cámara", "camara", `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3"/></svg>`],
    ["Puerto", "puerto", `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="4" width="10" height="16" rx="2"/><path d="M10 8h4M10 12h4"/></svg>`],
    ["Micro", "micro", `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="8" height="8" rx="1"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/></svg>`]
  ];
  /* Textos de las tarjetas de servicio de la landing y de LAND_SVCS. */
  const SVC_POP = {
    Pantalla: ["Cambio de pantalla", "Reparamos o sustituimos la pantalla de tu equipo. Te explicamos el servicio y el tiempo estimado al revisarlo."],
    "Batería": ["Batería", "Si la batería ya no dura o el equipo se apaga solo, la revisamos y te indicamos la reparación recomendada."],
    "Cámara": ["Cámara", "Atendemos fallas de cámara, enfoque o imagen. El diagnóstico se confirma al revisar el equipo."],
    Puerto: ["Puerto de carga", "Si tu equipo no carga o el puerto falla, lo revisamos y te explicamos cómo proceder."],
    Micro: ["Microsoldadura", "Reparación a nivel componente cuando el daño lo permite. Te informamos antes de comenzar."]
  };
  const tabSvcsHtml = uid => `<ul class="tab-svcs">${TAB_SVC_ICOS.map(([n, key, ico]) => {
    const id = `svc-pop-${esc(uid)}-${key}`;
    const [titulo, detalle] = SVC_POP[n];
    return `<li><button type="button" class="svc-ico" aria-describedby="${id}" aria-expanded="false" aria-label="${esc(titulo)}">${ico}<span>${esc(n)}</span></button><span class="svc-pop" id="${id}" role="tooltip" hidden><strong>${esc(titulo)}</strong><span>${esc(detalle)}</span></span></li>`;
  }).join("")}</ul>`;
  function initSvcPops() {
    if (document.body.dataset.svcPop) return;
    document.body.dataset.svcPop = "1";
    let openBtn = null;
    let openedAt = 0;
    const popOf = btn => document.getElementById(btn.getAttribute("aria-describedby") || "");
    const close = () => {
      if (!openBtn) return;
      const pop = popOf(openBtn);
      if (pop) { pop.classList.remove("is-on"); pop.hidden = true; }
      openBtn.setAttribute("aria-expanded", "false");
      openBtn = null;
    };
    const place = (btn, pop) => {
      pop.hidden = false;
      pop.classList.add("is-on");
      const r = btn.getBoundingClientRect();
      const pw = pop.offsetWidth, ph = pop.offsetHeight;
      const headerBottom = document.querySelector(".hd")?.getBoundingClientRect().bottom || 0;
      const cta = btn.closest(".mod-card")?.querySelector(".mod-card-btn");
      const ctaTop = cta ? cta.getBoundingClientRect().top : window.innerHeight;
      let left = r.left + r.width / 2 - pw / 2;
      let top = r.top - ph - 10;
      if (top < headerBottom + 8) {
        const below = r.bottom + 10;
        top = below + ph <= ctaTop - 8 ? below : Math.max(headerBottom + 8, ctaTop - ph - 8);
      }
      if (top + ph > ctaTop - 10) top = Math.max(headerBottom + 8, ctaTop - ph - 10);
      left = Math.max(8, Math.min(left, window.innerWidth - pw - 8));
      if (top + ph > window.innerHeight - 8) top = Math.max(headerBottom + 8, window.innerHeight - ph - 8);
      pop.style.left = `${Math.round(left)}px`;
      pop.style.top = `${Math.round(top)}px`;
    };
    const open = btn => {
      if (openBtn === btn) return;
      close();
      const pop = popOf(btn);
      if (!pop) return;
      openBtn = btn;
      openedAt = Date.now();
      btn.setAttribute("aria-expanded", "true");
      place(btn, pop);
    };
    document.addEventListener("pointerover", e => {
      if (e.pointerType === "touch") return;
      const btn = e.target.closest(".svc-ico");
      if (btn) open(btn);
    });
    document.addEventListener("pointerout", e => {
      if (e.pointerType === "touch") return;
      const btn = e.target.closest(".svc-ico");
      if (!btn || btn !== openBtn) return;
      const next = e.relatedTarget;
      if (next && (btn.contains(next) || popOf(btn)?.contains(next))) return;
      close();
    });
    document.addEventListener("focusin", e => {
      const btn = e.target.closest(".svc-ico");
      if (btn) open(btn);
    });
    document.addEventListener("focusout", e => {
      const btn = e.target.closest?.(".svc-ico");
      if (btn && btn === openBtn) close();
    });
    document.addEventListener("click", e => {
      const btn = e.target.closest(".svc-ico") || e.target.closest(".tab-svcs li")?.querySelector(".svc-ico");
      if (btn) {
        e.preventDefault();
        if (openBtn === btn && window.matchMedia("(hover: none)").matches && Date.now() - openedAt > 450) close();
        else open(btn);
        return;
      }
      if (openBtn && !e.target.closest(".svc-pop")) close();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") close();
    });
    window.addEventListener("scroll", () => {
      if (!openBtn) return;
      const pop = popOf(openBtn);
      if (pop) place(openBtn, pop);
    }, true);
    window.addEventListener("resize", close);
  }

  function scoreModelo(m, toks) {
    if (!toks.length) return 0;
    const blob = modeloBlob(m);
    const words = blob.split(/[^a-z0-9]+/).filter(Boolean);
    let score = 0;
    for (const tok of toks) {
      const s = tokenHits(tok, blob, words, m.marcaId);
      if (s < 0) return -1;
      score += s;
    }
    const name = foldTxt(m.nombre || m.modelo || "");
    const shortName = foldTxt((m.nombre || m.modelo || "").replace(/\(.*?\)/g, ""));
    const joined = toks.join(" ");
    if (name.startsWith(joined) || name.startsWith(toks[toks.length - 1])) score += 3;
    if (name.includes(joined)) score += 2;
    if (toks.every(t => shortName.includes(t) || (SEARCH_ALIASES[m.marcaId] || []).includes(t))) score += 3;
    return score;
  }

  function filterModelos(state) {
    const data = MDATA();
    const toks = searchTokens(state.search);
    return (data.modelos || []).filter(m => {
      if (state.marcas.length && !state.marcas.includes(m.marcaId)) return false;
      if (state.familias.length && !state.familias.includes(m.familia)) return false;
      if (toks.length && scoreModelo(m, toks) < 0) return false;
      return true;
    }).sort((a, b) => {
      if (!toks.length) return 0;
      return scoreModelo(b, toks) - scoreModelo(a, toks);
    });
  }

  function suggestModelos(q, limit = 8) {
    const toks = searchTokens(q);
    if (!toks.length) return [];
    const data = MDATA();
    return (data.modelos || [])
      .map(m => ({ m, s: scoreModelo(m, toks) }))
      .filter(x => x.s >= 0)
      .sort((a, b) => b.s - a.s || String(a.m.nombre).localeCompare(String(b.m.nombre), "es"))
      .slice(0, limit)
      .map(x => x.m);
  }

  function parseModelosState() {
    const q = new URLSearchParams((location.hash.split("?")[1] || ""));
    const marcas = (q.get("marca") || "").split(",").map(s => aliasBrand(s)).filter(Boolean);
    const familias = (q.get("serie") || q.get("familia") || "").split(",").map(s => s.trim()).filter(Boolean);
    const search = (q.get("q") || "").trim();
    const page = Math.max(1, parseInt(q.get("p") || "1", 10) || 1);
    const id = (q.get("id") || "").trim();
    return { marcas, familias, search, page, id };
  }
  function writeModelosHash(state, replace = true) {
    const q = new URLSearchParams();
    if (state.marcas.length) q.set("marca", state.marcas.join(","));
    if (state.familias.length) q.set("serie", state.familias.join(","));
    if (state.search) q.set("q", state.search);
    if (state.page > 1) q.set("p", String(state.page));
    const qs = q.toString();
    const hash = "#/modelos" + (qs ? "?" + qs : "");
    if ((location.hash || "#/") === hash) return;
    if (replace) history.replaceState(null, "", hash);
    else location.hash = hash;
  }
  function pageItems(list, page, per) {
    const pages = Math.max(1, Math.ceil(list.length / per));
    const p = Math.min(Math.max(1, page), pages);
    const start = (p - 1) * per;
    return { page: p, pages, total: list.length, items: list.slice(start, start + per) };
  }
  function pagerHtml(page, pages) {
    if (pages <= 1) return "";
    const items = [];
    const push = (n, label, disabled, on) => {
      items.push(`<button type="button" data-page="${n}" ${disabled ? "disabled" : ""} ${on ? "class=\"is-on\" aria-current=\"page\"" : ""} aria-label="${label}">${label}</button>`);
    };
    push(Math.max(1, page - 1), "‹", page === 1, false);
    const nums = [];
    if (pages <= 7) {
      for (let i = 1; i <= pages; i++) nums.push(i);
    } else {
      nums.push(1);
      if (page > 3) nums.push("…");
      for (let i = Math.max(2, page - 1); i <= Math.min(pages - 1, page + 1); i++) nums.push(i);
      if (page < pages - 2) nums.push("…");
      nums.push(pages);
    }
    nums.forEach(n => {
      if (n === "…") items.push(`<span class="mod-ellipsis" aria-hidden="true">…</span>`);
      else push(n, String(n), false, n === page);
    });
    push(Math.min(pages, page + 1), "›", page === pages, false);
    return `<nav class="mod-pager" aria-label="Paginación de modelos">${items.join("")}</nav>`;
  }
  function cardHtml(m) {
    const label = waModelo(m);
    if (esTab(m) || m.catalogoReal) {
      const nombre = cleanNombre(m.nombre);
      const codes = String(m.codigos || "").trim();
      const href = hcRuta(m);
      return `<article class="mod-card tab-card">
      <div class="mod-card-media"><img src="${esc(m.imagen)}" alt="${esc(m.imagenAlt || ("Parte trasera de " + label))}" width="600" height="600" loading="lazy"></div>
      <span class="tab-chip">${esc(m.familia)}</span>
      <h3 class="mod-card-name">${href ? `<a href="${esc(href)}">${esc(nombre)}</a>` : esc(nombre)}</h3>
      ${codes ? `<p class="tab-codes">Modelos: ${esc(codes)}</p>` : ""}
      ${tabSvcsHtml(m.id)}
      <div class="mod-card-btn hc-card-actions">
        <a class="btn btn-main hc-wa-compact" href="${wa("Hola, quiero cotizar la reparación de mi " + label + ".")}" target="_blank" rel="noopener" aria-label="Cotizar reparación por WhatsApp" title="Cotizar reparación por WhatsApp">${WA_ICO}<span class="hc-wa-caption" aria-hidden="true">WhatsApp</span></a>
        <button type="button" class="btn btn-main hc-form-open" aria-haspopup="dialog" aria-controls="hcCotDrawer" data-modelo="${esc(label)}" data-codigos="${esc(codes)}">${FORM_ICO} Cotizar con formulario</button>
      </div>
    </article>`;
    }
    const sub = [m.familia, m.ejemplo ? "Ejemplo" : ""].filter(Boolean).join(" · ");
    const imgFlag = m.imagenPrueba ? `<span class="mod-card-imgflag">Imagen de prueba</span>` : "";
    return `<article class="mod-card">
      <div class="mod-card-media"><img src="${esc(m.imagen)}" alt="${esc(m.nombre)}" width="160" height="200" loading="lazy"></div>
      ${imgFlag}
      <span class="mod-card-k">${esc(m.marca)}</span>
      <h3 class="mod-card-name">${hcRuta(m) ? `<a href="${esc(hcRuta(m))}">${esc(m.nombre)}</a>` : esc(m.nombre)}</h3>
      <p class="mod-card-sub">${esc(sub)}</p>
      <div class="mod-card-btn">
        <a class="btn btn-main" href="${wa("Hola, quiero cotizar la reparación de mi " + label + ".")}" target="_blank" rel="noopener">${WA_ICO} Cotizar reparación</a>
      </div>
    </article>`;
  }
  /* v67: losetas de «Modelos que reparamos» en el orden pedido por el cliente (3 dic 2026).
     marca = id en HC_MODELOS; familias = filtra series (iPhone/iPad/Apple Watch, Samsung Tab).
     Sin marca = aún no hay modelos de esa marca: la loseta abre WhatsApp para cotizar. */
  const TILE_FAM = {
    iphone: ["iPhone", "Otros"],
    ipad: ["iPad Pro", "iPad Air", "iPad", "iPad Mini"],
    watch: f => /^Apple Watch/.test(f),
    "samsung-tab": f => /^Tab /.test(f),
    samsung: f => !/^Tab /.test(f)
  };
  const BRAND_TILES = [
    { k: "iphone", n: "iPhone", marca: "apple", img: "assets/hc/marcas/v69t-iphone.webp", dark: true },
    { k: "ipad", n: "iPad", marca: "apple", img: "assets/hc/marcas/v69t-ipad.webp", dark: true },
    { k: "watch", n: "Apple Watch", marca: "apple", img: "assets/hc/marcas/v69t-apple-watch.webp", dark: true },
    { k: "samsung", n: "Samsung", marca: "samsung", img: "assets/hc/marcas/v69t-samsung.webp", dark: true },
    { k: "samsung-tab", n: "Samsung Tab", marca: "samsung", img: "assets/hc/marcas/v78t-samsung-tab.webp", dark: true },
    { k: "motorola", n: "Motorola", marca: "motorola", img: "assets/hc/marcas/v69t-motorola.webp", dark: true },
    { k: "pixel", n: "Google Pixel", marca: "pixel", img: "assets/hc/marcas/v69t-google-pixel.webp", dark: true },
    { k: "honor", n: "Honor", marca: "honor", img: "assets/hc/marcas/v69t-honor.webp", dark: true },
    { k: "huawei", n: "Huawei", marca: "huawei", img: "assets/hc/marcas/v69t-huawei.webp", dark: true },
    { k: "xiaomi", n: "Xiaomi", marca: "xiaomi", img: "assets/hc/marcas/v69t-xiaomi.webp", dark: true },
    { k: "poco", n: "Poco", marca: "poco", img: "assets/hc/marcas/v69t-poco.webp", dark: true },
    { k: "redmi", n: "Redmi", marca: "redmi", img: "assets/hc/marcas/v69t-redmi.webp", dark: true },
    { k: "oppo", n: "Oppo", marca: "oppo", img: "assets/hc/marcas/v69t-oppo.webp", dark: true },
    { k: "oneplus", n: "OnePlus", marca: "oneplus", img: "assets/hc/marcas/v69t-oneplus.webp", dark: true },
    { k: "realme", n: "Realme", marca: "realme", img: "assets/hc/marcas/v69t-realme.webp", dark: true },
    { k: "zte", n: "ZTE", marca: "zte", img: "assets/hc/marcas/v69t-zte.webp", dark: true },
    { k: "tcl", n: "TCL", img: "assets/hc/marcas/v69t-tcl.webp", dark: true },
    { k: "vivo", n: "Vivo", img: "assets/hc/marcas/v69t-vivo.webp", dark: true },
    { k: "lenovo", n: "Lenovo", marca: "lenovo", img: "assets/hc/marcas/v69t-lenovo.webp", dark: true },
    { k: "infinix", n: "Infinix", img: "assets/hc/marcas/v69t-infinix.webp", dark: true },
    { k: "tecno", n: "Tecno", img: "assets/hc/marcas/v69t-tecno-mobile.webp", dark: true },
    { k: "cubot", n: "Cubot", img: "assets/hc/marcas/v69t-cubot.webp", dark: true },
    { k: "otras", n: "Otras marcas", img: "" }
  ];
  const tileFams = (t, data) => {
    const rule = TILE_FAM[t.k];
    if (!rule) return [];
    const fams = ((data.familias || {})[t.marca]) || [];
    return Array.isArray(rule) ? rule.filter(f => fams.includes(f)) : fams.filter(rule);
  };
  function brandsHtml(state) {
    const data = MDATA();
    const have = new Set((data.marcas || []).map(b => b.id));
    const used = new Set();
    const tiles = BRAND_TILES.map(t => {
      const real = t.marca && have.has(t.marca);
      if (real) used.add(t.marca);
      const fams = real ? tileFams(t, data) : [];
      const famsKey = fams.join("|");
      const curKey = state.familias.slice().sort().join("|");
      const on = real && state.marcas.length === 1 && state.marcas[0] === t.marca &&
        (fams.length ? curKey === fams.slice().sort().join("|") : !state.familias.length);
      const tile = t.img
        ? `<span class="mod-brand-tile is-logo${t.dark ? " is-fit" : ""}"><img src="${esc(t.img)}" alt="" loading="lazy"></span>`
        : `<span class="mod-brand-tile is-text"><span>Otras<br>marcas</span></span>`;
      if (!real) {
        const txt = t.k === "otras" ? "Hola, quiero cotizar la reparación de un celular de otra marca." : `Hola, quiero cotizar la reparación de mi ${t.n}.`;
        return `<a class="mod-brand mod-brand-wa" href="${wa(txt)}" target="_blank" rel="noopener" data-tile="${esc(t.k)}" title="Cotizar reparación ${esc(t.n)} por WhatsApp">
        ${tile}
        <span class="mod-brand-name">${esc(t.n)}</span>
      </a>`;
      }
      return `<a class="mod-brand${on ? " is-on" : ""}" href="${esc(hcTileRuta(t) || "#/modelos?marca=" + encodeURIComponent(t.marca))}" data-brand="${esc(t.marca)}" data-fams="${esc(famsKey)}" data-tile="${esc(t.k)}" aria-pressed="${on ? "true" : "false"}">
        ${tile}
        <span class="mod-brand-name">${esc(t.n)}</span>
      </a>`;
    });
    /* Marcas con modelos que no están en la lista del cliente (LG, Alcatel): van al final, antes de «Otras marcas». */
    const extra = (data.marcas || []).filter(b => !used.has(b.id)).map(b => {
      const on = state.marcas.length === 1 && state.marcas[0] === b.id && !state.familias.length;
      return `<a class="mod-brand${on ? " is-on" : ""}" href="${esc(hcMarcaRuta(b.id) || "#/modelos?marca=" + encodeURIComponent(b.id))}" data-brand="${esc(b.id)}" data-fams="" aria-pressed="${on ? "true" : "false"}">
        <span class="mod-brand-tile${b.tipo === "logo" ? " is-logo" : ""}"><img src="${esc(b.imagen)}" alt="" loading="lazy"></span>
        <span class="mod-brand-name">${esc(b.nombre)}</span>
      </a>`;
    });
    tiles.splice(tiles.length - 1, 0, ...extra);
    return tiles.join("");
  }
  /* v78: «Modelos» ya no trae filtro ni cuadrícula: solo la cabecera y las losetas de marca (todas visibles, sin carrusel).
     Cada loseta lleva a la página real de su marca (hero + servicios + filtro de series + cuadrícula, ver initBrandShop).
     Las URLs de modelo (/a20s-a207-2019/) muestran la página del modelo (modelView). */
  const LAND_SVCS = [
    ["Cambio de pantalla", "Reparamos o sustituimos la pantalla de tu equipo. Te explicamos el servicio y el tiempo estimado al revisarlo."],
    ["Batería", "Si la batería ya no dura o el equipo se apaga solo, la revisamos y te indicamos la reparación recomendada."],
    ["Cámara", "Atendemos fallas de cámara, enfoque o imagen. El diagnóstico se confirma al revisar el equipo."],
    ["Puerto de carga", "Si tu equipo no carga o el puerto falla, lo revisamos y te explicamos cómo proceder."],
    ["Microsoldadura", "Reparación a nivel componente cuando el daño lo permite. Te informamos antes de comenzar."],
    ["Diagnóstico", "Revisamos tu equipo y te explicamos el servicio antes de comenzar."]
  ];
  const RUTA_TAB = "/samsung-galaxy-tab-reparacion-monterrey/";
  function brandRouteFor(marcaId, familia) {
    const f = familia || "";
    if (marcaId === "apple") {
      if (/^iPad/.test(f)) return "/ipad-reparacion-monterrey/";
      if (/^Apple Watch/.test(f)) return "/apple-watch-reparacion-monterrey/";
    }
    if (marcaId === "samsung" && /^Tab /.test(f)) return RUTA_TAB;
    return hcMarcaRuta(marcaId);
  }
  function modeloDeEstado(state) {
    const list = MDATA().modelos || [];
    if (state.id) {
      const hit = list.find(m => m.id === state.id);
      if (hit) return hit;
    }
    if (state.marcas.length === 1 && state.search) {
      const hit = filterModelos(state)[0];
      if (hit && foldTxt(hit.nombre) === foldTxt(state.search)) return hit;
    }
    return null;
  }
  function filterDrawer() {
    const filter = $("#mod-filter");
    const bg = $("#mod-filter-bg");
    const openBtn = $("#mod-filter-open");
    const closeBtn = $("#mod-filter-close");
    const setOpen = on => {
      filter?.classList.toggle("is-open", on);
      bg?.classList.toggle("is-open", on);
      if (bg) bg.hidden = !on;
      document.body.classList.toggle("mod-filter-lock", on);
      openBtn?.setAttribute("aria-expanded", on ? "true" : "false");
    };
    openBtn?.addEventListener("click", () => setOpen(true));
    closeBtn?.addEventListener("click", () => setOpen(false));
    bg?.addEventListener("click", () => setOpen(false));
  }
  const landHero = (id, ghost, h1, p, logo) => `
    <section class="phd hc-sec land-hero" id="${id}">
      <div class="wrap">
        ${logo ? `<img class="land-logo" src="/${esc(logo)}" alt="" height="64">` : ""}<span class="big ghost" aria-hidden="true">${esc(ghost)}</span>
        <span class="kick" style="color:#fff">Hospital Celular · Monterrey</span>
        <h1 class="big">${h1}</h1>
        <p>${p}</p>
      </div>
    </section>`;
  function tabFicha(m) {
    const label = waModelo(m);
    const codes = String(m.codigos || "").trim();
    const wtxt = wa(`Hola, quiero cotizar la reparación de mi ${label}.`);
    const svcs = LAND_SVCS.map(([n, t]) => `<article class="land-svc"><h3>${esc(n)}</h3><p>${esc(t)}</p></article>`).join("");
    return `
    <section class="sec tab-ficha">
      <div class="wrap tab-ficha-grid">
        <div class="tab-ficha-photo"><img src="/${esc(m.imagen)}" alt="${esc(m.imagenAlt || ("Parte trasera de " + label))}" width="600" height="600"></div>
        <div>
          <nav class="tab-crumb" aria-label="Migas de pan"><a href="/">Inicio</a><span>›</span><a href="/modelos/">Marcas</a><span>›</span><a href="${esc(brandRouteFor(m.marcaId, m.familia) || "/modelos/")}">${esc(esTab(m) ? "Samsung Galaxy Tab" : (m.marca || "Marca"))}</a></nav>
          <h1>Reparación de ${esc(label)} en Monterrey</h1>
          <p class="tab-meta"><span>${esc(m.familia || "")}</span>${m.anio ? `<span>${esc(m.anio)}</span>` : ""}</p>
          ${codes ? `<p class="tab-codes">Modelos: ${esc(codes)}</p>` : ""}
          <p>Reparamos tu ${esc(label)}: cambio de pantalla, batería, cámara, puerto de carga y microsoldadura, con garantía por escrito. Estamos en Jaumave #4269, Col. Jardín de las Mitras, Monterrey.</p>
          <div class="tab-ficha-svcs">${TAB_SVC_ICOS.map(([n, key, ico]) => `<div>${ico}${esc(n)}</div>`).join("")}</div>
          <a class="btn btn-main" href="${esc(wtxt)}" target="_blank" rel="noopener">${WA_ICO} Cotizar reparación</a>
        </div>
      </div>
    </section>
    <section class="sec land-sec">
      <div class="wrap">
        <h2 class="h2 land-h2">Servicios para tu ${esc(label)}</h2>
        <p class="lead land-lead">Te explicamos el servicio antes de comenzar y cada reparación lleva garantía por escrito.</p>
        <div class="land-svcs">${svcs}</div>
      </div>
    </section>`;
  }
  function modelView(m) {
    if (esTab(m) || m.catalogoReal) return tabFicha(m);
    const label = waModelo(m);
    const corto = String(m.nombre || "").replace(/\s*\(.*?\)/g, "").trim() || m.nombre;
    const ruta = brandRouteFor(m.marcaId, m.familia);
    const wtxt = wa(`Hola, quiero cotizar la reparación de mi ${label}.`);
    const svcs = LAND_SVCS.map(([n, t]) => `<article class="land-svc"><h3>${esc(n)}</h3><p>${esc(t)}</p></article>`).join("");
    return `
    ${landHero("land-modelo-hero", corto, `Reparación de ${esc(label)} en Monterrey`,
      `Reparamos tu ${esc(label)}: cambio de pantalla, batería, cámara, puerto de carga y microsoldadura, con garantía por escrito. Estamos en Jaumave #4269, Col. Jardín de las Mitras, Monterrey. Cotiza por WhatsApp al (81) 1113 8300 o llámanos al (81) 8370 7373.`)}
    <section class="sec land-sec">
      <div class="wrap">
        <div class="land-cta">
          <a class="btn btn-main" href="${esc(wtxt)}" target="_blank" rel="noopener">${WA_ICO} Cotizar por WhatsApp</a>
          <a class="btn btn-line" href="/contacto/">Contacto</a>
          <a class="btn btn-line" href="tel:+528183707373" aria-label="Llamar a Hospital Celular">Llamar</a>
          <a class="btn btn-main" href="mailto:info@hospitalcelular.net">Correo</a>
        </div>
        <h2 class="h2 land-h2">Servicios para tu ${esc(label)}</h2>
        <p class="lead land-lead">Te explicamos el servicio antes de comenzar y cada reparación lleva garantía por escrito.</p>
        <div class="land-svcs">${svcs}</div>
      </div>
    </section>
    <section class="sec mod-shop land-shop hc-sec" id="land-shop-modelo">
      <div class="wrap">
        <h2 class="h2 land-h2">Tu modelo: ${esc(label)}</h2>
        <p class="lead land-lead">Este es el modelo que elegiste. Cotiza su reparación por WhatsApp.</p>
      </div>
      <div class="wrap mod-shop-grid">
        <div class="mod-filter-bg" id="mod-filter-bg" hidden></div>
        <aside class="mod-filter" id="mod-filter" aria-label="Filtro">
          <div class="mod-filter-hd">${FUNNEL} Filtro
            <button type="button" class="mod-filter-close" id="mod-filter-close" aria-label="Cerrar filtro">✕</button>
          </div>
          <div class="mod-filter-bd" id="mod-filter-bd"><div class="mod-filter-group"><span class="mod-filter-k">Serie · ${esc(m.marca)}</span>
            <label class="mod-check"><input type="checkbox" name="familia" value="${esc(m.familia)}" checked disabled><span>${esc(m.familia)}</span><span class="mod-check-count">1</span></label></div>
            ${ruta ? `<a class="mod-filter-clear" href="${esc(ruta)}">Ver todos los ${esc(m.marca)}</a>` : ""}</div>
        </aside>
        <div class="mod-catalog" id="hc20">
          <div class="mod-toolbar">
            <button type="button" class="mod-filter-open" id="mod-filter-open">${FUNNEL} Filtro</button>
            <p class="mod-count" id="mod-count-top">1 modelo</p>
          </div>
          <div id="mod-catalog-body"><div class="mod-grid mod-grid-uno" id="mod-grid">${cardHtml(m)}</div></div>
        </div>
      </div>
    </section>`;
  }
  V.modelos = () => {
    const state = parseModelosState();
    const hit = modeloDeEstado(state);
    if (hit) return modelView(hit);
    if (state.marcas.length) {
      /* enlaces viejos #/modelos?marca=… : a la página real de la marca */
      const to = brandRouteFor(state.marcas[0], state.familias[0]);
      if (to && to !== location.pathname) location.replace(to);
    }
    return `
    <section class="mod-hero hc-sec" id="hc17">
      ${hcl("hc17", "Cabecera de modelos")}
      <div class="mod-hero-slash" aria-hidden="true"></div>
      <div class="wrap">
        <h1 class="mod-hero-title">Marcas de celular que reparamos en Monterrey</h1>
        <span class="mod-hero-rule" aria-hidden="true"></span>
        <p class="mod-hero-lead">Elige tu marca para ver sus series y modelos y cotiza la reparación por WhatsApp.</p>
      </div>
    </section>
    <section class="mod-brands mod-brands-grid hc-sec" id="hc18">
      ${hcl("hc18", "Marcas")}
      <div class="wrap">
        <div class="mod-brands-row" id="mod-brands">${brandsHtml({ marcas: [], familias: [], search: "", page: 1 })}</div>
      </div>
    </section>`;
  };
  V.modelos.after = () => { filterDrawer(); };

  /* v78: catálogo de cada página de marca (HTML estático de build-produccion.mjs; aquí solo se filtra, busca y pagina).
     El filtro trae únicamente las series de esa marca. */
  function initBrandShop() {
    const root = $("#land-shop");
    if (!root || root.dataset.ready) return;
    root.dataset.ready = "1";
    const marca = root.dataset.marca;
    const fams = (root.dataset.fams || "").split("|").filter(Boolean);
    const tabCatalog = root.dataset.tabCatalog === "1" || root.dataset.catalogo === "1";
    const per = MDATA().pagina || 12;
    const st = { familias: [], anios: [], search: "", page: 1 };
    const marcaInfo = (MDATA().marcas || []).find(b => b.id === marca) || {};
    filterDrawer();
    const paint = () => {
      let list = filterModelos({ marcas: [marca], familias: st.familias.length ? st.familias : fams, search: st.search });
      if (tabCatalog) {
        list = list.filter(m => (root.dataset.tabCatalog !== "1" || esTab(m)) && (!st.anios.length || st.anios.includes(grupoAnio(m))));
        const cards = list.length ? list.map(cardHtml).join("") : `<div class="mod-empty"><b>No encontramos modelos</b>Prueba con otra serie, año o código.</div>`;
        $("#mod-catalog-body").innerHTML = `<div class="mod-grid" id="mod-grid">${cards}</div>`;
        const top = $("#mod-count-top");
        if (top) top.textContent = `${list.length} modelo${list.length === 1 ? "" : "s"} encontrado${list.length === 1 ? "" : "s"}`;
        const clear = $(".mod-filter-clear", root);
        if (clear) clear.hidden = !st.familias.length && !st.anios.length && !st.search;
        return;
      }
      const box = pageItems(list, st.page, per);
      st.page = box.page;
      const note = marcaInfo.ejemplo ? `<p class="mod-note">Los modelos de ${esc(marcaInfo.nombre)} son de ejemplo. Se sustituirán cuando lleguen los CSV de la marca.</p>` : "";
      const cards = box.items.length ? box.items.map(cardHtml).join("") : `<div class="mod-empty"><b>No encontramos modelos</b>Prueba con otra serie o nombre.</div>`;
      const from = box.total ? (box.page - 1) * per + 1 : 0;
      const to = Math.min(box.total, box.page * per);
      $("#mod-catalog-body").innerHTML = `${note}<div class="mod-grid" id="mod-grid">${cards}</div>${pagerHtml(box.page, box.pages)}<p class="mod-count" style="text-align:center;margin-top:12px">${box.total ? `Mostrando <b>${from}–${to}</b> de <b>${box.total}</b>` : "0 modelos"}</p>`;
      const top = $("#mod-count-top");
      if (top) top.textContent = `${box.total} modelo${box.total === 1 ? "" : "s"}`;
      const clear = $(".mod-filter-clear", root);
      if (clear) clear.hidden = !st.familias.length && !st.search;
    };
    $("#mod-filter", root)?.addEventListener("change", e => {
      const t = e.target;
      if (!(t instanceof HTMLInputElement) || t.type !== "checkbox") return;
      st.familias = $$("#mod-filter input[name=familia]:checked", root).map(i => i.value);
      st.anios = $$("#mod-filter input[name=anio]:checked", root).map(i => i.value);
      st.page = 1;
      paint();
    });
    $("#mod-filter", root)?.addEventListener("click", e => {
      if (!e.target.closest(".mod-filter-clear")) return;
      st.familias = []; st.anios = []; st.search = ""; st.page = 1;
      $$("#mod-filter input[name=familia], #mod-filter input[name=anio]", root).forEach(i => { i.checked = false; });
      const input = $("#mod-search input", root);
      if (input) input.value = "";
      paint();
    });
    $("#mod-search", root)?.addEventListener("submit", e => e.preventDefault());
    let tId;
    $("#mod-search input", root)?.addEventListener("input", e => {
      const val = e.target.value;
      clearTimeout(tId);
      tId = setTimeout(() => { st.search = val.trim(); st.page = 1; paint(); }, 80);
    });
    $("#mod-catalog-body", root)?.addEventListener("click", e => {
      const btn = e.target.closest(".mod-pager [data-page]");
      if (!btn || btn.disabled) return;
      st.page = parseInt(btn.getAttribute("data-page"), 10) || 1;
      paint();
      $("#hc20")?.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
    });
  }


  V.notfound = () => `<section class="phd hc-sec" id="hc36" style="min-height:70vh;display:flex;align-items:flex-end">${hcl("hc36", "Página no encontrada")}<div class="wrap"><span class="kick" style="color:#fff">Error 404</span><h1 class="big">Página no<br>encontrada</h1><p>Esta página no existe o ya no forma parte de la maqueta.</p><a class="btn btn-main" href="#/" style="margin-top:20px">Regresa al inicio</a></div></section>`;

  const REDIR = new Set(["acciones", "accion", "publicar", "planes", "descuentos", "alianzas", "blog"]);
  const TITLES = {
    home: "Reparación de Celulares en Monterrey | Garantía por Escrito",
    servicios: "Cambio de Pantalla y Batería en Monterrey | Hospital Celular",
    nosotros: "Taller de Reparación de Celulares en Mitras, Monterrey",
    ayuda: "Preguntas Frecuentes sobre Reparación | Hospital Celular",
    contacto: "Contacto y Ubicación en Monterrey | Hospital Celular",
    modelos: "Marcas de Celular que Reparamos en Monterrey",
    cotizar: "Solicita tu Cotización | Hospital Celular",
    recuperacion: "Recuperación de Datos de Celular en Monterrey"
  };
  const DESCS = {
    home: "Reparación de celulares en Monterrey: pantalla, batería, cámara, puerto de carga y microsoldadura. Garantía por escrito. Cotiza al (81) 1113 8300.",
    servicios: "Cambio de pantalla, batería, cámara y puerto de carga, microsoldadura y diagnóstico en Monterrey. Garantía por escrito. Cotiza por WhatsApp.",
    nosotros: "Hospital Celular: taller de reparación de celulares en Monterrey, especialistas en microsoldadura y reparación a nivel componente.",
    ayuda: "Resolvemos tus dudas sobre reparación de celulares en Monterrey: diagnóstico, tiempos, garantía por escrito y cómo agendar. Escríbenos.",
    contacto: "Visítanos en Jaumave #4269, Col. Jardín de las Mitras, Monterrey. Llama al (81) 8370 7373 o escríbenos por WhatsApp para cotizar.",
    modelos: "Reparamos iPhone, Samsung, Xiaomi, Redmi, Huawei, OPPO, Motorola y más en Monterrey. Busca tu modelo y cotiza tu reparación por WhatsApp.",
    cotizar: "Solicita tu cotización de reparación de celular en Monterrey: déjanos tu modelo y la falla, y te respondemos por WhatsApp o correo.",
    recuperacion: "Recuperación de información de celulares en Monterrey en Hospital Celular. Cotiza tu caso por WhatsApp al (81) 1113 8300."
  };
  // SEO: las páginas con URL propia (stubs con window.HC_BOOT) traen su <title> y meta description
  // en el HTML. No se sobrescriben en la primera carga; solo cuando el usuario navega a otra sección.
  const BOOT_TITLE = window.HC_BOOT ? document.title : null;
  let firstRoute = true;
  const NAV_PATHS = { servicios: "/servicios/", modelos: "/modelos/", ayuda: "/preguntas-frecuentes/", nosotros: "/nosotros/", contacto: "/contacto/" };
  function setMetaDesc(txt) {
    if (!txt) return;
    const m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute("content", txt);
  }
  function hcRuta(m) {
    const r = window.HC_RUTAS || {};
    return (r.modelos && r.modelos[m.id]) || "";
  }
  function hcMarcaRuta(id) {
    const r = window.HC_RUTAS || {};
    return (r.marcas && r.marcas[id]) || "";
  }
  /* v73: URL real de cada loseta de marca (para buscadores). El clic sigue filtrando y llenando el buscador. */
  const TILE_RUTA = { ipad: "/ipad-reparacion-monterrey/", watch: "/apple-watch-reparacion-monterrey/", "samsung-tab": "/samsung-galaxy-tab-reparacion-monterrey/" };
  function hcTileRuta(t) {
    if (!window.HC_RUTAS) return "";
    if (t.k in TILE_RUTA) return TILE_RUTA[t.k];
    return hcMarcaRuta(t.marca);
  }


  function applyHc06Proposal() {
    const fromSearch = new URLSearchParams(location.search).get("hc06");
    const fromHash = new URLSearchParams((location.hash.split("?")[1] || "")).get("hc06");
    const raw = (fromSearch || fromHash || "").toLowerCase().trim();
    const map = { humo: "humo", smoke: "humo", a: "humo", geo: "geo", geometrico: "geo", "geométrico": "geo", b: "geo" };
    const v = map[raw] || "";
    const sec = $("#hc06");
    if (!sec) return;
    sec.classList.remove("hc06-fondo", "hc06-fondo-humo", "hc06-fondo-geo");
    if (v) sec.classList.add("hc06-fondo", v === "humo" ? "hc06-fondo-humo" : "hc06-fondo-geo");
  }


  const PATH_BOOT = {
    "/contacto": { route: "contacto" },
    "/preguntas-frecuentes": { route: "ayuda" },
    "/recuperacion-de-datos": { route: "recuperacion" },
    "/iphone-reparaciones-monterrey": { route: "modelos", marcas: ["apple"] },
    "/iphone-reparacion-en-monterrey": { route: "modelos", marcas: ["apple"] },
    "/samsung-reparacion-monterrey": { route: "modelos", marcas: ["samsung"] },
    "/reparacion-de-celular-samsung-monterrey": { route: "modelos", marcas: ["samsung"] },
    "/huawei-reparaciones-moterrey": { route: "modelos", marcas: ["huawei"] },
    "/xiaomi-reparaciones-moterrey": { route: "modelos", marcas: ["xiaomi"] },
    "/motorola-reparaciones-moterrey": { route: "modelos", marcas: ["motorola"] },
    "/lg-reparaciones-monterrey": { route: "modelos", marcas: ["lg"] },
    "/alcatel-reparaciones-moterrey": { route: "modelos", marcas: ["alcatel"] },
    "/google-pixel-reparaciones-monterrey": { route: "modelos", marcas: ["pixel"] },
    "/oppo-reparaciones-monterrey": { route: "modelos", marcas: ["oppo"] },
    "/one-plus-reparaciones-monterrey": { route: "modelos", marcas: ["oneplus"] },
    "/realme-reparaciones-monterrey": { route: "modelos", marcas: ["realme"] },
    "/lenovo-reparaciones-monterrey": { route: "modelos", marcas: ["lenovo"] },
    "/zte-reparaciones-monterrey": { route: "modelos", marcas: ["zte"] },
    "/apple-whatch-reparacion-monterrey": { route: "modelos", marcas: ["apple"], q: "Apple Watch" },
    "/reparacion-ipad-monterrey": { route: "modelos", marcas: ["apple"], q: "iPad" },
    "/readme-reparaciones-monterrey": { route: "modelos", marcas: ["redmi"] }
  };

  function pathSlug(s) {
    return foldTxt(s || "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function bootFromPath() {
    if (window.HC_BOOT) return window.HC_BOOT;
    const p = decodeURIComponent(location.pathname).replace(/\/+$/, "") || "/";
    if (p === "/" || p === "/index.html" || p === "/404.html") return null;
    if (PATH_BOOT[p]) return PATH_BOOT[p];
    const slug = p.replace(/^\//, "");
    const models = (window.HC_MODELOS || {}).modelos || [];
    const hit = models.find(m =>
      pathSlug(m.nombre) === slug ||
      pathSlug(m.modelo) === slug ||
      pathSlug((m.marca || "") + " " + (m.modelo || "")) === slug
    );
    if (hit) return { route: "modelos", marcas: [hit.marcaId], q: hit.nombre, id: hit.id };
    return null;
  }

  function applyPathBoot() {
    const hashPath = (location.hash.slice(1) || "/").split("?")[0];
    if (hashPath && hashPath !== "/") return;
    const boot = bootFromPath();
    if (!boot || !boot.route) return;
    let hash = "#/" + boot.route;
    if (boot.route === "modelos") {
      const q = new URLSearchParams();
      if (boot.marcas) q.set("marca", [].concat(boot.marcas).join(","));
      if (boot.serie) q.set("serie", boot.serie);
      if (boot.q) q.set("q", boot.q);
      if (boot.id) q.set("id", boot.id);
      const qs = q.toString();
      hash = "#/modelos" + (qs ? "?" + qs : "");
    } else {
      hash = "#/" + boot.route;
    }
    history.replaceState(null, "", location.pathname + location.search + hash);
  }

  function isStaticLanding() {
    return document.body.hasAttribute("data-landing") || !!window.HC_STATIC_PAGE;
  }

  /* 22-dic-2026 (auditoría SEO, punto 1): en las 7 páginas SPA (portada, servicios, modelos, preguntas frecuentes,
     nosotros, contacto y recuperación de datos) el HTML trae un H1 estático con palabra clave dentro de .seo-pre,
     pero route() reemplaza #app y la vista pintaba otro H1. Guardamos ese H1 antes de pintar y, cuando la vista
     corresponde a la propia página, su H1 muestra el texto estático. Solo cambia el texto: se conserva la misma
     etiqueta <h1>, sus clases y estilos. Las páginas de modelo y de marca no se tocan. */
  const SEO_H1_ROUTES = {
    "/": "home",
    "/index.html": "home",
    "/servicios": "servicios",
    "/modelos": "modelos",
    "/preguntas-frecuentes": "ayuda",
    "/nosotros": "nosotros",
    "/contacto": "contacto",
    "/recuperacion-de-datos": "recuperacion"
  };
  const SEO_H1_PATH = decodeURIComponent(location.pathname).replace(/\/+$/, "") || "/";
  const SEO_H1_TEXT = (() => {
    if (!(SEO_H1_PATH in SEO_H1_ROUTES) || isStaticLanding()) return "";
    const h = app && app.querySelector(":scope > .seo-pre h1");
    return h ? h.textContent.replace(/\s+/g, " ").trim() : "";
  })();
  function keepStaticSeoH1(name) {
    if (!SEO_H1_TEXT || SEO_H1_ROUTES[SEO_H1_PATH] !== name) return;
    const hs = app.querySelectorAll("h1");
    if (hs.length !== 1) return;
    const h1 = hs[0];
    if (h1.textContent.replace(/\s+/g, " ").trim() !== SEO_H1_TEXT) h1.textContent = SEO_H1_TEXT;
    /* Las cabeceras internas (.phd h1.big) usan letra de hasta 220 px pensada para títulos cortos; con el texto
       SEO, más largo, se salía de la pantalla en escritorio. Se ajusta solo el tamaño (misma etiqueta y clases). */
    if (h1.matches(".phd h1.big") && !document.getElementById("seo-h1-fit")) {
      const st = document.createElement("style");
      st.id = "seo-h1-fit";
      st.textContent = "@media (min-width: 721px) { .phd h1.big.seo-h1-static { font-size: clamp(56px, 7.2vw, 104px); line-height: .98; } }";
      document.head.appendChild(st);
    }
    if (h1.matches(".phd h1.big")) h1.classList.add("seo-h1-static");
  }

  function route() {
    if (isStaticLanding()) {
      const raw = location.hash || "";
      const name = (raw.slice(1) || "").split("?")[0].split("/").filter(Boolean)[0];
      if (name && name !== "index.html") {
        location.replace("/" + raw);
        return;
      }
      document.body.dataset.route = document.body.getAttribute("data-landing") || "landing";
      closeMenu();
      reveal();
      bindHome();
      initBrandShop();
      initSvcPops();
      return;
    }
    applyPathBoot();
    const h = location.hash.slice(1) || "/";
    const [path] = h.split("?");
    const parts = path.split("/").filter(Boolean);
    let name = parts[0] || "home";
    if (name === "preguntas-frecuentes") {
      const rest = h.includes("?") ? "?" + h.split("?")[1] : "";
      history.replaceState(null, "", "#/ayuda" + rest);
      name = "ayuda";
    }
    if (REDIR.has(name)) {
      history.replaceState(null, "", "#/");
      name = "home";
    }
    const view = V[name] || V.notfound;
    document.body.dataset.route = V[name] ? name : "notfound";
    app.innerHTML = view();
    keepStaticSeoH1(name);
    view.after?.();
    if (firstRoute && BOOT_TITLE && window.HC_BOOT && window.HC_BOOT.route === name) {
      document.title = BOOT_TITLE;
    } else {
      document.title = TITLES[name] || "Hospital Celular";
      setMetaDesc(DESCS[name]);
    }
    firstRoute = false;
    $$(".nav a, .mnav a").forEach(a => {
      const path = (a.getAttribute("href") || "").split("?")[0];
      const on = name === "home"
        ? (path === "/" || path === "#/") && !a.hasAttribute("data-scroll")
        : path === "#/" + name || path === NAV_PATHS[name];
      a.classList.toggle("on", on);
    });
    closeMenu();
    window.scrollTo(0, 0);
    reveal();
    bindHome();
    applyHc06Proposal();
    // Analítica: vista de página virtual para GTM/GA4 (la SPA cambia de sección con #/...).
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "virtual_page_view", page_path: location.pathname + (location.hash || ""), page_title: document.title, hc_route: name });
  }

  /* La franja final del inicio lleva a Marcas; en las demás rutas conserva WhatsApp. */
  function syncFooterCotiza() {
    const a = $(".ft-cta-actions > a.btn:first-child");
    if (!a) return;
    if (!isStaticLanding() && document.body.dataset.route === "home") {
      a.setAttribute("href", "/modelos/");
      a.removeAttribute("target");
      a.removeAttribute("rel");
    } else {
      a.setAttribute("href", wa("Hola, quiero cotizar una reparación."));
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    }
  }

  function bindHome() {
    syncFooterCotiza();
    $("#cotizaForm")?.addEventListener("submit", e => {
      e.preventDefault();
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "form_cotiza", form_id: "cotizaForm" });
      location.assign("/modelos/");
    });
    initHero();
    initPosters();
  }

  // Analítica: clics en WhatsApp, llamada y correo (delegación; para disparadores de GTM).
  document.addEventListener("click", e => {
    const l = e.target.closest && e.target.closest("a[href]");
    if (!l) return;
    const h = l.getAttribute("href") || "";
    const ev = /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(h) ? "click_whatsapp" : /^tel:/i.test(h) ? "click_llamada" : /^mailto:/i.test(h) ? "click_email" : "";
    if (!ev) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: ev, link_url: h, link_text: (l.textContent || "").trim().slice(0, 100), page_path: location.pathname });
  }, true);

  const PENDING_SCROLL = "hc-pending-scroll";
  function runPendingScroll() {
    let id = null;
    try { id = sessionStorage.getItem(PENDING_SCROLL); } catch (err) {}
    if (!id) return;
    const h = (location.hash.slice(1) || "/").split("?")[0];
    if (!(h === "/" || h === "" || h === "home")) return;
    try { sessionStorage.removeItem(PENDING_SCROLL); } catch (err) {}
    if (id === "hc08" && window.matchMedia("(max-width: 860px)").matches && document.getElementById("paso-garantia")) id = "paso-garantia";
    const el = document.getElementById(id);
    if (!el) return;
    requestAnimationFrame(() => setTimeout(() => el.scrollIntoView({ behavior: "auto", block: "start" }), 60));
  }

  document.addEventListener("click", e => {
    const a = e.target.closest("[data-scroll]");
    if (!a) return;
    e.preventDefault();
    closeMenu();
    let id = a.getAttribute("data-scroll");
    if (id === "hc08" && window.matchMedia("(max-width: 860px)").matches && document.getElementById("paso-garantia")) {
      id = "paso-garantia";
    }
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
    const h = (location.hash.slice(1) || "/").split("?")[0];
    const onHome = h === "/" || h === "" || h === "home";
    const atRoot = location.pathname === "/" || location.pathname === "/index.html";
    if (onHome && atRoot && document.getElementById(id)) { go(); return; }
    /* v79: «¿Cómo funciona?» y «Garantía» viven en el inicio. Desde /modelos/, /servicios/, las páginas
       por marca, etc. se va al inicio y ahí se baja a la sección (antes solo se cerraba el menú). */
    try { sessionStorage.setItem(PENDING_SCROLL, id); } catch (err) {}
    if (atRoot && !isStaticLanding()) {
      location.hash = "#/";
      setTimeout(runPendingScroll, 120);
    } else {
      location.assign("/#/");
    }
  });

  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let heroTimer;

  function initHero() {
    const hero = $("#hc02");
    clearInterval(heroTimer);
    heroTimer = null;
    if (!hero || !hero.classList.contains("hero-v4")) return;
    const slides = HEROS;
    if (slides.length < 2) return; /* v67: un solo slide activo, sin rotación ni puntos. */
    let cur = 0, busy = false;
    const paintDots = n => {
      $$(".hero-dot", hero).forEach((d, i) => {
        d.classList.toggle("is-on", i === n);
        d.setAttribute("aria-current", i === n ? "true" : "false");
      });
    };
    const set = n => {
      if (n === cur || busy) return;
      const s = slides[(n + slides.length) % slides.length];
      busy = true;
      cur = (n + slides.length) % slides.length;
      hero.dataset.slide = s.id;
      $$(".hero-slide", hero).forEach(el => el.classList.toggle("is-on", el.getAttribute("data-id") === s.id));
      const num = $("#hNum"), name = $("#hName");
      if (num) num.textContent = String(cur + 1).padStart(2, "0");
      if (name) name.textContent = s.palabra;
      if (s.equipo) {
        const eq = $("#hEquipo"), sv = $("#hServ"), tm = $("#hTime");
        if (eq) eq.textContent = s.equipo;
        if (sv) sv.textContent = s.servicio;
        if (tm) tm.textContent = s.tiempo;
      }
      paintDots(cur);
      setTimeout(() => { busy = false; }, 480);
    };
    const play = () => {
      if (RM) return;
      clearInterval(heroTimer);
      heroTimer = setInterval(() => set(cur + 1), 4000);
    };
    hero.addEventListener("click", e => {
      const btn = e.target.closest("[data-i]");
      if (!btn) return;
      set(+btn.getAttribute("data-i"));
      play();
    });
    hero.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") clearInterval(heroTimer); });
    hero.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") play(); });
    let sx = null;
    hero.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener("touchend", e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 60) set(cur + (dx < 0 ? 1 : -1));
      sx = null;
    });
    play();
  }

  function initPosters() {
    const p = $("#posters"); if (!p) return;
    let down = false, sx = 0, sl = 0, moved = false;
    p.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = p.scrollLeft; p.classList.add("drag"); });
    window.addEventListener("pointerup", () => { down = false; p.classList.remove("drag"); });
    p.addEventListener("pointermove", e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) moved = true; p.scrollLeft = sl - dx; });
    p.addEventListener("click", e => { if (moved) { e.preventDefault(); moved = false; } }, true);
    if (RM) return;
    $$(".poster", p).forEach(c => {
      c.addEventListener("pointermove", e => {
        if (e.pointerType !== "mouse" || down) return;
        const r = c.getBoundingClientRect();
        c.style.setProperty("--rx", ((e.clientY - r.top) / r.height - .5) * -8 + "deg");
        c.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 10 + "deg");
      });
      c.addEventListener("pointerleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
    });
  }

  let io;
  function reveal() {
    io?.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".rv").forEach(el => io.observe(el));
    if (!RM) $$(".h2:not(.done)").forEach(h => {
      h.classList.add("done", "split");
      h.innerHTML = h.innerHTML.split(/(<br>)/).map(part => part === "<br>" ? part : part.split(" ").map(w => w ? `<span class="w"><span>${w}</span></span>` : "").join(" ")).join("");
      io.observe(h);
    });
  }

  const bar = document.createElement("div"); bar.className = "progress"; document.body.appendChild(bar);
  /* v60: la barra empieza llena arriba y se vacía al llegar al final */
  const updBar = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - innerHeight;
    const r = max > 0 ? Math.min(1, Math.max(0, h.scrollTop / max)) : 0;
    bar.style.transform = `scaleX(${1 - r})`;
  };
  window.addEventListener("scroll", updBar, { passive: true });
  window.addEventListener("resize", updBar);
  window.addEventListener("hashchange", () => setTimeout(updBar, 60));
  window.addEventListener("load", updBar);
  updBar();

  if (!RM && matchMedia("(pointer:fine)").matches) document.addEventListener("pointermove", e => {
    const b = e.target.closest(".btn-main");
    $$(".btn-main.mag").forEach(x => { if (x !== b) { x.classList.remove("mag"); x.style.translate = ""; } });
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.classList.add("mag");
    b.style.translate = `${(e.clientX - r.left - r.width / 2) * .18}px ${(e.clientY - r.top - r.height / 2) * .3}px`;
  });

  const hd = $("#hc01");
  window.addEventListener("scroll", () => { hd.classList.toggle("solid", scrollY > 40); }, { passive: true });

  const mnav = $("#mnav"), burger = $("#burger");
  const closeMenu = () => { mnav.classList.remove("open"); document.documentElement.classList.remove("mnav-lock"); burger.setAttribute("aria-expanded", "false"); };
  /* v79: el panel siempre muestra sus enlaces, sin importar el scroll de la página: se rellena si viniera vacío,
     arranca arriba (scrollTop 0), el foco no desplaza nada (preventScroll) y la página de atrás no se mueve. */
  const fillMenu = () => {
    if (mnav.querySelector(":scope > a:not(.logo)")) return;
    const row = mnav.querySelector(".m-row");
    $$(".hd .nav > a").forEach(a => mnav.insertBefore(a.cloneNode(true), row));
  };
  burger.addEventListener("click", () => {
    fillMenu();
    mnav.scrollTop = 0;
    mnav.classList.add("open");
    document.documentElement.classList.add("mnav-lock");
    burger.setAttribute("aria-expanded", "true");
    try { $("#mclose").focus({ preventScroll: true }); } catch (err) {}
  });
  $("#mclose").addEventListener("click", closeMenu);


  (function initThemeToggle() {
    const KEY = "hc-theme";
    const root = document.documentElement;
    const btn = document.getElementById("themeToggle");
    const meta = document.querySelector('meta[name="theme-color"]');
    const current = () => root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const apply = (theme, persist) => {
      const next = theme === "dark" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      root.style.colorScheme = next;
      if (persist) {
        try { localStorage.setItem(KEY, next); } catch (e) {}
      }
      if (btn) {
        const dark = next === "dark";
        btn.setAttribute("aria-pressed", dark ? "true" : "false");
        btn.setAttribute("aria-label", dark ? "Activar modo claro" : "Activar modo oscuro");
      }
      if (meta) meta.setAttribute("content", next === "dark" ? "#14151a" : "#ffffff");
    };
    apply(current(), false);
    btn?.addEventListener("click", () => apply(current() === "dark" ? "light" : "dark", true));
  })();

  /* 23-dic-2026 (velocidad móvil, punto 2): modelos.js (catálogo, ~732 KB sin comprimir) ya no viene en el HTML.
     app.js lo descarga bajo demanda:
     - al arrancar, solo si la vista inicial lo necesita: /modelos/, fichas de modelo (HC_BOOT con route "modelos"),
       catálogos de marca (#land-shop), un #/modelos en la URL o una ruta sin HC_BOOT que bootFromPath tendría que
       resolver buscando el modelo por su slug;
     - en portada y páginas informativas, la primera vez que se interactúa con el buscador del sitio (lupa, campo,
       «/» o Ctrl/Cmd+K) o al navegar por hash a una vista de modelos.
     Mientras carga, route() espera y vuelve a pintar cuando llega, así ninguna vista se pinta sin catálogo. */
  const MODELOS_SRC = (() => {
    const s = document.querySelector('script[src*="js/app.js"]');
    const src = s ? s.getAttribute("src") || "" : "";
    return (src ? src.replace(/js\/app\.js.*$/, "js/modelos.js") : "js/modelos.js") + "?v=94";
  })();
  let modelosPromesa = null;
  function cargarModelos() {
    if (window.HC_MODELOS) return Promise.resolve(true);
    if (modelosPromesa) return modelosPromesa;
    modelosPromesa = new Promise(resolve => {
      const s = document.createElement("script");
      s.src = MODELOS_SRC;
      s.async = true;
      s.onload = () => resolve(!!window.HC_MODELOS);
      s.onerror = () => { modelosPromesa = null; s.remove(); resolve(false); };
      document.head.appendChild(s);
    });
    return modelosPromesa;
  }
  const esHashModelos = () => /^#\/?modelos([\/?]|$)/.test(location.hash || "");
  function vistaNecesitaModelos() {
    if (window.HC_MODELOS) return false;
    if (document.getElementById("land-shop")) return true;
    if (window.HC_BOOT) return window.HC_BOOT.route === "modelos" || esHashModelos();
    if (esHashModelos()) return true;
    if (isStaticLanding()) return false;
    const p = decodeURIComponent(location.pathname).replace(/\/+$/, "") || "/";
    if (p === "/" || p === "/index.html" || p === "/404.html") return false;
    const boot = PATH_BOOT[p];
    if (boot) return boot.route === "modelos";
    return true;
  }
  let esperandoModelos = false;
  function routeTrasModelos() {
    if (vistaNecesitaModelos()) {
      if (esperandoModelos) return;
      esperandoModelos = true;
      cargarModelos().then(() => { esperandoModelos = false; route(); });
      return;
    }
    route();
  }
  function prepararModelosBuscador() {
    const pedir = () => { cargarModelos(); };
    const esBuscador = t => !!(t && t.closest && t.closest(".bq-btn, .bq"));
    document.addEventListener("pointerdown", e => { if (esBuscador(e.target)) pedir(); }, { capture: true, passive: true });
    document.addEventListener("click", e => { if (esBuscador(e.target)) pedir(); }, { capture: true, passive: true });
    document.addEventListener("focusin", e => { if (esBuscador(e.target)) pedir(); }, true);
    document.addEventListener("keydown", e => {
      const t = e.target, tag = t && t.tagName;
      const escribiendo = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable);
      if ((e.key === "/" && !escribiendo && !e.ctrlKey && !e.metaKey && !e.altKey) || ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K"))) pedir();
    }, true);
    if (/[?&]buscar=/.test(location.search)) pedir();
  }


  /* 30-dic-2026 (comandante): propuesta B. Cada tarjeta del catálogo tiene el botón verde de WhatsApp
     y «Cotizar con formulario», que abre un panel lateral (escritorio) u hoja inferior (móvil).
     El formulario arma un mensaje de WhatsApp con el modelo, los códigos, las reparaciones y los datos. */
  (function initCotDrawer() {
    const REPAIRS = [
      ["Pantalla", TAB_SVC_ICOS[0][2]],
      ["Batería (pila)", TAB_SVC_ICOS[1][2]],
      ["Cámara", TAB_SVC_ICOS[2][2]],
      ["Puerto de carga", TAB_SVC_ICOS[3][2]],
      ["Microsoldadura", TAB_SVC_ICOS[4][2]],
      ["Otro", `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>`]
    ];
    const tiles = REPAIRS.map(([n, ico]) => `<label class="hc-cot-tile"><input type="checkbox" name="reparacion" value="${esc(n)}"><span class="hc-cot-tile-in">${ico}<span>${esc(n)}</span></span></label>`).join("");
    const overlay = document.createElement("div");
    overlay.className = "hc-cot-overlay";
    overlay.id = "hcCotDrawer";
    overlay.hidden = true;
    overlay.innerHTML = `
      <div class="hc-cot-drawer" role="dialog" aria-modal="true" aria-labelledby="hcCotTitle" tabindex="-1">
        <header class="hc-cot-head">
          <div class="hc-cot-grab" aria-hidden="true"></div>
          <div class="hc-cot-headrow">
            <div>
              <div class="hc-cot-kicker">Hospital Celular</div>
              <h2 id="hcCotTitle">Formulario de cotización</h2>
              <p class="hc-cot-sub">Indica qué necesita tu equipo.</p>
            </div>
            <button type="button" class="hc-cot-x" aria-label="Cerrar formulario"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
          </div>
          <div class="hc-cot-device"><img alt="" width="48" height="48"><div><strong class="hc-cot-model"></strong><span class="hc-cot-codes"></span></div></div>
        </header>
        <form class="hc-cot-form" novalidate>
          <div class="hc-cot-body">
            <fieldset class="hc-cot-repairs">
              <legend>¿Qué reparación necesitas? <span class="hc-cot-req" aria-hidden="true">*</span></legend>
              <p class="hc-cot-help" id="hcCotHelp">Puedes elegir una o varias opciones.</p>
              <div class="hc-cot-tiles">${tiles}</div>
            </fieldset>
            <div class="hc-cot-other" hidden>
              <label for="hcCotOtro">Describe la reparación <span class="hc-cot-req" aria-hidden="true">*</span></label>
              <input type="text" id="hcCotOtro" name="otro" maxlength="120" placeholder="Ejemplo: no se escucha el audio">
            </div>
            <div class="hc-cot-two hc-cot-prefilled">
              <div><label for="hcCotModelo">Modelo</label><input type="text" id="hcCotModelo" readonly></div>
              <div class="hc-cot-codes-field"><label for="hcCotCodigos">Códigos de modelo</label><input type="text" id="hcCotCodigos" readonly></div>
            </div>
            <hr class="hc-cot-div">
            <h3 class="hc-cot-h3">Tus datos</h3>
            <div class="hc-cot-two">
              <div><label for="hcCotNombre">Nombre <span class="hc-cot-req" aria-hidden="true">*</span></label><input type="text" id="hcCotNombre" name="nombre" autocomplete="name" maxlength="100" placeholder="Tu nombre" required></div>
              <div><label for="hcCotTel">Teléfono <span class="hc-cot-req" aria-hidden="true">*</span></label><input type="tel" id="hcCotTel" name="telefono" autocomplete="tel" inputmode="tel" maxlength="20" placeholder="10 dígitos" required></div>
            </div>
            <div class="hc-cot-comment">
              <label for="hcCotComentario">Comentario <small>(opcional)</small></label>
              <textarea id="hcCotComentario" name="comentario" rows="2" maxlength="1000" placeholder="Cuéntanos cualquier detalle adicional"></textarea>
            </div>
            <p class="hc-cot-error" id="hcCotError" role="alert"></p>
          </div>
          <footer class="hc-cot-foot">
            <button type="submit" class="btn btn-main hc-cot-submit">${WA_ICO} Continuar en WhatsApp</button>
            <p class="hc-cot-note">Se abrirá WhatsApp con tu mensaje listo. Revísalo y envíalo desde ahí.</p>
          </footer>
        </form>
      </div>`;
    document.body.appendChild(overlay);

    const drawer = $(".hc-cot-drawer", overlay);
    const form = $(".hc-cot-form", overlay);
    const err = $("#hcCotError", overlay);
    const otherBox = $(".hc-cot-other", overlay);
    let opener = null;
    let current = { modelo: "", codigos: "" };
    let locked = null;

    const focusables = () => [...drawer.querySelectorAll('button, [href], input:not([type=hidden]), textarea, select, [tabindex]:not([tabindex="-1"])')]
      .filter(el => !el.disabled && el.getClientRects().length && !(el.tagName === "INPUT" && el.readOnly));

    function lockScroll() {
      if (locked) return;
      const b = document.body, h = document.documentElement;
      locked = { bo: b.style.overflow, ho: h.style.overflow, pr: b.style.paddingRight };
      const gap = window.innerWidth - h.clientWidth;
      b.style.overflow = "hidden";
      h.style.overflow = "hidden";
      if (gap > 0) b.style.paddingRight = gap + "px";
    }
    function unlockScroll() {
      if (!locked) return;
      document.body.style.overflow = locked.bo;
      document.documentElement.style.overflow = locked.ho;
      document.body.style.paddingRight = locked.pr;
      locked = null;
    }
    function syncOther() {
      const other = [...form.querySelectorAll('input[name="reparacion"]:checked')].some(i => i.value === "Otro");
      otherBox.hidden = !other;
      if (!other) $("#hcCotOtro", overlay).removeAttribute("aria-invalid");
    }
    function openDrawer(btn) {
      const card = btn.closest(".mod-card");
      const modelo = btn.dataset.modelo || (card && card.querySelector(".mod-card-name") ? card.querySelector(".mod-card-name").textContent : "").trim();
      const codigos = (btn.dataset.codigos || "").trim();
      const img = card ? card.querySelector(".mod-card-media img") : null;
      current = { modelo, codigos };
      form.reset();
      err.textContent = "";
      form.querySelectorAll("[aria-invalid]").forEach(el => el.removeAttribute("aria-invalid"));
      $(".hc-cot-repairs", overlay).removeAttribute("aria-invalid");
      syncOther();
      $(".hc-cot-model", overlay).textContent = modelo;
      const codesEl = $(".hc-cot-codes", overlay);
      codesEl.textContent = codigos ? "Modelos: " + codigos : "";
      codesEl.hidden = !codigos;
      $("#hcCotModelo", overlay).value = modelo;
      $("#hcCotCodigos", overlay).value = codigos;
      $(".hc-cot-codes-field", overlay).hidden = !codigos;
      const dimg = $(".hc-cot-device img", overlay);
      if (img && img.getAttribute("src")) { dimg.src = img.getAttribute("src"); dimg.hidden = false; }
      else dimg.hidden = true;
      opener = btn;
      overlay.hidden = false;
      lockScroll();
      $(".hc-cot-body", overlay).scrollTop = 0;
      requestAnimationFrame(() => $(".hc-cot-x", overlay).focus({ preventScroll: true }));
    }
    function closeDrawer() {
      if (overlay.hidden) return;
      overlay.hidden = true;
      unlockScroll();
      if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
      opener = null;
    }
    function fail(msg, target) {
      err.textContent = msg;
      if (target) {
        target.setAttribute("aria-invalid", "true");
        target.focus({ preventScroll: false });
      }
    }

    document.addEventListener("click", e => {
      const btn = e.target.closest && e.target.closest(".hc-form-open");
      if (btn) { e.preventDefault(); openDrawer(btn); return; }
      if (!overlay.hidden && e.target === overlay) closeDrawer();
    });
    $(".hc-cot-x", overlay).addEventListener("click", closeDrawer);
    form.addEventListener("change", e => {
      if (e.target.name === "reparacion") {
        syncOther();
        err.textContent = "";
        $(".hc-cot-repairs", overlay).removeAttribute("aria-invalid");
      }
    });
    form.addEventListener("input", e => {
      if (e.target.getAttribute && e.target.getAttribute("aria-invalid")) e.target.removeAttribute("aria-invalid");
      if (err.textContent) err.textContent = "";
    });
    document.addEventListener("keydown", e => {
      if (overlay.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeDrawer(); return; }
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (!drawer.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && (document.activeElement === first || document.activeElement === drawer)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }, true);

    form.addEventListener("submit", e => {
      e.preventDefault();
      form.querySelectorAll("[aria-invalid]").forEach(el => el.removeAttribute("aria-invalid"));
      const reps = [...form.querySelectorAll('input[name="reparacion"]:checked')].map(i => i.value);
      const otro = $("#hcCotOtro", overlay).value.trim();
      const nombre = $("#hcCotNombre", overlay).value.trim();
      const tel = $("#hcCotTel", overlay).value.trim();
      const comentario = $("#hcCotComentario", overlay).value.trim();
      if (!reps.length) return fail("Elige al menos una reparación.", $(".hc-cot-repairs input", overlay));
      if (reps.includes("Otro") && !otro) return fail("Cuéntanos brevemente qué otra reparación necesitas.", $("#hcCotOtro", overlay));
      if (!nombre) return fail("Escribe tu nombre.", $("#hcCotNombre", overlay));
      const digits = tel.replace(/\D/g, "");
      if (!digits) return fail("Escribe tu teléfono para poder contactarte.", $("#hcCotTel", overlay));
      if (!/^(52)?\d{10}$/.test(digits)) return fail("Revisa tu teléfono: debe tener 10 dígitos.", $("#hcCotTel", overlay));
      err.textContent = "";
      const reparaciones = reps.map(r => r === "Otro" ? "Otro: " + otro : r).join(", ");
      const lines = [
        "Hola, quiero cotizar una reparación.",
        "Equipo: " + current.modelo
      ];
      if (current.codigos) lines.push("Modelos: " + current.codigos);
      lines.push("Reparación: " + reparaciones, "Nombre: " + nombre, "Teléfono: " + tel);
      if (comentario) lines.push("Comentario: " + comentario);
      const url = wa(lines.join("\n"));
      const mobile = window.matchMedia("(max-width: 860px), (pointer: coarse)").matches;
      if (mobile) {
        window.location.href = url;
      } else {
        const w = window.open(url, "_blank");
        if (w) { try { w.opener = null; } catch (x) {} }
        else window.location.href = url;
      }
    });
  })();

  window.addEventListener("hashchange", routeTrasModelos);
  prepararModelosBuscador();
  initSvcPops();
  if (vistaNecesitaModelos()) {
    cargarModelos().then(() => { route(); runPendingScroll(); });
  } else {
    route();
    runPendingScroll();
  }
})();
