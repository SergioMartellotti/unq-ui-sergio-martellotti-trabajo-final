// API de la cátedra para validar palabras. Responde con CORS abierto,
// así que se llama directo desde el navegador.
export const WORD_API_URL = "https://word-api-hmlg.vercel.app/api";

export const WORD_API_ENDPOINTS = {
  VALIDATE: "/validate",
} as const;

// GET /validate?word=<palabra>. URLSearchParams codifica tildes, ñ y espacios.
export const validateWordUrl = (word: string) =>
  `${WORD_API_URL}${WORD_API_ENDPOINTS.VALIDATE}?${new URLSearchParams({ word })}`;
