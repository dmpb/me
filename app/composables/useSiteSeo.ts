type SiteSeoOptions = {
  title: string;
  description: string;
  /** Ruta de una imagen en public/ (por ejemplo "projects/paymolt.png"). */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article" | "profile";
};

const SITE_NAME = "Daniel Ponce";
const DEFAULT_IMAGE = "og/daniel-ponce.png";

const OG_LOCALES = { es: "es_PE", en: "en_US" } as const;
const HREFLANGS = { es: "es-PE", en: "en-US" } as const;

/**
 * Título, descripción, URL canónica, enlaces alternos por idioma (hreflang)
 * y etiquetas Open Graph/Twitter de una página.
 */
export const useSiteSeo = (options: SiteSeoOptions) => {
  const route = useRoute();
  const { t, locale } = useI18n();
  const switchLocalePath = useSwitchLocalePath();
  const siteUrl = useRuntimeConfig().public.siteUrl.replace(/\/$/, "");

  // Rutas con barra final, igual que las genera GitHub Pages.
  const absolute = (path: string) => `${siteUrl}${path === "/" ? "/" : path.replace(/\/?$/, "/")}`;

  const canonical = absolute(route.path);
  const image = `${siteUrl}/${(options.image ?? DEFAULT_IMAGE).replace(/^\//, "")}`;
  const current = locale.value === "en" ? "en" : "es";

  const alternates = (["es", "en"] as const).map((code) => ({
    rel: "alternate",
    hreflang: HREFLANGS[code],
    href: absolute(switchLocalePath(code) || "/"),
  }));

  useHead({
    link: [
      { rel: "canonical", href: canonical },
      ...alternates,
      { rel: "alternate", hreflang: "x-default", href: alternates[0]!.href },
    ],
  });

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogType: options.type ?? "website",
    ogUrl: canonical,
    ogSiteName: SITE_NAME,
    ogLocale: OG_LOCALES[current],
    ogLocaleAlternate: OG_LOCALES[current === "en" ? "es" : "en"],
    ogImage: image,
    ogImageAlt: options.imageAlt ?? t("seo.imageAlt"),
    twitterCard: "summary_large_image",
    twitterTitle: options.title,
    twitterDescription: options.description,
    twitterImage: image,
  });
};
