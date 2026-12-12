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

Todo el contenido vive en `content/` y se tipa en `content.config.ts`. Para actualizar el
sitio solo hay que editar estos archivos:

| Archivo                     | Qué contiene                                                     |
|-----------------------------|------------------------------------------------------------------|
| `content/profile.yml`       | Nombre, rol, resumen, contacto, clientes, logros y formación     |
| `content/experience/*.yml`  | Un archivo por empleo (`start`/`end` en `AAAA-MM`, sin `end` = actual) |
| `content/skills/*.yml`      | Un archivo por grupo de conocimientos (`order` define el orden)  |
| `content/certificates/*.yml`| Un archivo por certificado (imagen en `public/certificates/`)    |
| `content/projects/*.md`     | Un archivo por proyecto: frontmatter + caso de estudio en Markdown |
| `content/en/**`             | La versión en inglés de todo lo anterior (salvo certificados), con los mismos nombres de archivo |

Frontmatter de un proyecto: `title`, `description`, `slug`, `order`, `featured` (aparece en
la página de inicio), `archived` (práctica de estudio: sin página propia), `area`, `role`,
`year`, `outcome`, `stack`, `image` (en `public/projects/`), `demo` y `repo` (opcionales).

El sitio está en español (`/`) y en inglés (`/en/`). Los textos de la interfaz están en
`i18n/locales/`. La página `/cv` genera el CV imprimible a partir de este mismo contenido.
Un workflow semanal (`.github/workflows/links.yml`) revisa que los enlaces sigan vivos.

## Estructura

- `app/pages/` rutas y vistas
- `app/layouts/` layout global
- `app/components/` componentes reutilizables
- `app/composables/` acceso al contenido y tema claro/oscuro
- `app/utils/` formato de fechas y rutas públicas
- `app/assets/css/` estilos globales (Tailwind 4)
- `content/` contenido del sitio (YAML y Markdown); `content/en/`, en inglés
- `i18n/locales/` textos de la interfaz en español e inglés
- `public/` imágenes y archivos estáticos
- `docker/` configuración de nginx
- `.claude/skills/portfolio-design/` sistema de diseño del sitio

## SEO

- Cada página define título, descripción, URL canónica y etiquetas Open Graph con `useSiteSeo()`
  (`app/composables/useSiteSeo.ts`). La imagen para compartir está en `public/og/`.
- La página de inicio incluye datos estructurados `Person` (schema.org) generados desde `content/profile.yml`.
- `sitemap.xml` se genera en la build desde el contenido. Como el sitio vive en `/me/`, el
  `robots.txt` del dominio no depende de este repositorio: registra
  `https://dmpb.github.io/me/sitemap.xml` en Google Search Console.

## Deploy

El deploy es automático. Cada push a `main` ejecuta los tests, genera el sitio y lo publica
en la rama `gh-pages` (`.github/workflows/deploy.yml`). Los pull requests ejecutan tests y
build (`.github/workflows/ci.yml`).

La base pública (`/me/`) se define en `nuxt.config.ts` con `app.baseURL`.
