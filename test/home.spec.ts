import { mountSuspended } from "@nuxt/test-utils/runtime";
import HomeHero from "~/components/home/Hero.vue";
import HomeExperience from "~/components/home/Experience.vue";

const profile = {
  name: "Daniel Marcelo",
  lastName: "Espinoza Ponce",
  displayName: "Daniel Ponce",
  role: "Desarrollador Full Stack",
  tagline: "Trazo sistemas web completos.",
  location: "Lima, Perú",
  yearsOfExperience: 5,
  available: true,
  availability: "Remoto o híbrido",
  summary: "Resumen de prueba.",
  email: "correo@example.com",
  links: [{ label: "GitHub", url: "https://github.com/dmpb" }],
  clients: ["Kia Perú", "Plaza Vea"],
  achievements: [],
  education: [],
};

describe("HomeHero", () => {
  it("muestra el nombre en líneas, el rol, la frase y los clientes", async () => {
    const wrapper = await mountSuspended(HomeHero, { props: { profile, companies: 6 } as never });
    const lines = wrapper.findAll("h1 > span").map((line) => line.text());

    expect(lines).toEqual(["Daniel", "Ponce"]);
    expect(wrapper.text()).toContain("Desarrollador Full Stack. Trazo sistemas web completos.");
    expect(wrapper.text()).toContain("Escala 1 : 5 años · 6 empresas");
    expect(wrapper.text()).toContain("Kia Perú · Plaza Vea");
    expect(wrapper.find('a[href="mailto:correo@example.com"]').exists()).toBe(true);
    expect(wrapper.find('a[href="#proyectos"]').exists()).toBe(true);
    expect(wrapper.text()).toContain("Disponible · Remoto o híbrido");
    expect(wrapper.find('a[href$="/cv"]').exists()).toBe(true);
  });

  it("dibuja las curvas de nivel del plano", async () => {
    const wrapper = await mountSuspended(HomeHero, { props: { profile, companies: 6 } as never });

    expect(wrapper.findAll("svg path")).toHaveLength(16);
  });
});

describe("HomeHero, mapa", () => {
  it("ubica los proyectos como lotes enlazados", async () => {
    const projects = [
      { slug: "perulytics", title: "Perulytics", area: "Datos en tiempo real", demo: "https://example.com" },
      { slug: "paymolt", title: "Paymolt", area: "Pagos" },
    ];
    const wrapper = await mountSuspended(HomeHero, { props: { profile, companies: 6, projects } as never });
    const lots = wrapper.findAll(".map-lot");

    expect(lots).toHaveLength(2);
    expect(lots[0]!.attributes("href")).toMatch(/\/projects\/perulytics$/);
    expect(lots[0]!.text()).toContain("Lote 01");
    expect(lots[0]!.find(".lot-marker").classes()).toContain("bg-accent");
    expect(lots[1]!.find(".lot-marker").classes()).toContain("bg-paper");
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
        summary: "Resumen del empleo actual.",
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
    const wrapper = await mountSuspended(HomeExperience, { props: { experience, years: 5, achievement: { title: "Ganador del Hackathon", detail: "Empresa A" } } as never });
    const items = wrapper.findAll("ol > li");

    expect(items).toHaveLength(2);
    expect(items[0]!.text()).toContain("Empresa A");
    expect(items[0]!.text()).toContain("actualidad");
    expect(items[0]!.text()).toContain("Resumen del empleo actual.");
    expect(items[1]!.text()).toContain("2019");
    expect(items[1]!.text()).toContain("Logro dos");
    expect(wrapper.text()).toContain("Dos paradas en cinco años");
    expect(wrapper.text()).toContain("Ganador del Hackathon de Empresa A.");
  });
});
