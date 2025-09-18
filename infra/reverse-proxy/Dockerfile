# Etapa 1: build de la app (Vite) dentro del contenedor
FROM node:20-alpine AS build
WORKDIR /app

# 1) Copiamos manifiestos para aprovechar la cache
COPY apps/package*.json ./

# 2) Instalamos SIEMPRE devDependencies (donde está vite)
#    - si hay lockfile usa ci; si no, usa install
#    - forzamos include=dev por si algún .npmrc pone production=true
RUN if [ -f package-lock.json ]; then \
      npm ci --include=dev; \
    else \
      npm install --include=dev; \
    fi

# 3) Código fuente
COPY apps/ ./

# 4) Build usando el vite local
RUN npx vite build

# Etapa 2: Nginx sirviendo estáticos
FROM nginx:alpine
COPY infra/reverse-proxy/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80

# (opcional) salud simple
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://localhost/ >/dev/null 2>&1 || exit 1
