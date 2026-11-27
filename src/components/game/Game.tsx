import { useState } from "react";
import { ERRORS, NOTICES } from "../../constants/messages";
import { ROUTES } from "../../constants/routes";
import { wordExists } from "../../services/wordService";
import { normalizeWord } from "../../utils/word";
import ArcadeButton from "../ui/ArcadeButton";
import ScreenLayout from "../ui/ScreenLayout";
import TypedLine from "../ui/TypedLine";
import WordForm from "./WordForm";

type Feedback = {
  type: "success" | "error";
  text: string;
};

// Fuera del componente para que sea siempre el mismo array (lo usa el hook de la animación).
const PROMPT_MESSAGES = [NOTICES.WAITING_FIRST_WORD];

// Pantalla de la partida. Por ahora valida cada palabra contra la API y
// muestra el resultado; la cadena, el puntaje y el timer vienen después.
export default function Game() {
  const [validating, setValidating] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const handleSubmit = async (rawWord: string): Promise<boolean> => {
    const word = normalizeWord(rawWord);
    setValidating(true);
    setFeedback(null);

    try {
      if (await wordExists(word)) {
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

      <p className="w-full min-h-[26px]">
        <TypedLine messages={PROMPT_MESSAGES} accessibleText={NOTICES.WAITING_FIRST_WORD} loop={false} />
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

      <ArcadeButton to={ROUTES.HOME}>Volver</ArcadeButton>
    </ScreenLayout>
  );
}
