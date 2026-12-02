// API de la cátedra para validar palabras. La URL viene del .env
// (VITE_WORD_API_URL); vite.config.ts no deja levantar la app si falta.
// Responde con CORS abierto, así que se llama directo desde el navegador.
export const WORD_API_URL = import.meta.env.VITE_WORD_API_URL;

export const WORD_API_ENDPOINTS = {
  VALIDATE: "/validate",
} as const;

// GET /validate?word=<palabra>. URLSearchParams codifica tildes, ñ y espacios.
export const validateWordUrl = (word: string) =>
  `${WORD_API_URL}${WORD_API_ENDPOINTS.VALIDATE}?${new URLSearchParams({ word })}`;
