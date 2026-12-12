// Sitemap generado durante `nuxt generate` (ver nitro.prerender.routes).
// Cada página aparece en español (/) y en inglés (/en/), enlazadas entre sí con hreflang.
export default defineEventHandler(async (event) => {
  const siteUrl = useRuntimeConfig(event).public.siteUrl.replace(/\/$/, "");
  const projects = await queryCollection(event, "projects")
    .where("archived", "=", false)
    .order("order", "ASC")
    .all();

  const pages = [
    { path: "/", priority: "1.0" },
    { path: "/projects/", priority: "0.8" },
    ...projects.map((project) => ({ path: `/projects/${project.slug}/`, priority: "0.6" })),
    { path: "/certificates/", priority: "0.4" },
    { path: "/cv/", priority: "0.5" },
  ];

  const locales = [
    { hreflang: "es-PE", prefix: "" },
    { hreflang: "en-US", prefix: "/en" },
  ];
  const href = (prefix: string, path: string) => `${siteUrl}${prefix}${path}`;

  const body = pages
    .flatMap(({ path, priority }) =>
      locales.map(({ prefix }) => {
        const alternates = locales
          .map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${href(alt.prefix, path)}"/>`)
          .join("\n");
        return `  <url>\n    <loc>${href(prefix, path)}</loc>\n${alternates}\n    <priority>${priority}</priority>\n  </url>`;
      })
    )
    .join("\n");

  setHeader(event, "content-type", "application/xml; charset=utf-8");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
});
