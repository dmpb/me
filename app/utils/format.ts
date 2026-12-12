type Locale = "es" | "en";

const tags: Record<Locale, string> = { es: "es-PE", en: "en-US" };
const present: Record<Locale, string> = { es: "actualidad", en: "present" };

const monthFormatters = new Map<Locale, Intl.DateTimeFormat>();
const dayFormatters = new Map<Locale, Intl.DateTimeFormat>();

const monthFormatter = (locale: Locale) => {
  if (!monthFormatters.has(locale)) {
    monthFormatters.set(locale, new Intl.DateTimeFormat(tags[locale], { month: "short", year: "numeric", timeZone: "UTC" }));
  }
  return monthFormatters.get(locale)!;
};

const dayFormatter = (locale: Locale) => {
  if (!dayFormatters.has(locale)) {
    dayFormatters.set(
      locale,
      new Intl.DateTimeFormat(tags[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    );
  }
  return dayFormatters.get(locale)!;
};

const toLocale = (value?: string): Locale => (value === "en" ? "en" : "es");

const toDate = (value: string) => new Date(`${value.length === 7 ? `${value}-01` : value}T00:00:00Z`);

/** "2024-06" → "jun 2024" (en: "Jun 2024") */
export const formatMonth = (value: string, locale?: string) =>
  monthFormatter(toLocale(locale)).format(toDate(value)).replace(".", "");

/** "2024-06", undefined → "jun 2024 – actualidad" (en: "Jun 2024 – present") */
export const formatPeriod = (start: string, end?: string, locale?: string) =>
  `${formatMonth(start, locale)} – ${end ? formatMonth(end, locale) : present[toLocale(locale)]}`;

/** "2022-01-31" → "31 de enero de 2022" (en: "January 31, 2022") */
export const formatDay = (value: string, locale?: string) => dayFormatter(toLocale(locale)).format(toDate(value));

/** Ruta de un archivo de public/ respetando app.baseURL (/me/). */
export const publicPath = (path: string) => {
  const base = useRuntimeConfig().app.baseURL.replace(/\/$/, "");
  const clean = path.replace(/^\//, "").split("/").map(encodeURIComponent).join("/");
  return `${base}/${clean}`;
};
