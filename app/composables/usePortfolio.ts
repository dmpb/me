// Acceso al contenido del portafolio (carpeta content/).

export const useProfile = () =>
  useAsyncData("profile", () => queryCollection("profile").first());

export const useExperience = () =>
  useAsyncData("experience", () =>
    queryCollection("experience").order("start", "DESC").all()
  );

export const useSkills = () =>
  useAsyncData("skills", () =>
    queryCollection("skills").order("order", "ASC").all()
  );

export const useCertificates = (options: { featured?: boolean } = {}) =>
  useAsyncData(`certificates-${options.featured ? "featured" : "all"}`, () => {
    const query = queryCollection("certificates").order("date", "DESC");
    return options.featured ? query.where("featured", "=", true).all() : query.all();
  });

export const useProjects = () =>
  useAsyncData("projects", () =>
    queryCollection("projects").order("order", "ASC").all()
  );
