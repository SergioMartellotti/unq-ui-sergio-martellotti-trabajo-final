import { useEffect, useRef, useState } from "react";
import { TURN_SECONDS } from "../constants/game";
import { ERRORS, NOTICES } from "../constants/messages";
import type { Feedback, GameStatus } from "../interfaces/game";
import { wordExists } from "../services/wordService";
import { followsChain, isRepeated, lastLetter, normalizeWord, totalScore } from "../utils/word";
import { useCountdown } from "./useCountdown";

/**
 * Estado y reglas de una partida:
 * - "waiting": todavía no hay palabras válidas; el tiempo no corre.
 * - "playing": el tiempo corre y vuelve a TURN_SECONDS con cada palabra válida.
 * - "over": el tiempo llegó a 0; no se aceptan más palabras.
 */
export function useGame() {
  const [words, setWords] = useState<string[]>([]);
  const [validating, setValidating] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const countdown = useCountdown(TURN_SECONDS);

  const status: GameStatus = countdown.isExpired ? "over" : words.length > 0 ? "playing" : "waiting";
  const lastWord = words.at(-1);

  // La respuesta de la API llega después de un await: para saber si en el medio
  // se terminó la partida hace falta el valor actual, no el de cuando se envió.
  const isOverRef = useRef(false);
  useEffect(() => {
    isOverRef.current = status === "over";
  }, [status]);

  // Devuelve true si la palabra se agregó a la cadena (el formulario se limpia).
  const submitWord = async (rawWord: string): Promise<boolean> => {
    if (status === "over") return false;
    const word = normalizeWord(rawWord);

    // Primero lo que se puede chequear sin la API: así no se hace un request
    // que igual va a fallar y el error aparece al instante.
    if (isRepeated(words, word)) {
      setFeedback({ type: "error", text: ERRORS.WORD_REPEATED });
      return false;
    }
    if (!followsChain(lastWord, word)) {
      setFeedback({ type: "error", text: ERRORS.chainBroken(lastLetter(lastWord ?? "")) });
      return false;
    }

    setValidating(true);
    setFeedback(null);
    try {
      const exists = await wordExists(word);
      // Si el tiempo se acabó mientras se esperaba la API, la palabra no cuenta.
      if (isOverRef.current) return false;

      if (exists) {
        setWords((current) => [...current, word]);
        setFeedback({ type: "success", text: NOTICES.wordAccepted(word) });
        countdown.restart();
        return true;
      }
      setFeedback({ type: "error", text: ERRORS.WORD_NOT_FOUND });
      return false;
    } catch (err) {
      if (!isOverRef.current) {
        setFeedback({ type: "error", text: err instanceof Error ? err.message : ERRORS.VALIDATION_FAILED });
      }
      return false;
    } finally {
      setValidating(false);
    }
  };

  return {
    status,
    words,
    lastWord,
    score: totalScore(words),
    validating,
    // Al terminar la partida los mensajes de la última palabra ya no aplican.
    feedback: status === "over" ? null : feedback,
    secondsLeft: countdown.secondsLeft,
    timeFraction: countdown.fraction,
    submitWord,
  };
}
