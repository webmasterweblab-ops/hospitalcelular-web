/** Arma el índice del buscador a partir de marcas, modelos y páginas de pantalla. */
const PROHIBIDO = /express|sin costo|mismo d[ií]a/i;

export function absImg(p) {
  const s = String(p || "").trim();
  if (!s) return "";
  if (/^https?:/i.test(s)) return s;
  return s.startsWith("/") ? s : `/${s}`;
}

function fila(it, t) {
  const row = {
    n: String(it.n || "").replace(/\s+/g, " ").trim(),
    d: String(it.d || "").replace(/\s+/g, " ").trim(),
    k: String(it.k || "").replace(/\s+/g, " ").trim(),
    u: String(it.u || ""),
    i: absImg(it.i),
    t,
  };
  for (const campo of ["n", "d", "k"]) {
    if (PROHIBIDO.test(row[campo])) throw new Error(`Texto no permitido en el índice (${t}): ${row.n}`);
  }
  if (!row.n || !row.u.startsWith("/")) throw new Error(`Entrada inválida en el índice: ${row.n || t}`);
  return row;
}

export function crearIndice({ pantallas = [], marcas = [], modelos = [] } = {}) {
  return [
    ...pantallas.map(it => fila(it, "Pantalla")),
    ...marcas.map(it => fila(it, "Marca")),
    ...modelos.map(it => fila(it, "Modelo")),
  ];
}
