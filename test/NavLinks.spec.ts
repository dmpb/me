import { mountSuspended } from "@nuxt/test-utils/runtime";
import NavLinks from "~/components/NavLinks.vue";

describe("NavLinks", () => {
  it("muestra los enlaces principales del sitio", async () => {
    const wrapper = await mountSuspended(NavLinks);
    const links = wrapper.findAll('[data-test="link"]');

    expect(links.map((link) => link.text())).toEqual(["Proyectos", "Registro", "CV"]);
    expect(links[1]!.attributes("href")).toMatch(/#registro$/);
  });

  it("enlaza a la versión en inglés de la página actual", async () => {
    const wrapper = await mountSuspended(NavLinks);
    const locale = wrapper.get('[data-test="locale"]');

    expect(locale.text()).toBe("EN");
    expect(locale.attributes("href")).toMatch(/\/en$/);
    expect(locale.attributes("hreflang")).toBe("en");
  });

  it("cambia el tema al pulsar el botón", async () => {
    const wrapper = await mountSuspended(NavLinks);
    const toggle = wrapper.get("button.theme-toggle");
    const before = toggle.attributes("aria-label");

    await toggle.trigger("click");

    expect(toggle.attributes("aria-label")).not.toBe(before);
  });
});
