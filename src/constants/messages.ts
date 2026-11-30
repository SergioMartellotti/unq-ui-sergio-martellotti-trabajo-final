// Mensajes que explican qué pasa en el juego (los textos de ambientación
// están en constants/texts.ts).

export const ERRORS = {
  WORD_NOT_FOUND: "ERROR: palabra no encontrada en el diccionario",
  WORD_REPEATED: "ERROR: palabra ya registrada en la cadena",
  CONNECTION: "ERROR: no se pudo conectar con el diccionario. Probá de nuevo",
  VALIDATION_FAILED: "ERROR: no se pudo validar la palabra. Probá de nuevo",
  chainBroken: (letter: string) =>
    `ERROR: la cadena se rompe. Tiene que empezar con "${letter.toUpperCase()}"`,
  INITIALS_INVALID: "Ingresá 3 letras",
} as const;

export const NOTICES = {
  WAITING_FIRST_WORD: "esperando la primera palabra...",
  nextLetter: (letter: string) => `siguiente palabra con "${letter.toUpperCase()}"...`,
  VALIDATING: "Consultando la matrix...",
  TIME_UP: "se acabó el tiempo. Conexión perdida",
  wordAccepted: (word: string) => `OK: "${word}" existe en el diccionario`,
  // En fuente arcade: sin tildes.
  newRecord: (rank: number) => `Nuevo record - puesto ${rank}`,
  notInTop: (lowest: string) => `No entraste al top 10: el último tiene ${lowest} puntos`,
} as const;
