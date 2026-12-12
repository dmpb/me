---
name: portfolio-design
description: Sistema de diseño del portafolio de Daniel Ponce (dmpb.github.io/me). Úsala antes de crear, rediseñar o modificar cualquier página, sección, componente o estilo del sitio, y al agregar contenido nuevo (proyectos, experiencia, certificados).
---

# Sistema de diseño — Portafolio Daniel Ponce

## Brief

- **Sujeto**: Daniel Marcelo Espinoza Ponce, desarrollador Full Stack en Lima (Perú) con 5 años
  de experiencia. Laravel, Vue, React/Next.js, Node/NestJS y cloud (AWS, Azure, DigitalOcean).
  Ha trabajado para clientes como Kia Perú, Plaza Vea y Renzo Costa, e integrado pagos (BBVA, Culqi),
  facturación electrónica y mapas 3D.
- **Audiencia**: reclutadores técnicos y clientes, muchos remotos (Perú y EE.UU.). Escanean en menos de 30 s.
- **Trabajo principal de la página**: que en 30 segundos el visitante entienda qué construye Daniel,
  vea pruebas (proyectos y clientes reales) y lo contacte.
- **Fuente de verdad del contenido**: el CV en `docs/` (ignorado por git, solo referencia local).
  Resume todo lo que Daniel sabe y ha hecho hasta hoy: experiencia, conocimientos, proyectos y logros.
  Leerlo antes de escribir contenido. Si el sitio y el CV no coinciden, gana el CV.
  El PDF nunca se copia a `public/` ni se sube al repositorio.

## Identidad: "Changelog"

El sitio se lee como el historial de un repositorio: el nombre en grande, un `git log` que se
escribe solo, los proyectos como filas de un listado y la carrera como un registro de cambios
(cada empleo es una versión, v1.0 → v6.0). No depende de ningún proyecto concreto: el tema es el
oficio de programar. Elegida por Daniel en diciembre de 2026 (propuesta A del lienzo de diseño),
en reemplazo de "Plano y territorio", que estaba atado al proyecto de mapas 3D.

Minimalista: papel cálido, tinta casi negra, un solo acento ámbar y líneas de 1 px. Nada del kit
genérico de "dev portfolio": degradados azul-morado, glassmorphism, brillos en tarjetas.

### Color

Los tokens viven en `app/assets/css/main.css` como variables CSS y se exponen a Tailwind con
`@theme inline` (`bg-paper`, `bg-surface`, `bg-slot`, `text-ink`, `text-body`, `text-muted`,
`border-rule`, `bg-accent`, `text-accent-ink`).

| Token          | Claro     | Oscuro    | Uso                                                  |
|----------------|-----------|-----------|------------------------------------------------------|
| `--paper`      | `#F6F5F1` | `#121418` | Fondo general                                        |
| `--surface`    | `#FFFFFF` | `#1A1D23` | Tarjetas, terminal, hover de filas                   |
| `--slot`       | `#ECEAE3` | `#23262D` | Fondo de imágenes y de la imagen por defecto         |
| `--ink`        | `#16181D` | `#ECEAE3` | Texto principal, botón principal, cabecera del CV    |
| `--body`       | `#3D414B` | `#B9BCC4` | Párrafos                                             |
| `--muted`      | `#5F6470` | `#8E939E` | Metadatos, fechas, stack                             |
| `--rule`       | `#DAD8D0` | `#2A2D34` | Líneas divisorias, bordes, grafo de fondo            |
| `--accent`     | `#E9A23B` | `#E9A23B` | Acento único: subrayados, foco, punto de estado, versión actual |
| `--accent-ink` | `#8A5300` | `#E9A23B` | Ámbar como texto (hashes, "+" del registro, hover)   |

- El ámbar marca lo interactivo (subrayados, foco, sombra de los botones al pasar el cursor) y el
  estado "disponible / versión actual". Nunca como relleno decorativo.
- Nunca colores fijos para fondos o textos en componentes: siempre tokens, para que el modo
  oscuro funcione (un `#fff` fijo en un hover rompe el modo oscuro).
- Contraste: `#E9A23B` sobre papel no llega a AA como texto; para texto se usa `--accent-ink`.

### Tipografía

- **Instrument Sans** (400–700) para todo el texto y los titulares, y **JetBrains Mono**
  (400–500) para metadatos: fechas, stack, hashes, etiquetas de versión, pie. Ambas en
  `public/fonts/` (OFL) y precargadas desde `nuxt.config.ts`. Utilidad `meta` = mono 13 px muted.
- Nombre del hero: `clamp(4.5rem, 14vw, 10.5rem)`, peso 700, `letter-spacing: -0.05em`, con
  margen derecho para que no se corte la última letra. Títulos de sección: `section-title` (32 px,
  600). Títulos de página: `type-display`.
- Texto con `line-height` 1.6 y como máximo `68ch`. Sin mayúsculas sostenidas ni "eyebrows".

### Layout

Contenedor `.wrap` de 70 rem (1120 px). Orden de la portada:

1. Cabecera translúcida y fija: `daniel ponce` · Proyectos · Registro · CV · idioma · tema.
2. Hero sobre el grafo de git (`HomeGitGraph`): estado con punto ámbar (mono), nombre enorme,
   tarjeta del avatar con `autor`/`github` en mono, rol + `tagline`, `intro`, botones
   "Ver proyectos" (`btn-ink`) y "Escribirme" (`btn-ghost`), y la terminal con `commits`.
3. Proyectos: filas `ProjectRow` (miniatura 200 px · título + área · año · descripción · stack).
   Toda la fila es un enlace (`::after` del título). Sin captura → `ProjectPlaceholder`.
4. Registro de cambios (`#registro`): acordeón de versiones, la actual abierta y en ámbar.
5. Stack: grupos de `skills` en tres columnas, formación y enlace a certificados.
6. Contacto: correo grande + "Copiar", GitHub, LinkedIn y CV.

- Los proyectos con `archived: true` no tienen página de detalle ni entran al sitemap: van al
  final de `/projects` en "Prácticas".
- Radios: 4–6 px en tarjetas, imágenes y botones; 0 en secciones.

### Movimiento e interacción

- Al cargar: el nombre sube palabra por palabra y el `git log` se escribe línea a línea.
- Grafo de fondo: ramas que salen de `main`, reciben commits y vuelven con merge (generado con
  semilla fija, mosaico de 1600×1200 que sube en 90 s). Solo cubre cabecera y hero y termina
  difuminado; un brillo ámbar de 200 px sigue al cursor.
- Hover: filas a `bg-surface` con la miniatura levantada y una flecha; botones suben 2 px con
  sombra ámbar; subrayado de la navegación que se dibuja; avatar que gira 2°.
- **Bit** (`SiteBit`, en el layout): mascota que pasea por el borde inferior, sigue el cursor con
  la mirada y saluda al hacer clic. Sin juego. Oculta en móvil, en impresión y quieta con
  "reducir movimiento". Sus frases están en `i18n` (`bit.hello`, `bit.poke`).
- Respetar siempre `prefers-reduced-motion: reduce`.

## Redacción

- Español neutro, en voz activa y en primera persona. Sin relleno ("apasionado", "llevar tus ideas al siguiente nivel").
- Botones con su acción exacta: "Escribirme", "Ver proyectos", "Ver demo", "Ver código".
- Cada logro con un hecho concreto (cliente, integración, resultado), tomado del CV.

## Privacidad (obligatorio)

El CV contiene datos que **nunca** se publican en el sitio ni en los metadatos:
DNI, teléfono y fecha de nacimiento. Solo se muestran el correo, LinkedIn y GitHub.
El CV público es la página `/cv` (`app/pages/cv.vue`), generada desde `content/` con estilos de
impresión A4 (botón "Descargar PDF" → `window.print()`); el PDF de `docs/` nunca se publica.
`test/privacy.spec.ts` falla si en `content/` aparece un DNI, un teléfono o una fecha de nacimiento.

## Calidad mínima

- Responsive desde 360 px. Foco visible (anillo ámbar de 2 px). HTML semántico (`header`, `main`,
  `section` con `aria-labelledby`, `ol` para la cronología).
- Imágenes con `<NuxtImg format="webp">` y `sizes` en píxeles por breakpoint (las unidades `vw`
  generan entradas inválidas en esta versión). No pasar `width`+`height` salvo que se quiera recortar.
  `loading="lazy"` excepto en la imagen principal de cada página.
- Íconos SVG en línea con `UiIcon` (`app/components/ui/Icon.vue`); para uno nuevo, agregar su path
  ahí. Sin Font Awesome ni emojis como íconos (tampoco en los Markdown de proyectos).
- Lighthouse medido sobre nginx con gzip (`docker compose --profile prod up`): rendimiento ≥ 90 en
  móvil y 100 en accesibilidad, buenas prácticas y SEO. Cada página usa `useSiteSeo()`.

## Flujo de trabajo

1. Leer esta skill y la skill `frontend-design` antes de diseñar.
2. El contenido va en `content/` (YAML/MD) y nunca en el template.
3. Usar los tokens CSS de arriba; no introducir colores ni fuentes nuevos sin actualizar esta skill.
4. Al terminar, levantar el sitio, tomar capturas en 375 px y 1440 px en modo claro y oscuro,
   y revisar contra esta skill: quitar un adorno antes de dar por cerrado el trabajo.

## Notas de implementación

- Idiomas (`@nuxtjs/i18n`, `prefix_except_default`): español en `/`, inglés en `/en/`. Los textos de
  la interfaz van en `i18n/locales/es.json` y `en.json` (mismas claves); nunca texto fijo en los
  componentes. El contenido en inglés vive en `content/en/` con los mismos nombres de archivo y slugs,
  en las colecciones `*_en`; `useLocalizedCollection()` (`app/composables/usePortfolio.ts`) elige la
  colección. Al agregar un proyecto o empleo, crear también su versión en `content/en/`. Los
  enlaces internos usan `useLocalePath()`, y las fechas, `formatMonth`/`formatPeriod`/`formatDay`.
- En móvil, la navegación oculta "Registro" para que quepan el idioma y el tema en 360 px.
- Utilidades propias en `main.css`: `type-display`, `section-title`, `meta`, `link`, `btn-ink`,
  `btn-ghost`, `btn-primary`, `status-dot` y el contenedor `.wrap`.
- Textos del hero desde `content/profile.yml`: `displayName`, `tagline`, `intro`, `availability` y
  `commits` (líneas del `git log`, de la más reciente a la más antigua; mensajes reales, sin cifras
  inventadas). La versión de cada empleo se calcula por su orden (`start` descendente).
- Retrato: `public/projects/avatar.png` (ilustración con fondo transparente, cuadrada, ≥ 800 px).
- El hero sube bajo la cabecera (`-mt-[4.5rem] pt-[4.5rem]`) para que el grafo se vea continuo.
  Los colores del grafo llegan al mosaico de `<use>` por herencia y variables CSS.
- `.project-content` está fuera de las capas de Tailwind a propósito: los estilos de `prose` viven
  en la capa `utilities` y ganarían a cualquier regla en `components`.
- El Markdown de un proyecto no repite lo que ya muestra la cabecera (título, descripción, demo,
  captura principal ni stack): eso sale del frontmatter.
