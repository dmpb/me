import { mountSuspended } from "@nuxt/test-utils/runtime";
import HomeHero from "~/components/home/Hero.vue";
import HomeExperience from "~/components/home/Experience.vue";

const profile = {
  name: "Daniel Marcelo",
  lastName: "Espinoza Ponce",
  role: "Desarrollador Full Stack",
  location: "Lima, Perú",
  yearsOfExperience: 5,
  available: true,
  summary: "Resumen de prueba.",
  email: "correo@example.com",
  links: [{ label: "GitHub", url: "https://github.com/dmpb" }],
  clients: [],
  achievements: [],
  education: [],
};

describe("HomeHero", () => {
  it("muestra el nombre completo, el rol y los enlaces", async () => {
    const wrapper = await mountSuspended(HomeHero, { props: { profile } as never });

    expect(wrapper.get("h1").text()).toContain("Daniel Marcelo");
    expect(wrapper.get("h1").text()).toContain("Espinoza Ponce");
    expect(wrapper.text()).toContain("Desarrollador Full Stack");
    expect(wrapper.find('a[href="mailto:correo@example.com"]').exists()).toBe(true);
    expect(wrapper.find('a[href="https://github.com/dmpb"]').exists()).toBe(true);
  });

  it("la foto respeta la ruta base del sitio", async () => {
    const wrapper = await mountSuspended(HomeHero, { props: { profile } as never });
    const src = wrapper.get("img").attributes("src");

    expect(src).toMatch(/projects\/profile-image\.png$/);
    expect(src?.startsWith(useRuntimeConfig().app.baseURL)).toBe(true);
  });
});

describe("HomeExperience", () => {
  it("lista los empleos con su periodo", async () => {
    const experience = [
      {
        id: "1",
        company: "Empresa A",
        role: "Desarrollador Full Stack",
        location: "Lima",
        start: "2024-06",
        highlights: ["Logro uno"],
      },
      {
        id: "2",
        company: "Empresa B",
        role: "Programador Junior",
        location: "Lima",
        start: "2019-01",
        end: "2019-07",
        highlights: ["Logro dos"],
      },
    ];
    const wrapper = await mountSuspended(HomeExperience, { props: { experience } as never });
    const items = wrapper.findAll("ol > li");

    expect(items).toHaveLength(2);
    expect(items[0]!.text()).toContain("Empresa A");
    expect(items[0]!.text()).toContain("actualidad");
    expect(items[1]!.text()).toContain("2019");
  });
});
