// API de la cátedra para validar palabras. La URL base y la ruta vienen del .env
// (VITE_WORD_API_URL y VITE_WORD_VALIDATE_ROUTE); vite.config.ts no deja levantar
// la app si faltan. Responde con CORS abierto, así que se llama directo desde el navegador.

// Sin "/" al final, para que no quede "//" al sumarle la ruta.
export const WORD_API_URL = import.meta.env.VITE_WORD_API_URL.replace(/\/+$/, "");

export const WORD_VALIDATE_ROUTE = import.meta.env.VITE_WORD_VALIDATE_ROUTE;

// GET <ruta>?word=<palabra>. URLSearchParams codifica tildes, ñ y espacios.
export const validateWordUrl = (word: string) =>
  `${WORD_API_URL}${WORD_VALIDATE_ROUTE}?${new URLSearchParams({ word })}`;
