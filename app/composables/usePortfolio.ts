// Acceso al contenido del portafolio (carpeta content/), en el idioma activo.
// Las colecciones en inglés llevan el sufijo `_en` y comparten esquema con las de español.

type Localized = "profile" | "experience" | "skills" | "projects";

/** Nombre de la colección para el idioma activo ("projects" o "projects_en"). */
export const useLocalizedCollection = () => {
  const { locale } = useI18n();
  // Mismo esquema en ambas: el tipo de la versión en español sirve para las dos.
  const name = <T extends Localized>(base: T) => (locale.value === "en" ? `${base}_en` : base) as T;
  return { locale, name };
};

export const useProfile = () => {
  const { locale, name } = useLocalizedCollection();
  return useAsyncData(() => `profile-${locale.value}`, () => queryCollection(name("profile")).first());
};

export const useExperience = () => {
  const { locale, name } = useLocalizedCollection();
  return useAsyncData(
    () => `experience-${locale.value}`,
    () => queryCollection(name("experience")).order("start", "DESC").all()
  );
};

export const useSkills = () => {
  const { locale, name } = useLocalizedCollection();
  return useAsyncData(
    () => `skills-${locale.value}`,
    () => queryCollection(name("skills")).order("order", "ASC").all()
  );
};

export const useCertificates = (options: { featured?: boolean } = {}) =>
  useAsyncData(`certificates-${options.featured ? "featured" : "all"}`, () => {
    const query = queryCollection("certificates").order("date", "DESC");
    return options.featured ? query.where("featured", "=", true).all() : query.all();
  });

export const useProjects = () => {
  const { locale, name } = useLocalizedCollection();
  return useAsyncData(
    () => `projects-${locale.value}`,
    () => queryCollection(name("projects")).order("order", "ASC").all()
  );
};
