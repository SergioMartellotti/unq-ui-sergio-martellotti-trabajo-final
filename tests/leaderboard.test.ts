import { describe, expect, it } from "vitest";
import { LEADERBOARD_SIZE } from "../src/constants/leaderboard";
import type { ScoreEntry } from "../src/interfaces/leaderboard";
import {
  insertScore,
  isValidInitials,
  lowestScore,
  normalizeInitials,
  qualifies,
  rankFor,
  sortScores,
} from "../src/utils/leaderboard";

function entry(initials: string, score: number, date = "2026-01-01T00:00:00.000Z"): ScoreEntry {
  return { id: `${initials}-${score}-${date}`, initials, score, words: 1, date };
}

// Tabla llena con puntajes 100, 90, ..., 10.
const fullTable = Array.from({ length: LEADERBOARD_SIZE }, (_, i) => entry("AAA", (LEADERBOARD_SIZE - i) * 10));

describe("sortScores", () => {
  it("ordena de mayor a menor puntaje", () => {
    const sorted = sortScores([entry("AAA", 10), entry("BBB", 30), entry("CCC", 20)]);
    expect(sorted.map((e) => e.initials)).toEqual(["BBB", "CCC", "AAA"]);
  });

  it("a igual puntaje queda arriba el más viejo", () => {
    const newer = entry("NEW", 20, "2026-05-01T00:00:00.000Z");
    const older = entry("OLD", 20, "2026-01-01T00:00:00.000Z");
    expect(sortScores([newer, older]).map((e) => e.initials)).toEqual(["OLD", "NEW"]);
  });

  it("no modifica la lista original", () => {
    const original = [entry("AAA", 10), entry("BBB", 30)];
    sortScores(original);
    expect(original[0].initials).toBe("AAA");
  });
});

describe("insertScore", () => {
  it("agrega el puntaje en su lugar", () => {
    const result = insertScore([entry("AAA", 30), entry("BBB", 10)], entry("NEW", 20));
    expect(result.map((e) => e.initials)).toEqual(["AAA", "NEW", "BBB"]);
  });

  it(`deja solo los ${LEADERBOARD_SIZE} mejores`, () => {
    const result = insertScore(fullTable, entry("NEW", 55));
    expect(result).toHaveLength(LEADERBOARD_SIZE);
    expect(result.some((e) => e.score === 10)).toBe(false); // el último salió
    expect(result.some((e) => e.initials === "NEW")).toBe(true);
  });
});

describe("qualifies / rankFor / lowestScore", () => {
  it("con 0 puntos no entra", () => {
    expect(qualifies([], 0)).toBe(false);
  });

  it("si la tabla no está llena, cualquier puntaje entra", () => {
    expect(qualifies([entry("AAA", 100)], 1)).toBe(true);
  });

  it("con la tabla llena tiene que superar al último", () => {
    expect(lowestScore(fullTable)).toBe(10);
    expect(qualifies(fullTable, 11)).toBe(true);
    expect(qualifies(fullTable, 10)).toBe(false); // empate: gana el que ya estaba
  });

  it("rankFor indica el puesto, debajo de los que tienen igual puntaje", () => {
    expect(rankFor(fullTable, 1000)).toBe(1);
    expect(rankFor(fullTable, 90)).toBe(3); // debajo del 100 y del 90 que ya está
    expect(rankFor([], 5)).toBe(1);
  });
});

describe("normalizeInitials / isValidInitials", () => {
  it("pasa a mayúsculas, deja solo letras y corta en 3", () => {
    expect(normalizeInitials("neo")).toBe("NEO");
    expect(normalizeInitials("m1x z")).toBe("MXZ");
    expect(normalizeInitials("abcdef")).toBe("ABC");
    expect(normalizeInitials("ñoq")).toBe("ÑOQ");
  });

  it("son válidas solo con exactamente 3 letras en mayúscula", () => {
    expect(isValidInitials("SMA")).toBe(true);
    expect(isValidInitials("SM")).toBe(false);
    expect(isValidInitials("sma")).toBe(false);
  });
});
