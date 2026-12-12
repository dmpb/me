import { formatDay, formatMonth, formatPeriod } from "~/utils/format";

describe("format", () => {
  it("formatea meses en español", () => {
    expect(formatMonth("2024-06")).toBe("jun 2024");
  });

  it("marca los empleos actuales", () => {
    expect(formatPeriod("2024-06")).toBe("jun 2024 – actualidad");
    expect(formatPeriod("2023-04", "2024-02")).toBe("abr 2023 – feb 2024");
  });

  it("formatea fechas completas", () => {
    expect(formatDay("2022-01-31")).toBe("31 de enero de 2022");
  });
});
