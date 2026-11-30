// Textos de ambientación (estética "Matrix"). Los mensajes que explican
// qué pasa en el juego van en constants/messages.ts.

// Mensajes que se escriben y se borran, uno tras otro, en el subtítulo del inicio.
// El primero explica el juego: es el que leen los lectores de pantalla y el que
// queda fijo si el sistema pide reducir animaciones.
export const HOME_SUBTITLES = [
  "Guiá a Neo con tus palabras para escapar de la Matrix antes de que lo atrapen los Agentes",
  "Escribí rápido: los Agentes se acercan",
  "Cada palabra es un eslabón. No rompas la cadena",
  "Conectando con el diccionario... OK",
];

export const RULES_PROMPT = "cargando protocolo... listo";

export const SCORES_PROMPT = "accediendo a los registros... listo";

// Velocidades del efecto de máquina de escribir, en milisegundos.
export const TYPEWRITER = {
  TYPE_MS: 70, // entre letra y letra al escribir
  DELETE_MS: 30, // entre letra y letra al borrar
  PAUSE_MS: 3000, // con el mensaje completo antes de empezar a borrarlo
} as const;
