import { describe, expect, it, vi } from "vitest";
import { DEFAULT_SCORES, LEADERBOARD_STORAGE_KEY } from "../src/constants/leaderboard";
import type { ScoreEntry } from "../src/interfaces/leaderboard";
import { loadScores, saveScores } from "../src/services/leaderboardStorage";

const saved: ScoreEntry = { id: "x", initials: "SMA", score: 7, words: 1, date: "2026-11-30T00:00:00.000Z" };

describe("leaderboardStorage", () => {
  it("la primera vez (sin nada guardado) devuelve los puntajes de base", () => {
    expect(loadScores()).toEqual(DEFAULT_SCORES);
  });

  it("guarda y vuelve a leer el ranking", () => {
    saveScores([saved]);
    expect(loadScores()).toEqual([saved]);
  });

  it("si lo guardado está roto, vuelve a los puntajes de base", () => {
    localStorage.setItem(LEADERBOARD_STORAGE_KEY, "{esto no es json");
    expect(loadScores()).toEqual(DEFAULT_SCORES);

    localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify([{ initials: "SMA" }]));
    expect(loadScores()).toEqual(DEFAULT_SCORES);
  });

  it("si el navegador bloquea el storage, no rompe", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });
    expect(() => saveScores([saved])).not.toThrow();
  });
});
