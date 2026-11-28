import { POINTS_PER_LETTER } from "../constants/game";

// Vocales con tilde o diéresis y su versión sin acento. La ñ queda afuera a
// propósito: es una letra distinta de la n, no una n con acento.
const UNACCENTED: Record<string, string> = {
  á: "a",
  é: "e",
  í: "i",
  ó: "o",
  ú: "u",
  ü: "u",
};

// Deja la palabra lista para comparar y mostrar: sin espacios al principio
// ni al final y en minúsculas. Las tildes se conservan.
export function normalizeWord(word: string): string {
  return word.trim().toLowerCase();
}

// Saca tildes y diéresis ("mamá" -> "mama") pero conserva la ñ ("caño" -> "caño").
// Ojo: el truco de normalize("NFD") también convertiría la ñ en n.
export function removeAccents(word: string): string {
  return [...word].map((letter) => UNACCENTED[letter] ?? letter).join("");
}

// Primera y última letra de una palabra, sin tilde y en minúsculas.
export function firstLetter(word: string): string {
  return removeAccents(normalizeWord(word)).charAt(0);
}

export function lastLetter(word: string): string {
  return removeAccents(normalizeWord(word)).slice(-1);
}

// true si `next` empieza con la última letra de `previous`.
// Sin palabra anterior (primera palabra de la cadena) cualquier palabra sirve.
export function followsChain(previous: string | undefined, next: string): boolean {
  return previous === undefined || firstLetter(next) === lastLetter(previous);
}

// Forma de la palabra para detectar repetidas: "Árbol", "árbol" y "arbol" son la misma.
function comparableWord(word: string): string {
  return removeAccents(normalizeWord(word));
}

// true si `word` ya está en la cadena, sin distinguir tildes ni mayúsculas.
// La API acepta "árbol" y "arbol", así que esto solo se puede chequear acá.
export function isRepeated(words: string[], word: string): boolean {
  const comparable = comparableWord(word);
  return words.some((used) => comparableWord(used) === comparable);
}

// Puntos de una palabra: POINTS_PER_LETTER por cada letra ("árbol" -> 5).
export function wordScore(word: string): number {
  return [...normalizeWord(word)].length * POINTS_PER_LETTER;
}

// Puntaje total de la cadena.
export function totalScore(words: string[]): number {
  return words.reduce((total, word) => total + wordScore(word), 0);
}
