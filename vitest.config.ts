import { defineVitestConfig } from "@nuxt/test-utils/config";

export default defineVitestConfig({
  test: {
    environment: "nuxt",
    globals: true,
    include: ["test/**/*.spec.{js,ts}"],
    // Node 25+ expone un localStorage propio que tapa el de happy-dom.
    execArgv: ["--no-experimental-webstorage"],
  },
});
