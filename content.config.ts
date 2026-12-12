import { defineCollection, defineContentConfig, z } from "@nuxt/content";

const link = z.object({ label: z.string(), url: z.string().url() });

export default defineContentConfig({
  collections: {
    // Datos generales del perfil (un solo archivo).
    profile: defineCollection({
      type: "data",
      source: "profile.yml",
      schema: z.object({
        name: z.string(),
        lastName: z.string(),
        // Nombre corto del hero, una línea por palabra.
        displayName: z.string(),
        role: z.string(),
        // Frase que sigue al rol en el hero.
        tagline: z.string(),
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
        achievements: z.array(
          z.object({ title: z.string(), detail: z.string().optional() })
        ),
        education: z.array(
          z.object({
            title: z.string(),
            institution: z.string(),
            location: z.string(),
            date: z.string(),
          })
        ),
      }),
    }),

    // Un archivo por empleo. `start`/`end` en formato AAAA-MM; `end` vacío = actual.
    experience: defineCollection({
      type: "data",
      source: "experience/*.yml",
      schema: z.object({
        company: z.string(),
        role: z.string(),
        location: z.string(),
        mode: z.string().optional(),
        start: z.string(),
        end: z.string().optional(),
        // Una o dos frases para la portada; el detalle va en highlights.
        summary: z.string().optional(),
        highlights: z.array(z.string()),
      }),
    }),

    // Un archivo por grupo de conocimientos.
    skills: defineCollection({
      type: "data",
      source: "skills/*.yml",
      schema: z.object({
        group: z.string(),
        order: z.number(),
        items: z.array(z.string()),
      }),
    }),

    // Un archivo por certificado. La imagen vive en public/certificates/.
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

    projects: defineCollection({
      type: "page",
      source: "projects/*.md",
      schema: z.object({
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
      }),
    }),
  },
});
