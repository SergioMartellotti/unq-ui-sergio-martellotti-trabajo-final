import { INITIALS_LENGTH, LEADERBOARD_SIZE } from "../constants/leaderboard";
import type { ScoreEntry } from "../interfaces/leaderboard";

// Funciones puras del ranking: reciben la lista y devuelven una nueva, sin
// tocar el localStorage (eso lo hace services/leaderboardStorage.ts).

// Mayor puntaje primero; a igual puntaje, primero el que se hizo antes.
export function sortScores(entries: ScoreEntry[]): ScoreEntry[] {
  return [...entries].sort((a, b) => b.score - a.score || a.date.localeCompare(b.date));
}

// Agrega el puntaje y deja solo los LEADERBOARD_SIZE mejores, ordenados.
export function insertScore(entries: ScoreEntry[], entry: ScoreEntry): ScoreEntry[] {
  return sortScores([...entries, entry]).slice(0, LEADERBOARD_SIZE);
}

// true si el puntaje entra al ranking. Con 0 puntos no hay récord, y si la
// tabla está llena tiene que superar al último (a igual puntaje gana el más viejo).
export function qualifies(entries: ScoreEntry[], score: number): boolean {
  if (score <= 0) return false;
  if (entries.length < LEADERBOARD_SIZE) return true;
  return score > lowestScore(entries);
}

// Puesto (1 = primero) en el que quedaría un puntaje nuevo: debajo de los que
// tienen más puntos o los mismos.
export function rankFor(entries: ScoreEntry[], score: number): number {
  return entries.filter((entry) => entry.score >= score).length + 1;
}

// Puntaje del último puesto de la tabla (0 si está vacía).
export function lowestScore(entries: ScoreEntry[]): number {
  return entries.length === 0 ? 0 : Math.min(...entries.map((entry) => entry.score));
}

// Deja solo letras (incluida la Ñ), en mayúscula y como máximo INITIALS_LENGTH.
export function normalizeInitials(text: string): string {
  return text
    .toUpperCase()
    .replace(/[^A-ZÑ]/g, "")
    .slice(0, INITIALS_LENGTH);
}

export function isValidInitials(initials: string): boolean {
  return normalizeInitials(initials) === initials && initials.length === INITIALS_LENGTH;
}
