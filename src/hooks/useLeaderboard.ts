import { useState } from "react";
import type { ScoreEntry } from "../interfaces/leaderboard";
import { loadScores, saveScores } from "../services/leaderboardStorage";
import { insertScore } from "../utils/leaderboard";

type NewScore = Pick<ScoreEntry, "initials" | "score" | "words">;

/**
 * El ranking (top 10). La lista vive en el estado para que la pantalla se
 * actualice, y cada cambio se guarda en el localStorage para que no se pierda
 * al recargar.
 */
export function useLeaderboard() {
  // Función como valor inicial: el localStorage se lee una sola vez, al montar.
  const [scores, setScores] = useState<ScoreEntry[]>(loadScores);

  // Agrega el puntaje, lo guarda y devuelve su id (para resaltarlo en la tabla).
  const addScore = (newScore: NewScore): string => {
    const entry: ScoreEntry = {
      ...newScore,
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      date: new Date().toISOString(),
    };
    const updated = insertScore(scores, entry);
    setScores(updated);
    saveScores(updated);
    return entry.id;
  };

  return { scores, addScore };
}
