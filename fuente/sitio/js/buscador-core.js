/* Hospital Celular — lógica del buscador (sin DOM).
   Ignora acentos y mayúsculas. Como máximo 10 resultados. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HCBuscador = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var LIMITE = 10;
  var SUGERENCIAS = ["iPhone", "Samsung", "pantalla", "Motorola", "Xiaomi", "Galaxy"];

  function norm(s) {
    s = String(s || "").toLowerCase();
    try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) {}
    return s.replace(/[^a-z0-9ñ\s.\-]/g, " ").replace(/\s+/g, " ").trim();
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function campos(it) {
    if (!it._n) {
      it._n = norm(it.n);
      it._d = norm(it.d);
      it._k = norm(it.k);
    }
    return it;
  }
  function puntos(it, w) {
    var n = it._n, d = it._d, k = it._k, s = 0;
    if (n.indexOf(w) === 0) s = 100;
    else if ((" " + n).indexOf(" " + w) > -1) s = 80;
    else if (n.indexOf(w) > -1) s = 60;
    else if (d.indexOf(w) > -1) s = 25;
    else if (k.indexOf(w) > -1) s = 8;
    return s;
  }
  function buscar(idx, q) {
    var t = norm(q).split(" ").filter(Boolean);
    if (!t.length || !idx) return [];
    var qn = t.join(" ");
    var out = [];
    for (var i = 0; i < idx.length; i++) {
      var it = campos(idx[i]);
      var sc = 0, ok = true;
      for (var w = 0; w < t.length; w++) {
        var s = puntos(it, t[w]);
        if (!s) { ok = false; break; }
        sc += s;
      }
      if (!ok) continue;
      if (it.t === "Modelo") sc += 6;
      else if (it.t === "Pantalla") sc += 5;
      else if (it.t === "Marca") sc += 4;
      if (it._n === qn) sc += 40;
      out.push({ it: it, sc: sc });
    }
    out.sort(function (a, b) { return b.sc - a.sc || a.it._n.localeCompare(b.it._n); });
    return out.map(function (o) { return o.it; });
  }
  function preparar(idx, q) {
    if (!norm(q)) return { vacio: true, items: [], total: 0 };
    var all = buscar(idx, q);
    return { vacio: false, items: all.slice(0, LIMITE), total: all.length };
  }
  function resaltar(txt, q) {
    var words = norm(q).split(" ").filter(function (x) { return x.length > 1; });
    var raw = String(txt == null ? "" : txt);
    if (!words.length) return esc(raw);
    var base = "";
    for (var i = 0; i < raw.length; i++) {
      var f = raw[i].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      if (f.length !== 1) return esc(raw);
      base += f;
    }
    var mk = new Array(raw.length);
    for (var j = 0; j < raw.length; j++) mk[j] = "0";
    words.forEach(function (w) {
      var p = 0;
      while ((p = base.indexOf(w, p)) > -1) {
        for (var k = p; k < p + w.length && k < mk.length; k++) mk[k] = "1";
        p += w.length;
      }
    });
    var h = "", ab = false;
    for (var n = 0; n < raw.length; n++) {
      var on = mk[n] === "1";
      if (on && !ab) { h += "<mark>"; ab = true; }
      else if (!on && ab) { h += "</mark>"; ab = false; }
      h += esc(raw[n]);
    }
    return h + (ab ? "</mark>" : "");
  }
  return { LIMITE: LIMITE, SUGERENCIAS: SUGERENCIAS, norm: norm, esc: esc, buscar: buscar, preparar: preparar, resaltar: resaltar };
});
