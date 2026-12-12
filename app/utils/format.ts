const monthFormatter = new Intl.DateTimeFormat("es-PE", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const dayFormatter = new Intl.DateTimeFormat("es-PE", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const toDate = (value: string) => new Date(`${value.length === 7 ? `${value}-01` : value}T00:00:00Z`);

/** "2024-06" → "jun 2024" */
export const formatMonth = (value: string) =>
  monthFormatter.format(toDate(value)).replace(".", "");

/** "2024-06", undefined → "jun 2024 – actualidad" */
export const formatPeriod = (start: string, end?: string) =>
  `${formatMonth(start)} – ${end ? formatMonth(end) : "actualidad"}`;

/** "2022-01-31" → "31 de enero de 2022" */
export const formatDay = (value: string) => dayFormatter.format(toDate(value));

/** Ruta de un archivo de public/ respetando app.baseURL (/me/). */
export const publicPath = (path: string) => {
  const base = useRuntimeConfig().app.baseURL.replace(/\/$/, "");
  const clean = path.replace(/^\//, "").split("/").map(encodeURIComponent).join("/");
  return `${base}/${clean}`;
};
