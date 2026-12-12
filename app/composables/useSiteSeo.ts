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
const DEFAULT_IMAGE_ALT = "Daniel Marcelo Espinoza Ponce, desarrollador Full Stack";

/** Título, descripción, URL canónica y etiquetas Open Graph/Twitter de una página. */
export const useSiteSeo = (options: SiteSeoOptions) => {
  const route = useRoute();
  const siteUrl = useRuntimeConfig().public.siteUrl.replace(/\/$/, "");

  const canonical = `${siteUrl}${route.path === "/" ? "/" : route.path.replace(/\/?$/, "/")}`;
  const image = `${siteUrl}/${(options.image ?? DEFAULT_IMAGE).replace(/^\//, "")}`;

  useHead({ link: [{ rel: "canonical", href: canonical }] });

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogType: options.type ?? "website",
    ogUrl: canonical,
    ogSiteName: SITE_NAME,
    ogLocale: "es_PE",
    ogImage: image,
    ogImageAlt: options.imageAlt ?? DEFAULT_IMAGE_ALT,
    twitterCard: "summary_large_image",
    twitterTitle: options.title,
    twitterDescription: options.description,
    twitterImage: image,
  });
};
