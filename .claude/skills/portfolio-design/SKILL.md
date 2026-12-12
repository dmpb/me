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

## Identidad: "del CV a la web"

El CV impreso de Daniel usa una franja superior azul marino y una columna lateral gris azulada.
El sitio continúa esa identidad: quien recibe el PDF y luego abre la web debe reconocer la misma
marca. No se usa el kit genérico de "dev portfolio" (fondo casi negro, glassmorphism, degradados
azul-morado, rejillas de fondo, brillos en las tarjetas).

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
- El ámbar marca solo lo que se puede hacer clic. Nunca se usa como decoración.
- Prohibido: degradados decorativos, `backdrop-blur`, brillos, sombras grises repetidas.
- Contraste AA verificado: `#E9A23B` sobre `--paper` no llega (≈2:1), por eso como texto se usa
  `--accent-ink` (`#8A5300`, 5.6:1). El botón principal es ámbar con texto `#0E1A2B` (8:1).

### Tipografía

Una sola familia con dos anchos: **Archivo** (variable con ejes `wght` y `wdth`). El subconjunto
latino está en `public/fonts/` (licencia OFL) y se precarga desde `nuxt.config.ts`.

- Display: utilidad `type-display` (ancho 125 %, peso 800) para el nombre y los títulos de sección;
  `section-title` aplica además el tamaño. Los títulos menores (empresa, proyecto) usan peso 700 y ancho 110 %.
- Texto: Archivo con ancho normal, peso 400/500 y `line-height: 1.6`.
- Escala (ratio 1.25): 14 · 16 · 20 · 25 · 31 · 39 · 49 · 61 px; el nombre del hero usa `clamp(2.5rem, 7.4vw, 6.25rem)` para caber en dos líneas a 1440 px.
- Longitud de línea del texto: máximo `68ch`.
- Sin mayúsculas sostenidas en etiquetas, sin "eyebrows" sobre los títulos, sin monoespaciada
  para metadatos y sin resaltar una sola palabra del titular con color.

### Layout

Alineado a la izquierda, rejilla de 12 columnas, `max-width: 72rem`.

```
┌──────────────────────────────────────────────────────────┐
│ NAVY  Daniel Marcelo                         [foto]      │  ← hero: el único momento audaz
│       ESPINOZA PONCE (expandida, enorme)                 │
│       Desarrollador Full Stack · Lima · 5 años           │
│       [Escribirme]  [Ver proyectos]  GitHub  LinkedIn    │
├──────────────────────────────────────────────────────────┤
│ Clientes: Kia Perú  Plaza Vea  Renzo Costa  Epass  ...   │  ← prueba social en texto
├────────────┬─────────────────────────────────────────────┤
│ 2024–hoy   │ TD Consultores — Full Stack (remoto)         │  ← experiencia: cronología real,
│ 2024       │ Impulse World — Full Stack (remoto, EE.UU.)  │    el año en la columna izquierda
│ 2023–2024  │ Techsultor ...                               │
├────────────┴─────────────────────────────────────────────┤
│ Perulytics  [captura grande]  problema / stack / demo    │  ← un proyecto destacado grande
│ CineScope · Paymolt · Mapa 3D  → filas de lista, no cards│    y el resto en filas
├──────────────────────────────────────────────────────────┤
│ Conocimientos: lista de definiciones por área            │
├──────────────────────────────────────────────────────────┤
│ Logros · Formación · Certificados                        │
├──────────────────────────────────────────────────────────┤
│ dmep17@gmail.com (grande, enlace)     LinkedIn  GitHub   │
└──────────────────────────────────────────────────────────┘
```

- La experiencia es una secuencia real: ahí sí se permite una cronología con años.
  Los proyectos y los conocimientos no se numeran.
- Los proyectos no son una cuadrícula de tarjetas idénticas: uno destacado y el resto en filas
  con nombre, una línea de descripción, stack y enlaces (Demo / Código).
- Radio de borde jerárquico: 0 en las secciones, 6 px en botones, 12 px solo en capturas.

### Movimiento

- Un solo momento orquestado: al cargar, el nombre del hero aparece por líneas (≤ 600 ms en total).
- Nada de animaciones al hacer scroll, `shimmer` ni zoom en las imágenes al pasar el cursor.
- Transiciones solo como respuesta a acciones (menú, cambio de tema, foco).
- Respetar siempre `prefers-reduced-motion: reduce`.

## Redacción

- Español neutro, en voz activa y en primera persona. Sin relleno ("apasionado", "llevar tus ideas al siguiente nivel").
- Botones con su acción exacta: "Escribirme", "Ver proyectos", "Ver demo", "Ver código".
- Cada logro con un hecho concreto (cliente, integración, resultado), tomado del CV.

## Privacidad (obligatorio)

El CV contiene datos que **nunca** se publican en el sitio ni en los metadatos:
DNI, teléfono y fecha de nacimiento. Solo se muestran el correo, LinkedIn y GitHub.
El sitio no ofrece el CV en PDF para descargar.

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

- Utilidades propias en `main.css`: `type-display`, `section-title`, `link`, `btn-primary`, `btn-ghost`,
  y el contenedor `.wrap`.
- `.project-content` está fuera de las capas de Tailwind a propósito: los estilos de `prose` viven
  en la capa `utilities` y ganarían a cualquier regla en `components`.
- El Markdown de un proyecto no repite lo que ya muestra la cabecera (título, descripción, demo,
  captura principal ni badges de stack): eso sale del frontmatter.
- Probado en 1440 px y 390 px, modo claro y oscuro, con navegación por teclado.

