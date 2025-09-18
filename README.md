# GrannyCloud – Frontend + DNS Privado

Este proyecto levanta dos servicios con Docker:

* **Web**: la aplicación frontend de GrannyCloud, construida con React/Vite y servida con Nginx.
* **DNS**: un servidor `dnsmasq` que resuelve un dominio privado (ej. `grannycloud.com`) hacia la IP LAN del host donde corre la app. El resto de consultas se reenvían a DNS públicos como Cloudflare o Google.

De esta forma puedes abrir `http://www.grannycloud.com` en tu red local en lugar de depender de `localhost:8080`.

---

## ⚙️ Configuración con `.env`

El archivo `.env` en la raíz del proyecto controla los valores principales:

```dotenv
# Dominio local que quieres usar
GC_DNS_DOMAIN=grannycloud.com

# IP LAN del host donde corre Docker (ejemplo: 192.168.1.101)
GC_DNS_A_RECORD=192.168.1.101

# DNS de salida para el resto de consultas
GC_DNS_UPSTREAMS=1.1.1.1,8.8.8.8
```

* **GC\_DNS\_DOMAIN** → dominio que resolverá tu DNS privado.
* **GC\_DNS\_A\_RECORD** → IP local del host. Cámbiala cuando tu red te asigne otra dirección.
* **GC\_DNS\_UPSTREAMS** → servidores DNS reales a los que se reenviarán las consultas que no sean tu dominio.

---

## ▶️ Levantar los contenedores

1. Construir y arrancar:

   ```bash
   docker compose build --no-cache
   docker compose up -d
   ```

   Para construir y arrancar nuevamente:

   ```bash
   docker compose down
   docker compose build --no-cache
   docker compose up -d
   ```

2. Configura tus dispositivos (o el router) para usar como **DNS primario la IP LAN de tu host** (donde corre Docker).

3. Abre en el navegador:

   ```
   http://www.grannycloud.com
   ```

---

## 🔎 Verificación rápida

* Comprobar que tu dominio se resuelve:

  ```bash
  nslookup www.grannycloud.com
  ```

  Debe devolver la IP definida en `GC_DNS_A_RECORD`.

* Abrir en el navegador y ver la app de GrannyCloud funcionando.

