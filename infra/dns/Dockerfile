FROM alpine:3.20

RUN apk add --no-cache dnsmasq gettext

WORKDIR /etc/dnsmasq.d
COPY dnsmasq.conf.tmpl /etc/dnsmasq.d/dnsmasq.conf.tmpl
COPY entrypoint.sh /entrypoint.sh

EXPOSE 53/udp 53/tcp
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD nslookup ${GC_DNS_DOMAIN:-grannycloud.com} 127.0.0.1 >/dev/null 2>&1 || exit 1

ENTRYPOINT ["/entrypoint.sh"]
