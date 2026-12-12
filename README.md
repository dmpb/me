# Portfolio – Daniel Ponce

Sitio personal construido con Nuxt 4 y Nuxt Content para presentar proyectos y experiencia.
Publicado en https://dmpb.github.io/me/.

## Requisitos

- Node.js 22 (ver `.nvmrc`), o Docker

## Desarrollo local

```bash
npm install
npm run dev        # http://localhost:3000/me/
```

## Con Docker

```bash
# Desarrollo con recarga en caliente
docker compose up dev                    # http://localhost:3000/me/

# Build de producción servido por nginx (igual que GitHub Pages)
docker compose --profile prod up --build prod   # http://localhost:8080/me/
```

## Comandos

```bash
npm run dev        # servidor de desarrollo
npm test           # tests (Vitest + @nuxt/test-utils)
npm run generate   # sitio estático en .output/public
npm run start      # previsualizar el build
```

## Contenido

Los proyectos se cargan desde `content/projects/*.md` con Nuxt Content.
Cada archivo define `title`, `description`, `image` y `slug`.

## Estructura

- `app/pages/` rutas y vistas
- `app/layouts/` layout global
- `app/components/` componentes reutilizables
- `app/composables/` lógica compartida (tema claro/oscuro)
- `app/assets/css/` estilos globales (Tailwind 4)
- `content/` markdown de proyectos
- `public/` imágenes y archivos estáticos
- `docker/` configuración de nginx
- `.claude/skills/portfolio-design/` sistema de diseño del sitio

## Deploy

El deploy es automático. Cada push a `main` ejecuta los tests, genera el sitio y lo publica
en la rama `gh-pages` (`.github/workflows/deploy.yml`). Los pull requests ejecutan tests y
build (`.github/workflows/ci.yml`).

La base pública (`/me/`) se define en `nuxt.config.ts` con `app.baseURL`.
