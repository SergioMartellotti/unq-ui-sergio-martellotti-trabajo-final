import { useMemo, useState } from "react";
import { ERRORS, NOTICES } from "../../constants/messages";
import { ROUTES } from "../../constants/routes";
import { wordExists } from "../../services/wordService";
import { followsChain, isRepeated, lastLetter, normalizeWord, totalScore } from "../../utils/word";
import ArcadeButton from "../ui/ArcadeButton";
import ScreenLayout from "../ui/ScreenLayout";
import TypedLine from "../ui/TypedLine";
import ScoreBoard from "./ScoreBoard";
import WordChain from "./WordChain";
import WordForm from "./WordForm";

type Feedback = {
  type: "success" | "error";
  text: string;
};

// Pantalla de la partida. Valida cada palabra (repetida, encadenamiento y API),
// arma la cadena y muestra el puntaje; el timer viene después.
export default function Game() {
  const [words, setWords] = useState<string[]>([]);
  const [validating, setValidating] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const lastWord = words.at(-1);
  const prompt = lastWord ? NOTICES.nextLetter(lastLetter(lastWord)) : NOTICES.WAITING_FIRST_WORD;
  // Mismo array mientras no cambie el texto (el hook de la animación lo usa como dependencia).
  const promptMessages = useMemo(() => [prompt], [prompt]);

  const handleSubmit = async (rawWord: string): Promise<boolean> => {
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
      if (await wordExists(word)) {
        setWords((current) => [...current, word]);
        setFeedback({ type: "success", text: NOTICES.wordAccepted(word) });
        return true;
      }
      setFeedback({ type: "error", text: ERRORS.WORD_NOT_FOUND });
      return false;
    } catch (err) {
      setFeedback({ type: "error", text: err instanceof Error ? err.message : ERRORS.VALIDATION_FAILED });
      return false;
    } finally {
      setValidating(false);
    }
  };

  return (
    <ScreenLayout>
      <h1 className="font-arcade text-[20px] leading-[32px] text-primary uppercase">Partida</h1>

      <ScoreBoard score={totalScore(words)} wordCount={words.length} />

      <p className="w-full min-h-[26px]">
        {/* key: cuando cambia el texto, la línea se vuelve a escribir desde cero */}
        <TypedLine key={prompt} messages={promptMessages} accessibleText={prompt} loop={false} />
      </p>

      <WordForm onSubmit={handleSubmit} busy={validating} />

      {/* Alto fijo: el resto de la pantalla no salta cuando aparece o cambia el mensaje */}
      <div className="w-full min-h-[56px] font-terminal text-[24px] leading-[28px] text-center">
        {validating && (
          <p role="status" className="text-muted animate-blink motion-reduce:animate-none">
            {NOTICES.VALIDATING}
          </p>
        )}
        {feedback?.type === "success" && (
          <p role="status" className="text-primary">
            {feedback.text}
          </p>
        )}
        {feedback?.type === "error" && (
          <p role="alert" className="text-error">
            {feedback.text}
          </p>
        )}
      </div>

      <WordChain words={words} />

      <ArcadeButton to={ROUTES.HOME}>Volver</ArcadeButton>
    </ScreenLayout>
  );
}
