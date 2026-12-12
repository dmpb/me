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

## Identidad: "Plano y territorio"

Daniel construyó mapas 3D de lotes a partir de planos de AutoCAD; el sitio se lee como un plano
técnico. El hero tiene curvas de nivel que se apartan del cursor sobre una cuadrícula de plano,
los proyectos son "lotes" de una manzana, la experiencia es una "ruta" con paradas y el stack es
la "leyenda". Mantiene los colores del CV (azul marino y gris azulado) para que quien recibe el
PDF reconozca la marca. Elegida por Daniel en diciembre de 2026 (maqueta B del lienzo de diseño).

La metáfora vive en la estructura (bordes de parcela, rombos, línea punteada, cuadrícula), no en
adornos. No se usa el kit genérico de "dev portfolio": fondo casi negro, glassmorphism,
degradados azul-morado, brillos en las tarjetas. La cuadrícula de fondo solo va en el hero.

### Color

Los tokens viven en `app/assets/css/main.css` como variables CSS y se exponen a Tailwind con
`@theme inline` (clases `bg-paper`, `text-ink`, `text-muted`, `border-rule`, `bg-band`,
`text-band-ink`, `text-band-muted`, `bg-accent`, `text-accent-ink`, `bg-surface`).

| Token          | Claro     | Oscuro    | Uso                                                   |
|----------------|-----------|-----------|-------------------------------------------------------|
| `--band`       | `#14284A` | `#0A1730` | Franjas azul marino: hero, cabeceras de página, contacto |
| `--band-ink`   | `#F3F6FA` | `#F3F6FA` | Texto sobre la franja                                 |
| `--band-muted` | `#B9C6D8` | `#B9C6D8` | Texto secundario sobre la franja                      |
| `--paper`      | `#EEF2F7` | `#0F1F3A` | Fondo general (el gris azulado del CV)                |
| `--surface`    | `#FFFFFF` | `#13264A` | Sección alterna (Conocimientos), fondos de imagen     |
| `--ink`        | `#0E1A2B` | `#E6ECF4` | Texto principal                                       |
| `--muted`      | `#5B6B82` | `#93A3BA` | Texto secundario, fechas, metadatos                   |
| `--rule`       | `#C9D3E0` | `#2A3D5E` | Líneas divisorias y bordes                            |
| `--accent`     | `#E9A23B` | `#E9A23B` | Acento único: botón principal, subrayado de enlaces, foco |
| `--accent-ink` | `#8A5300` | `#E9A23B` | Ámbar como color de texto (hover de enlaces, viñetas) |
- El ámbar marca lo que se puede hacer clic (botones, subrayados, foco) y el estado "en producción /
  disponible / actual" de los rombos (`lot-marker`): proyecto con demo, empleo actual, disponibilidad.
  Nunca se usa como decoración.
- Prohibido: degradados decorativos, `backdrop-blur`, brillos, sombras grises repetidas.
- Contraste AA verificado: `#E9A23B` sobre `--paper` no llega (≈2:1), por eso como texto se usa
  `--accent-ink` (`#8A5300`, 5.6:1). El botón principal es ámbar con texto `#0E1A2B` (8:1).

### Tipografía

Una sola familia con dos anchos: **Archivo** (variable con ejes `wght` y `wdth`). El subconjunto
latino está en `public/fonts/` (licencia OFL) y se precarga desde `nuxt.config.ts`.

- Display: utilidad `type-display` (ancho 125 %, peso 800) para el nombre y los títulos de sección;
  `section-title` aplica además el tamaño. Los títulos menores (empresa, proyecto) usan peso 700 y ancho 110 %.
- Texto: Archivo con ancho normal, peso 400/500 y `line-height: 1.6`.
- Escala (ratio 1.25): 14 · 16 · 20 · 25 · 31 · 39 · 49 · 61 px. El hero muestra `displayName`
  (una palabra por línea) con `clamp(4rem, 8.5vw, 7.5rem)`; los títulos de sección usan `plan-title`
  (`clamp(2.75rem, 6vw, 5rem)`).
- Longitud de línea del texto: máximo `68ch`.
- Sin mayúsculas sostenidas en etiquetas, sin "eyebrows" sobre los títulos, sin monoespaciada
  para metadatos y sin resaltar una sola palabra del titular con color.

### Layout

Alineado a la izquierda, `max-width: 72rem` (`.wrap`).

```
┌──────────────────────────────────────────────────────────┐
│ PAPER + cuadrícula 120 px + curvas de nivel (interactivas)│  ← hero
│ ◆ Disponible · Lima, Perú · 12°02′ S 77°01′ O            │
│ Daniel                                                   │
│ Ponce   (displayName)        ◆ Lote 01   ◆ Lote 02       │
│                                   ( avatar )  ◆ Estás aquí│
│                              ◆ Lote 03   ◆ Lote 04       │
│ Desarrollador Full Stack. {tagline}                      │
│ [Recorrer proyectos] (btn-ink)  [Escribirme] (btn-ghost) │
│ ──────────────────────────────────────────────────────── │
│ Escala 1 : 5 años · 6 empresas      Kia Perú · Plaza Vea…│
├──────────────────────────────────────────────────────────┤
│ Plano de proyectos             intro + Ver todos         │
│ ┏━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━┓  ← parcelas 2×2 con  │
│ ┃◆ Lote 01  área ┃◆ Lote 02  área ┃    borde de 2 px ink │
│ ┃ [captura 16:9] ┃ [captura 16:9] ┃    (ProjectLot)      │
│ ┃ Título · texto ┃ ...            ┃                      │
├──────────────────────────────────────────────────────────┤
│ BAND  La ruta                    intro + logro           │
│ ┆◆ periodo / empresa / rol     resumen                    │  ← cronología real, línea punteada
├──────────────────────────────────────────────────────────┤
│ Leyenda técnica: tabla de definiciones (3 columnas)       │
│ Formación … · Ver certificados                           │
├──────────────────────────────────────────────────────────┤
│ SURFACE + curvas suaves   ◆ Estás aquí. ¿Siguiente lote? │
│ dmep17@gmail.com (enorme, enlace)   GitHub  LinkedIn      │
└──────────────────────────────────────────────────────────┘
```

- Los proyectos con `archived: true` (ejercicios de estudio) no tienen página de detalle ni entran
  al sitemap: aparecen al final de `/projects` en la lista breve "Prácticas".
- Los proyectos destacados son lotes numerados ("Lote 01"): el número es su posición en la manzana
  (orden de `order`), no un ranking. En `/projects` siguen las filas (`ProjectRow`).
- Un proyecto sin captura muestra `ProjectLotPlan` (manzana de lotes ilustrada).
- La experiencia es una secuencia real: rombo ámbar en el empleo actual.
- Radio de borde jerárquico: 0 en secciones y parcelas, 6 px en botones.

### Movimiento

- Un solo momento orquestado: al cargar, las curvas de nivel del hero se trazan (`HomeContours draw`).
- Respuesta al cursor: las curvas del hero se apartan del puntero (solo con ratón fino y sin
  "reducir movimiento"), y las parcelas cambian a `bg-surface` al pasar el cursor.
- Nada de animaciones al hacer scroll, `shimmer` ni zoom en las imágenes.
- Transiciones solo como respuesta a acciones (menú, cambio de tema, foco).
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
  certificados son los mismos en ambos idiomas. Los enlaces internos usan `useLocalePath()`, y las
  fechas, `formatMonth`/`formatPeriod`/`formatDay` con el `locale` activo.
- En móvil, la navegación oculta "Inicio" (el logo lleva al inicio) para que quepan el selector de
  idioma y el de tema en 360 px.

- Utilidades propias en `main.css`: `type-display`, `section-title`, `plan-title`, `link`,
  `btn-primary`, `btn-ghost`, `btn-ink`, `lot-marker` (rombo; el fondo lo pone quien lo usa),
  `plan-grid` (cuadrícula del hero) y el contenedor `.wrap`.
- Retrato: `public/projects/avatar.png` es una ilustración (sin foto real) con fondo transparente.
  En `xl` va en un círculo en la cima de las curvas con la etiqueta "Estás aquí"; en pantallas
  menores, un círculo de 96 px sobre el texto. Para cambiarla, basta reemplazar ese archivo
  (cuadrado, cabeza y hombros, fondo transparente, ≥ 800 px).
- Mapa del hero (solo `xl`): una capa `.map-plane` con `container-type: size` reproduce el encuadre
  `slice` del SVG, así el avatar (cima, 1040×470) y los lotes caen siempre sobre las curvas. Los
  proyectos destacados se ubican en los cuatro lugares de `spots` en `Hero.vue` (coordenadas del
  viewBox); `side: "left"` pone la etiqueta a la izquierda para no salirse por la derecha.
- `HomeContours` genera las curvas en SVG (viewBox 1440×900, `slice`); el color sale de `currentColor`.
- Textos del hero desde `content/profile.yml` (`displayName`, `tagline`, `coordinates`, `availability`); el resumen
  de cada empleo en `summary` y el tipo de proyecto en `area`.
- `.project-content` está fuera de las capas de Tailwind a propósito: los estilos de `prose` viven
  en la capa `utilities` y ganarían a cualquier regla en `components`.
- El Markdown de un proyecto no repite lo que ya muestra la cabecera (título, descripción, demo,
  captura principal ni badges de stack): eso sale del frontmatter.
- Probado en 1440 px y 390 px, modo claro y oscuro, con navegación por teclado.

