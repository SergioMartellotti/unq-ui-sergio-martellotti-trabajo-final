import { useEffect, useState } from "react";
import { TYPEWRITER } from "../constants/texts";

type TypewriterState = {
  index: number; // mensaje actual
  chars: number; // cuántas letras del mensaje se ven
  deleting: boolean;
};

type TypewriterOptions = {
  // true (default): al terminar el último mensaje lo borra y vuelve a empezar.
  // false: escribe los mensajes una sola vez y el último queda escrito.
  loop?: boolean;
};

const INITIAL_STATE: TypewriterState = { index: 0, chars: 0, deleting: false };

// true cuando el último mensaje ya se terminó de escribir.
function isLastMessageComplete(state: TypewriterState, messages: string[]): boolean {
  const isLast = state.index === messages.length - 1;
  return isLast && !state.deleting && state.chars === messages[state.index].length;
}

// Calcula el próximo paso de la animación y cuánto esperar antes de mostrarlo.
function nextStep(state: TypewriterState, messages: string[]): [TypewriterState, number] {
  const text = messages[state.index];

  if (!state.deleting) {
    return state.chars < text.length
      ? [{ ...state, chars: state.chars + 1 }, TYPEWRITER.TYPE_MS]
      : [{ ...state, deleting: true }, TYPEWRITER.PAUSE_MS];
  }
  return state.chars > 0
    ? [{ ...state, chars: state.chars - 1 }, TYPEWRITER.DELETE_MS]
    : [{ index: (state.index + 1) % messages.length, chars: 0, deleting: false }, TYPEWRITER.TYPE_MS];
}

function prefersReducedMotion(): boolean {
  // jsdom (tests) no implementa matchMedia
  return typeof window.matchMedia === "function"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Escribe los mensajes letra por letra, los borra y pasa al siguiente.
 * Con `loop: false` se detiene cuando termina de escribir el último.
 * Devuelve el texto visible en cada momento. Si el sistema pide reducir
 * animaciones, devuelve el mensaje que corresponde completo y no anima.
 */
export function useTypewriter(messages: string[], { loop = true }: TypewriterOptions = {}): string {
  const [reducedMotion] = useState(prefersReducedMotion);
  const [state, setState] = useState(INITIAL_STATE);

  useEffect(() => {
    if (reducedMotion) return;
    if (!loop && isLastMessageComplete(state, messages)) return;

    const [next, delay] = nextStep(state, messages);
    const timeoutId = setTimeout(() => setState(next), delay);
    return () => clearTimeout(timeoutId);
  }, [state, messages, loop, reducedMotion]);

  if (reducedMotion) return loop ? messages[0] : messages[messages.length - 1];
  return messages[state.index].slice(0, state.chars);
}
