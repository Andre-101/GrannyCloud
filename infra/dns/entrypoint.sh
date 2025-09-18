#!/bin/sh
set -eu

# Requeridas
: "${GC_DNS_DOMAIN:?Define GC_DNS_DOMAIN en .env (p.ej. grannycloud.com)}"
: "${GC_DNS_A_RECORD:?Define GC_DNS_A_RECORD en .env (IP LAN del host)}"

# Opcional (por si no lo pones en .env)
# GC_DNS_UPSTREAMS="${GC_DNS_UPSTREAMS:-1.1.1.1}"

# Normaliza separadores (coma/espacio -> newline) y arma líneas 'server='
UPSTREAM_LINES="$(printf '%s\n' "$GC_DNS_UPSTREAMS" \
  | tr ',' '\n' \
  | tr -s '[:space:]' '\n' \
  | sed '/^$/d' \
  | sed 's/^/server=/' \
)"

export GC_DNS_DOMAIN GC_DNS_A_RECORD

# Render base con envsubst
TMP_FILE="/etc/dnsmasq.d/grannycloud.conf"
envsubst < /etc/dnsmasq.d/dnsmasq.conf.tmpl > "$TMP_FILE"

# Inserta las líneas de upstreams en el marcador
# Nota: usamos '|' como separador de sed para evitar chocar con '/' en IPs
UPSTREAM_ESCAPED="$(printf '%s\n' "$UPSTREAM_LINES" | sed ':a;N;$!ba;s/\n/\\n/g')"
sed -i "s|#UPSTREAMS|$UPSTREAM_ESCAPED|" "$TMP_FILE"

echo "== Rendered dnsmasq config =="
cat "$TMP_FILE"
echo "============================="

# Limpia PID viejo y arranca dnsmasq en primer plano
rm -f /var/run/dnsmasq/dnsmasq.pid || true
exec dnsmasq -k --conf-file="$TMP_FILE"
