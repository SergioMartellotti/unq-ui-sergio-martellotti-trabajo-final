import { describe, expect, it } from "vitest";
import { firstLetter, followsChain, lastLetter, normalizeWord, removeAccents } from "../src/utils/word";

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

describe("removeAccents", () => {
  it("saca tildes y diéresis", () => {
    expect(removeAccents("áéíóú")).toBe("aeiou");
    expect(removeAccents("agüero")).toBe("aguero");
  });

  it("conserva la ñ", () => {
    expect(removeAccents("caño")).toBe("caño");
  });
});

describe("firstLetter / lastLetter", () => {
  it("devuelven la letra sin tilde y en minúsculas", () => {
    expect(firstLetter("Árbol")).toBe("a");
    expect(lastLetter("mamá")).toBe("a");
    expect(lastLetter("CAMIÓN")).toBe("n");
  });

  it("ignoran los espacios de los bordes", () => {
    expect(firstLetter("  luna")).toBe("l");
    expect(lastLetter("luna  ")).toBe("a");
  });
});

describe("followsChain", () => {
  it("la primera palabra siempre sirve", () => {
    expect(followsChain(undefined, "casa")).toBe(true);
  });

  it("acepta la palabra que empieza con la última letra de la anterior", () => {
    expect(followsChain("casa", "árbol")).toBe(true);
    expect(followsChain("árbol", "luna")).toBe(true);
  });

  it("rechaza la palabra que no empieza con la última letra de la anterior", () => {
    expect(followsChain("casa", "luna")).toBe(false);
  });

  it("no distingue tildes ni mayúsculas", () => {
    expect(followsChain("mamá", "Avión")).toBe(true);
    expect(followsChain("CASA", "árbol")).toBe(true);
  });

  it("la ñ no encadena con la n", () => {
    expect(followsChain("piñ", "ñandú")).toBe(true);
    expect(followsChain("piñ", "nada")).toBe(false);
    expect(followsChain("pan", "ñandú")).toBe(false);
  });
});
