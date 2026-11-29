// Reglas del juego según la consigna.

// Duración de cada turno. Vuelve a este valor con cada palabra válida.
export const TURN_SECONDS = 15;

// Desde cuántos segundos restantes la barra de tiempo pasa a "alerta" (amarillo y parpadeo).
export const TIMER_WARNING_SECONDS = 5;

// Opacidad mínima de lo que se apaga con el tiempo (cadena, línea de la letra
// siguiente y botón Enviar) cuando se está por acabar el turno. 1 = normal.
export const FADE_MIN_OPACITY = 0.25;

// Puntos que suma cada letra de una palabra válida.
export const POINTS_PER_LETTER = 1;

// Dígitos con los que se muestra el puntaje (13 -> "0013"), como en los arcade.
export const SCORE_DIGITS = 4;

// Demora entre letra y letra cuando una palabra "cae" en la cadena.
export const CHAIN_LETTER_DELAY_MS = 80;
