// Sitemap generado durante `nuxt generate` (ver nitro.prerender.routes).
export default defineEventHandler(async (event) => {
  const siteUrl = useRuntimeConfig(event).public.siteUrl.replace(/\/$/, "");
  const projects = await queryCollection(event, "projects")
    .where("archived", "=", false)
    .order("order", "ASC")
    .all();

  const urls = [
    { loc: "/", priority: "1.0" },
    { loc: "/projects/", priority: "0.8" },
    ...projects.map((project) => ({ loc: `/projects/${project.slug}/`, priority: "0.6" })),
    { loc: "/certificates/", priority: "0.4" },
    { loc: "/cv/", priority: "0.5" },
  ];

  const body = urls
    .map(
      ({ loc, priority }) =>
        `  <url>\n    <loc>${siteUrl}${loc}</loc>\n    <priority>${priority}</priority>\n  </url>`
    )
    .join("\n");

  setHeader(event, "content-type", "application/xml; charset=utf-8");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
});
