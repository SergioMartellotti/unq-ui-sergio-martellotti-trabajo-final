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
