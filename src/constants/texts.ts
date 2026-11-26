// Textos de ambientación (estética "Matrix"). Los mensajes que explican
// qué pasa en el juego van en constants/messages.ts.

// Mensajes que se escriben y se borran, uno tras otro, en el subtítulo del inicio.
// El primero explica el juego: es el que leen los lectores de pantalla y el que
// queda fijo si el sistema pide reducir animaciones.
export const HOME_SUBTITLES = [
  "Neo está atrapado en la Matrix y necesita tu ayuda. Encadená palabras antes de que se acabe el tiempo",
  "Escribí rápido: el sistema no espera",
  "Cada palabra es un eslabón. No rompas la cadena",
  "Conectando con el diccionario... OK",
];

export const RULES_PROMPT = "cargando protocolo... listo";

// Velocidades del efecto de máquina de escribir, en milisegundos.
export const TYPEWRITER = {
  TYPE_MS: 90, // entre letra y letra al escribir
  DELETE_MS: 35, // entre letra y letra al borrar
  PAUSE_MS: 4000, // con el mensaje completo antes de empezar a borrarlo
} as const;
