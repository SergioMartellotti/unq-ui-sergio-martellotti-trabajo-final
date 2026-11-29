import { SCORE_DIGITS } from "../constants/game";

// Puntaje con ceros adelante, como en los arcade: 13 -> "0013".
export function formatScore(score: number): string {
  return String(score).padStart(SCORE_DIGITS, "0");
}

// Cantidades chicas (palabras, segundos) con dos dígitos: 3 -> "03".
export function formatTwoDigits(value: number): string {
  return String(value).padStart(2, "0");
}
