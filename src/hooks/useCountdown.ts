import { useCallback, useEffect, useState } from "react";

const MS_PER_SECOND = 1000;

/**
 * Cuenta regresiva de `totalSeconds` segundos, de a un segundo.
 * - No arranca sola: hay que llamar a `restart()` (que también la reinicia).
 * - Al llegar a 0 se detiene y `isExpired` pasa a true.
 * - `fraction` (de 1 a 0) es hacia dónde se tiene que animar la barra durante
 *   el segundo en curso: mientras corre apunta al segundo siguiente, así una
 *   transición de 1 s queda en 0 justo cuando se acaba el tiempo.
 */
export function useCountdown(totalSeconds: number) {
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [started, setStarted] = useState(false);
  // Cambia en cada restart para reprogramar el timeout aunque secondsLeft ya
  // valga totalSeconds (ej. dos palabras válidas en el mismo segundo).
  const [runId, setRunId] = useState(0);

  const isExpired = started && secondsLeft === 0;
  const isRunning = started && !isExpired;

  useEffect(() => {
    if (!isRunning) return;
    const timeoutId = setTimeout(() => setSecondsLeft((s) => s - 1), MS_PER_SECOND);
    return () => clearTimeout(timeoutId);
  }, [isRunning, secondsLeft, runId]);

  const restart = useCallback(() => {
    setSecondsLeft(totalSeconds);
    setStarted(true);
    setRunId((id) => id + 1);
  }, [totalSeconds]);

  const fraction = (isRunning ? secondsLeft - 1 : secondsLeft) / totalSeconds;

  return { secondsLeft, isRunning, isExpired, fraction, restart };
}
