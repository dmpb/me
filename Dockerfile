# syntax=docker/dockerfile:1

# --- Dependencias -----------------------------------------------------------
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json .nuxtrc ./
RUN npm ci

# --- Desarrollo (usado por docker compose) ----------------------------------
FROM deps AS dev
ENV HOST=0.0.0.0 PORT=3000
EXPOSE 3000
CMD ["npm", "run", "dev"]

# --- Build estático ---------------------------------------------------------
FROM deps AS build
COPY . .
RUN npm run generate

# --- Producción: nginx sirviendo el sitio en /me/ ----------------------------
FROM nginx:1.27-alpine AS prod
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/.output/public /usr/share/nginx/html/me
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/me/ >/dev/null || exit 1
