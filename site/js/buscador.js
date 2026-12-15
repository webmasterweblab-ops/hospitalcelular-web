/* Hospital Celular — buscador del sitio (sin servidor).
   Carga /buscador-indice.json la primera vez que se abre y filtra en el navegador.
   Atajos: lupa del encabezado o del menú móvil, «/» o Ctrl/Cmd+K.
   Teclado: ↑ ↓ para moverse, Enter para abrir, Esc para cerrar.
   Enlace directo: /?buscar=palabra */
(function () {
  "use strict";
  var B = window.HCBuscador;
  if (!B) return;
  var IDX_URL = "/buscador-indice.json?v=1";
  var idx = null, cargando = null, box = null, inp = null, lista = null, estado = null, prev = null, btns = [];

  function cargar() {
    if (idx) return Promise.resolve(idx);
    if (cargando) return cargando;
    cargando = fetch(IDX_URL, { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error(String(r.status));
      return r.json();
    }).then(function (d) {
      d.forEach(function (it) { it._n = B.norm(it.n); it._d = B.norm(it.d); it._k = B.norm(it.k); });
      idx = d;
      return d;
    }).catch(function (e) { cargando = null; throw e; });
    return cargando;
  }
  function pinta(q) {
    var r = B.preparar(idx, q);
    if (r.vacio) {
      lista.innerHTML = '<li class="bq__hint" role="presentation">Prueba con:</li>' + B.SUGERENCIAS.map(function (s) {
        return '<li role="presentation"><button type="button" class="bq__chip" data-q="' + B.esc(s) + '">' + B.esc(s) + "</button></li>";
      }).join("");
      estado.textContent = "";
      inp.removeAttribute("aria-activedescendant");
      return;
    }
    var tot = r.total, mostrar = r.items;
    if (!tot) {
      lista.innerHTML = '<li class="bq__vacio" role="presentation">No encontramos resultados para «' + B.esc(q.trim()) + "». Revisa la ortografía o prueba con otra palabra.</li>";
      estado.textContent = "Sin resultados";
      inp.removeAttribute("aria-activedescendant");
      return;
    }
    lista.innerHTML = mostrar.map(function (it, i) {
      var img = it.i
        ? '<span class="bq__img"><img src="' + B.esc(it.i) + '" alt="" width="52" height="52" loading="lazy"></span>'
        : '<span class="bq__img bq__img--t" aria-hidden="true">' + B.esc((it.t || "?").charAt(0)) + "</span>";
      return '<li role="presentation"><a class="bq__it' + (i === 0 ? " is-sel" : "") + '" role="option" id="bq-o' + i + '" aria-selected="' + (i === 0) + '" href="' + B.esc(it.u) + '">' +
        img +
        '<span class="bq__tx"><span class="bq__t">' + B.resaltar(it.n, q) + '</span><span class="bq__d">' + B.resaltar(it.d || "", q) + "</span></span>" +
        '<span class="bq__tp">' + B.esc(it.t || "") + "</span></a></li>";
    }).join("") + (tot > B.LIMITE ? '<li class="bq__mas" role="presentation">Mostrando ' + B.LIMITE + " de " + tot + ". Escribe más palabras para afinar.</li>" : "");
    estado.textContent = tot + (tot === 1 ? " resultado" : " resultados");
    inp.setAttribute("aria-activedescendant", "bq-o0");
  }
  function mover(d) {
    var its = lista.querySelectorAll(".bq__it");
    if (!its.length) return;
    var sel = -1;
    [].forEach.call(its, function (a, i) { if (a.classList.contains("is-sel")) sel = i; });
    sel = (sel + d + its.length) % its.length;
    [].forEach.call(its, function (a, i) {
      a.classList.toggle("is-sel", i === sel);
      a.setAttribute("aria-selected", i === sel ? "true" : "false");
    });
    its[sel].scrollIntoView({ block: "nearest" });
    inp.setAttribute("aria-activedescendant", "bq-o" + sel);
  }
  function crear() {
    box = document.createElement("div");
    box.className = "bq";
    box.hidden = true;
    box.innerHTML = '<div class="bq__bg" data-cerrar></div><div class="bq__panel" role="dialog" aria-modal="true" aria-label="Buscar en el sitio">' +
      '<form class="bq__form" role="search" action="/modelos/">' +
      '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
      '<input type="search" class="bq__inp" placeholder="Buscar marca, modelo o pantalla…" aria-label="Buscar en el sitio" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" role="combobox" aria-expanded="true" aria-controls="bq-lista" aria-autocomplete="list">' +
      '<button type="button" class="bq__x" data-cerrar aria-label="Cerrar búsqueda"><span class="bq__x-esc">Esc</span><span class="bq__x-ico" aria-hidden="true">×</span></button></form>' +
      '<ul class="bq__lista" id="bq-lista" role="listbox" aria-label="Resultados"></ul><p class="bq__estado" role="status" aria-live="polite"></p></div>';
    document.body.appendChild(box);
    inp = box.querySelector(".bq__inp");
    lista = box.querySelector(".bq__lista");
    estado = box.querySelector(".bq__estado");
    box.addEventListener("click", function (e) {
      if (e.target.closest("[data-cerrar]")) { cerrar(); return; }
      var c = e.target.closest(".bq__chip");
      if (c) { inp.value = c.getAttribute("data-q"); inp.dispatchEvent(new Event("input")); inp.focus(); }
    });
    box.querySelector(".bq__form").addEventListener("submit", function (e) { e.preventDefault(); });
    inp.addEventListener("input", function () {
      var q = inp.value;
      cargar().then(function () { pinta(q); }).catch(function () {
        lista.innerHTML = '<li class="bq__vacio" role="presentation">No se pudo cargar el buscador. Recarga la página e inténtalo de nuevo.</li>';
        estado.textContent = "";
      });
    });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); mover(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); mover(-1); }
      else if (e.key === "Enter") {
        var a = lista.querySelector(".bq__it.is-sel");
        if (a) { e.preventDefault(); location.href = a.getAttribute("href"); }
      }
    });
    box.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); cerrar(); }
      else if (e.key === "Tab") {
        var f = [].slice.call(box.querySelectorAll("input,button,a[href]")).filter(function (x) { return x.offsetParent !== null; });
        if (!f.length) return;
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
  }
  function cerrarMenu() {
    var nav = document.getElementById("mnav");
    if (nav && nav.classList.contains("open")) {
      var x = document.getElementById("mclose");
      if (x) x.click();
    }
    var filtro = document.querySelector("#mod-filter-bg.is-open");
    if (filtro) filtro.click();
  }
  function setExpanded(on) {
    btns.forEach(function (b) { b.setAttribute("aria-expanded", on ? "true" : "false"); });
  }
  function abrir() {
    if (!box) crear();
    cerrarMenu();
    prev = document.activeElement;
    box.hidden = false;
    void box.offsetWidth;
    box.classList.add("is-open");
    document.documentElement.classList.add("bq-lock");
    setExpanded(true);
    inp.focus();
    cargar().then(function () { pinta(inp.value); }).catch(function () {});
  }
  function cerrar() {
    if (!box || box.hidden) return;
    box.classList.remove("is-open");
    document.documentElement.classList.remove("bq-lock");
    setExpanded(false);
    setTimeout(function () { if (!box.classList.contains("is-open")) box.hidden = true; }, 200);
    if (prev && prev.focus) prev.focus();
  }
  function init() {
    btns = [].slice.call(document.querySelectorAll(".bq-btn"));
    btns.forEach(function (btn) {
      btn.setAttribute("aria-haspopup", "dialog");
      btn.setAttribute("aria-expanded", "false");
      btn.addEventListener("click", function (e) { e.preventDefault(); abrir(); });
      btn.addEventListener("pointerenter", function () { cargar().catch(function () {}); }, { once: true });
    });
    document.addEventListener("keydown", function (e) {
      var t = e.target, tag = t && t.tagName;
      var escribiendo = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable);
      if ((e.key === "/" && !escribiendo && !e.ctrlKey && !e.metaKey && !e.altKey) || ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K"))) {
        e.preventDefault();
        abrir();
      }
    });
    var m = /[?&]buscar=([^&]*)/.exec(location.search);
    if (m) {
      abrir();
      try { inp.value = decodeURIComponent(String(m[1]).replace(/\+/g, " ")); } catch (e) { inp.value = ""; }
      inp.dispatchEvent(new Event("input"));
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
