import en from "../../public/locales/en/common.json";
import fi from "../../public/locales/fi/common.json";
import { wrapped2026CookieName } from "./constants";

describe("Wrapped year", () => {
  it("uses 2026 in both translations", () => {
    expect(en.wrappedText).toContain("2026");
    expect(fi.wrappedText).toContain("2026");
  });

  it("uses a year-specific dismissal cookie", () => {
    expect(wrapped2026CookieName).toBe("testaustime-wrapped-2026-closed");
  });
});
