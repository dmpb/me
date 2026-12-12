import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

// Todo lo que está en content/ se publica (sitio y página /cv). El CV privado tiene DNI,
// teléfono y fecha de nacimiento: ninguno de esos datos puede llegar aquí.
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });

describe("privacidad del contenido publicado", () => {
  const content = files(join(process.cwd(), "content")).map((path) => ({
    path,
    text: readFileSync(path, "utf8"),
  }));

  it("no incluye DNI, teléfono ni fecha de nacimiento", () => {
    for (const { path, text } of content) {
      expect(text, path).not.toMatch(/\bDNI\b/i);
      expect(text, path).not.toMatch(/\+?51[\s-]?9\d{2}[\s-]?\d{3}[\s-]?\d{3}/); // celular peruano
      expect(text, path).not.toMatch(/\b\d{8,9}\b/); // DNI o celular sin formato
      expect(text, path).not.toMatch(/nacimiento|birth/i);
    }
  });
});
