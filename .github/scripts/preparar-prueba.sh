#!/usr/bin/env bash
# Genera la versión de PRUEBA (noindex) a partir de site/ en la carpeta indicada ($1).
# No modifica site/. Uso: bash .github/scripts/preparar-prueba.sh salida-prueba
set -euo pipefail
OUT="${1:?carpeta de salida}"
test -f site/index.html || { echo "No existe site/index.html"; exit 1; }
test -f site/.htaccess  || { echo "No existe site/.htaccess"; exit 1; }
grep -q 'GTM-WXGPKQRD' site/index.html || { echo "site/index.html no trae GTM-WXGPKQRD"; exit 1; }
rm -rf "$OUT"; mkdir -p "$OUT"
cp -a site/. "$OUT"/
rm -f "$OUT/vercel.json"

# 1) meta robots noindex en todas las páginas HTML
find "$OUT" -name '*.html' -print0 | xargs -0 perl -0pi -e '
  s{<meta\s+name="robots"[^>]*>}{}gi;
  s{<head([^>]*)>}{<head$1>\n<meta name="robots" content="noindex, nofollow">}i;'

# 2) robots.txt que bloquea todo
printf 'User-agent: *\nDisallow: /\n' > "$OUT/robots.txt"

# 3) .htaccess: cabecera X-Robots-Tag + bloquear .git (la carpeta se despliega con git)
{
  echo '# === PRUEBA (prueba.hospitalcelular.net): no indexar ==='
  echo '<IfModule mod_headers.c>'
  echo '  Header always set X-Robots-Tag "noindex, nofollow"'
  echo '</IfModule>'
  echo 'RedirectMatch 404 /\.git'
  echo '<IfModule mod_rewrite.c>'
  echo '  RewriteEngine On'
  echo '  # Si alguien entra por hospitalcelular.net/prueba/, mandarlo al subdominio'
  echo '  RewriteCond %{HTTP_HOST} !^prueba\.hospitalcelular\.net$ [NC]'
  echo '  RewriteRule ^(.*)$ https://prueba.hospitalcelular.net/$1 [R=302,L]'
  echo '</IfModule>'
  echo ''
  cat site/.htaccess
} > "$OUT/.htaccess"
echo "prueba-$(date -u +%Y%m%dT%H%M%SZ) ${GITHUB_SHA:-local}" > "$OUT/version-prueba.txt"

# Verificaciones
total=$(find "$OUT" -name '*.html' | wc -l)
conno=$(grep -rl 'name="robots" content="noindex' "$OUT" --include='*.html' | wc -l)
[ "$total" = "$conno" ] || { echo "Faltan noindex: $conno de $total"; exit 1; }
grep -q 'GTM-WXGPKQRD' "$OUT/index.html" || { echo "Sin GTM"; exit 1; }
test ! -f "$OUT/vercel.json"
echo "Prueba lista: $(find "$OUT" -type f | wc -l) archivos, $total HTML con noindex"
