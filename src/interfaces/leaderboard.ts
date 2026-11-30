// Un puntaje del top 10 (ver hooks/useLeaderboard.ts).
export type ScoreEntry = {
  id: string;
  initials: string; // 3 letras en mayúscula, ej. "NEO"
  score: number;
  words: number; // cantidad de palabras encadenadas
  date: string; // ISO 8601; desempata: a igual puntaje queda arriba el más viejo
};

// Lo que se le pasa a la pantalla de Puntajes al navegar (ver GameOver).
export type ScoresLocationState = {
  highlightId?: string; // puntaje recién guardado, se resalta en la tabla
};
