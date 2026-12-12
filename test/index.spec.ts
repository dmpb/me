import { mountSuspended } from "@nuxt/test-utils/runtime";
import IndexPage from "~/pages/index.vue";

describe("Página de inicio", () => {
  it("muestra el nombre completo y el rol", async () => {
    const wrapper = await mountSuspended(IndexPage);

    expect(wrapper.get("h1").text()).toContain("Daniel Marcelo");
    expect(wrapper.get("h1").text()).toContain("Espinoza Ponce");
    expect(wrapper.text()).toContain("Full-Stack");
  });

  it("incluye las secciones principales", async () => {
    const wrapper = await mountSuspended(IndexPage);
    const headings = wrapper.findAll("h2").map((h) => h.text());

    expect(headings).toEqual(
      expect.arrayContaining([
        "Habilidades Técnicas",
        "Experiencia Profesional",
        "Proyectos Destacados",
      ])
    );
  });
});
