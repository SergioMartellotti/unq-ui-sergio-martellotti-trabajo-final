import type { ScoreEntry } from "../interfaces/leaderboard";

// Cuántos puntajes guarda el ranking (la consigna pide los 10 mejores).
export const LEADERBOARD_SIZE = 10;

// Cantidad de letras de las iniciales, como en los arcade.
export const INITIALS_LENGTH = 3;

// Clave con la que se guarda el ranking en el localStorage del navegador.
export const LEADERBOARD_STORAGE_KEY = "palabras-encadenadas:leaderboard";

// Puntajes con los que arranca el ranking la primera vez (o si lo guardado se
// rompió), para que la tabla no aparezca vacía.
export const DEFAULT_SCORES: ScoreEntry[] = [
  { id: "base-neo", initials: "NEO", score: 60, words: 9, date: "2026-01-01T00:00:00.000Z" },
  { id: "base-agt", initials: "AGT", score: 45, words: 7, date: "2026-01-01T00:00:01.000Z" },
  { id: "base-mtx", initials: "MTX", score: 32, words: 5, date: "2026-01-01T00:00:02.000Z" },
  { id: "base-sjm", initials: "SJM", score: 21, words: 4, date: "2026-01-01T00:00:03.000Z" },
  { id: "base-aic", initials: "AIC", score: 12, words: 2, date: "2026-01-01T00:00:04.000Z" },
  { id: "base-dac", initials: "DAC", score: 11, words: 2, date: "2026-01-01T00:00:05.000Z" },
];
