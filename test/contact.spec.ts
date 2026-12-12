import { mountSuspended } from "@nuxt/test-utils/runtime";
import { flushPromises } from "@vue/test-utils";
import HomeContact from "~/components/home/Contact.vue";

describe("HomeContact", () => {
  const props = { email: "correo@example.com", links: [{ label: "GitHub", url: "https://github.com/dmpb" }] };

  it("copia el correo al portapapeles y lo confirma", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });

    const wrapper = await mountSuspended(HomeContact, { props });
    const button = wrapper.get('[data-test="copy-email"]');
    expect(button.text()).toBe("Copiar correo");

    await button.trigger("click");
    await flushPromises();

    expect(writeText).toHaveBeenCalledWith("correo@example.com");
    expect(button.text()).toBe("Correo copiado");
    expect(wrapper.get('[aria-live="polite"]').text()).toBe("Correo copiado al portapapeles");

    vi.unstubAllGlobals();
  });

  it("enlaza al CV", async () => {
    const wrapper = await mountSuspended(HomeContact, { props });

    expect(wrapper.find('a[href$="/cv"]').exists()).toBe(true);
  });
});
