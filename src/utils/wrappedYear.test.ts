import en from "../../public/locales/en/common.json";
import fi from "../../public/locales/fi/common.json";
import { wrapped2026CookieName } from "./constants";
import { isWrapped2026Visible } from "./wrappedUtils";

describe("Wrapped year", () => {
  it("uses 2026 in both translations", () => {
    expect(en.wrappedText).toContain("2026");
    expect(fi.wrappedText).toContain("2026");
  });

  it("uses a year-specific dismissal cookie", () => {
    expect(wrapped2026CookieName).toBe("testaustime-wrapped-2026-closed");
  });

  it("is visible through January 31, 2027", () => {
    expect(isWrapped2026Visible(new Date("2027-01-31T23:59:59.999Z"))).toBe(
      true,
    );
  });

  it("is hidden starting February 1, 2027", () => {
    expect(isWrapped2026Visible(new Date("2027-02-01T00:00:00.000Z"))).toBe(
      false,
    );
  });
});
