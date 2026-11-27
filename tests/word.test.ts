import { describe, expect, it } from "vitest";
import { normalizeWord } from "../src/utils/word";

describe("normalizeWord", () => {
  it("saca los espacios del principio y del final", () => {
    expect(normalizeWord("  casa  ")).toBe("casa");
  });

  it("pasa todo a minúsculas, incluidas las letras con tilde y la ñ", () => {
    expect(normalizeWord("CAMIÓN")).toBe("camión");
    expect(normalizeWord("CAÑO")).toBe("caño");
  });

  it("conserva las tildes", () => {
    expect(normalizeWord("Árbol")).toBe("árbol");
  });
});
