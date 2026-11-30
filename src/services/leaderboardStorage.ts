import { DEFAULT_SCORES, LEADERBOARD_STORAGE_KEY } from "../constants/leaderboard";
import type { ScoreEntry } from "../interfaces/leaderboard";
import { sortScores } from "../utils/leaderboard";

// Guarda el ranking en el localStorage del navegador. Si no se puede leer
// (primera vez, datos rotos o navegador que bloquea el storage) se usa
// el ranking de base; si no se puede guardar, el juego sigue igual.

function isScoreEntry(value: unknown): value is ScoreEntry {
  const entry = value as ScoreEntry;
  return (
    typeof entry === "object" &&
    entry !== null &&
    typeof entry.id === "string" &&
    typeof entry.initials === "string" &&
    typeof entry.score === "number" &&
    typeof entry.words === "number" &&
    typeof entry.date === "string"
  );
}

export function loadScores(): ScoreEntry[] {
  try {
    const raw = localStorage.getItem(LEADERBOARD_STORAGE_KEY);
    if (raw === null) return DEFAULT_SCORES;

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(isScoreEntry)) return DEFAULT_SCORES;
    return sortScores(parsed);
  } catch {
    return DEFAULT_SCORES;
  }
}

export function saveScores(entries: ScoreEntry[]): void {
  try {
    localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Sin storage disponible: el ranking dura mientras la página esté abierta.
  }
}
