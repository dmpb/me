import { mountSuspended } from "@nuxt/test-utils/runtime";
import HomeHero from "~/components/home/Hero.vue";
import HomeExperience from "~/components/home/Experience.vue";

const profile = {
  name: "Daniel Marcelo",
  lastName: "Espinoza Ponce",
  displayName: "Daniel Ponce",
  role: "Desarrollador Full Stack",
  tagline: "Construyo sistemas web completos.",
  intro: "Cinco años con Laravel y Vue.",
  location: "Lima, Perú",
  yearsOfExperience: 5,
  available: true,
  availability: "Remoto o híbrido",
  summary: "Resumen de prueba.",
  email: "correo@example.com",
  links: [{ label: "GitHub", url: "https://github.com/dmpb" }],
  clients: ["Kia Perú", "Plaza Vea"],
  achievements: [],
  commits: [
    { hash: "a3f9c21", message: "feat: primer commit" },
    { hash: "0d4e2aa", message: "init: segundo commit" },
  ],
  education: [],
};

describe("HomeHero", () => {
  it("muestra el nombre en líneas, el estado, el rol y los botones", async () => {
    const wrapper = await mountSuspended(HomeHero, { props: { profile } as never });
    const lines = wrapper.findAll("h1 > span").map((line) => line.text());

    expect(lines).toEqual(["Daniel", "Ponce"]);
    expect(wrapper.text()).toContain("Disponible · Remoto o híbrido · Lima, Perú");
    expect(wrapper.text()).toContain("Desarrollador Full Stack. Construyo sistemas web completos.");
    expect(wrapper.text()).toContain("Cinco años con Laravel y Vue.");
    expect(wrapper.text()).toContain("@dmpb");
    expect(wrapper.find('a[href="mailto:correo@example.com"]').exists()).toBe(true);
    expect(wrapper.find('a[href="#proyectos"]').exists()).toBe(true);
  });

  it("escribe el historial de commits del perfil", async () => {
    const wrapper = await mountSuspended(HomeHero, { props: { profile } as never });
    const log = wrapper.get('[role="figure"]');

    expect(log.text()).toContain("a3f9c21 feat: primer commit");
    expect(log.text()).toContain("0d4e2aa init: segundo commit");
  });

  it("dibuja el grafo de git de fondo", async () => {
    const wrapper = await mountSuspended(HomeHero, { props: { profile } as never });

    expect(wrapper.find(".git-graph").attributes("aria-hidden")).toBe("true");
    expect(wrapper.findAll(".git-graph circle").length).toBeGreaterThan(20);
  });
});

describe("HomeExperience", () => {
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

  it("lista los empleos como versiones, de la más reciente a la más antigua", async () => {
    const wrapper = await mountSuspended(HomeExperience, { props: { experience } as never });
    const items = wrapper.findAll("ol > li");

    expect(items).toHaveLength(2);
    expect(items[0]!.text()).toContain("v2.0");
    expect(items[0]!.text()).toContain("Empresa A · Desarrollador Full Stack");
    expect(items[0]!.text()).toContain("actualidad");
    expect(items[0]!.text()).toContain("Resumen del empleo actual.");
    expect(items[1]!.text()).toContain("v1.0");
    expect(items[1]!.text()).toContain("2019");
  });

  it("abre la versión actual y despliega otra al hacer clic", async () => {
    const wrapper = await mountSuspended(HomeExperience, { props: { experience } as never });
    const [first, second] = wrapper.findAll("button");

    expect(first!.attributes("aria-expanded")).toBe("true");
    expect(second!.attributes("aria-expanded")).toBe("false");
    expect(wrapper.get("#ver-1-changes").attributes("style")).toContain("display: none");

    await second!.trigger("click");

    expect(second!.attributes("aria-expanded")).toBe("true");
    expect(first!.attributes("aria-expanded")).toBe("false");
    expect(wrapper.get("#ver-1-changes").text()).toContain("Logro dos");
  });
});
