// Deja la palabra lista para comparar y mostrar: sin espacios al principio
// ni al final y en minúsculas. Las tildes se conservan.
export function normalizeWord(word: string): string {
  return word.trim().toLowerCase();
}
