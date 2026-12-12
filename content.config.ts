import { defineCollection, defineContentConfig, z } from "@nuxt/content";

const link = z.object({ label: z.string(), url: z.string().url() });

// Datos generales del perfil (un solo archivo).
const profile = z.object({
  name: z.string(),
  lastName: z.string(),
  // Nombre corto del hero, una línea por palabra.
  displayName: z.string(),
  role: z.string(),
  // Frase que sigue al rol en el hero.
  tagline: z.string(),
  // Segunda línea del hero: años y stack principal.
  intro: z.string().optional(),
  location: z.string(),
  coordinates: z.string().optional(),
  yearsOfExperience: z.number(),
  available: z.boolean(),
  // Modalidad que se busca, junto al rombo de "Disponible" (por ejemplo "Remoto o híbrido").
  availability: z.string().optional(),
  summary: z.string(),
  email: z.string().email(),
  links: z.array(link),
  clients: z.array(z.string()),
  achievements: z.array(z.object({ title: z.string(), detail: z.string().optional() })),
  // Líneas del "git log" de la portada, de la más reciente a la más antigua.
  commits: z.array(z.object({ hash: z.string(), message: z.string() })).default([]),
  education: z.array(
    z.object({
      title: z.string(),
      institution: z.string(),
      location: z.string(),
      date: z.string(),
    })
  ),
});

// Un archivo por empleo. `start`/`end` en formato AAAA-MM; `end` vacío = actual.
const experience = z.object({
  company: z.string(),
  role: z.string(),
  location: z.string(),
  mode: z.string().optional(),
  start: z.string(),
  end: z.string().optional(),
  // Una o dos frases para la portada; el detalle va en highlights.
  summary: z.string().optional(),
  highlights: z.array(z.string()),
});

// Un archivo por grupo de conocimientos.
const skills = z.object({
  group: z.string(),
  order: z.number(),
  items: z.array(z.string()),
});

const projects = z.object({
  title: z.string(),
  description: z.string(),
  // Tipo de producto, se muestra junto al número de lote en la portada.
  area: z.string().optional(),
  // Ficha del caso de estudio, en la cabecera del detalle.
  role: z.string().optional(),
  year: z.string().optional(),
  // Resultado en una frase, sin cifras que no se puedan comprobar.
  outcome: z.string().optional(),
  image: z.string().optional(),
  slug: z.string(),
  order: z.number(),
  featured: z.boolean().default(false),
  // Prácticas de estudio: van a la lista breve de /projects, sin página de detalle.
  archived: z.boolean().default(false),
  stack: z.array(z.string()).default([]),
  demo: z.string().url().optional(),
  repo: z.string().url().optional(),
});

// Cada colección tiene su gemela en inglés (`*_en`) con los archivos de content/en/.
// Los composables de app/composables/usePortfolio.ts eligen según el idioma activo.
export default defineContentConfig({
  collections: {
    profile: defineCollection({ type: "data", source: "profile.yml", schema: profile }),
    profile_en: defineCollection({ type: "data", source: "en/profile.yml", schema: profile }),

    experience: defineCollection({ type: "data", source: "experience/*.yml", schema: experience }),
    experience_en: defineCollection({ type: "data", source: "en/experience/*.yml", schema: experience }),

    skills: defineCollection({ type: "data", source: "skills/*.yml", schema: skills }),
    skills_en: defineCollection({ type: "data", source: "en/skills/*.yml", schema: skills }),

    // Los certificados son los mismos en ambos idiomas. La imagen vive en public/certificates/.
    certificates: defineCollection({
      type: "data",
      source: "certificates/*.yml",
      schema: z.object({
        title: z.string(),
        issuer: z.string(),
        date: z.string(), // AAAA-MM-DD
        image: z.string(),
        featured: z.boolean().default(false),
      }),
    }),

    // El slug es el mismo en ambos idiomas; la ruta en inglés lleva el prefijo /en.
    projects: defineCollection({ type: "page", source: "projects/*.md", schema: projects }),
    projects_en: defineCollection({ type: "page", source: "en/projects/*.md", schema: projects }),
  },
});
