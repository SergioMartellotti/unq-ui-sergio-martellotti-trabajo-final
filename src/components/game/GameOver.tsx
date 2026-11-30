import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { NOTICES } from "../../constants/messages";
import { ROUTES } from "../../constants/routes";
import { useLeaderboard } from "../../hooks/useLeaderboard";
import type { ScoresLocationState } from "../../interfaces/leaderboard";
import { formatScore } from "../../utils/format";
import { lowestScore, qualifies, rankFor } from "../../utils/leaderboard";
import ArcadeButton from "../ui/ArcadeButton";
import ButtonRow from "../ui/ButtonRow";
import ScreenLayout from "../ui/ScreenLayout";
import TypedLine from "../ui/TypedLine";
import InitialsForm from "./InitialsForm";
import WordChain from "./WordChain";

type GameOverProps = {
  words: string[];
  score: number;
  onPlayAgain: () => void;
};

// Fuera del componente para que sea siempre el mismo array (lo usa el hook de la animación).
const PROMPT_MESSAGES = [NOTICES.TIME_UP];

// Resumen al terminar la partida: cantidad de palabras, puntaje final y la cadena
// completa. Si el puntaje entra al top 10, pide las iniciales para guardarlo.
export default function GameOver({ words, score, onPlayAgain }: GameOverProps) {
  const navigate = useNavigate();
  const { scores, addScore } = useLeaderboard();
  // Se calcula una vez, con el ranking de cuando terminó la partida.
  const [isRecord] = useState(() => qualifies(scores, score));
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Al aparecer, el foco va al título: así un lector de pantalla anuncia que
  // terminó la partida (el input donde estaba el foco ya no existe). Si hay
  // récord, el foco va al campo de las iniciales (autoFocus).
  useEffect(() => {
    if (!isRecord) headingRef.current?.focus();
  }, [isRecord]);

  const handleSave = (initials: string) => {
    const id = addScore({ initials, score, words: words.length });
    const state: ScoresLocationState = { highlightId: id };
    navigate(ROUTES.SCORES, { state });
  };

  return (
    <ScreenLayout spacing="compact">
      {/* Título y línea de terminal juntos, como un solo bloque */}
      <div className="w-full flex flex-col items-center gap-[4px]">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="font-arcade text-[18px] leading-[28px] sm:text-[20px] sm:leading-[32px] text-error text-center uppercase outline-none"
        >
          Fin de la simulacion
        </h1>

        <p className="w-full min-h-[26px]">
          <TypedLine messages={PROMPT_MESSAGES} accessibleText={NOTICES.TIME_UP} loop={false} />
        </p>
      </div>

      <dl className="w-full grid grid-cols-2 gap-[12px] text-center">
        <div className="border-4 border-ink px-[8px] py-[8px] flex flex-col justify-center gap-[4px]">
          <dt className="font-terminal text-[20px] leading-[22px] text-muted">Palabras encadenadas</dt>
          <dd className="font-arcade text-[22px] leading-[30px] sm:text-[26px] text-ink">{words.length}</dd>
        </div>
        <div className="border-4 border-primary px-[8px] py-[8px] flex flex-col justify-center gap-[4px]">
          <dt className="font-terminal text-[20px] leading-[22px] text-muted">Puntaje final</dt>
          <dd className="font-arcade text-[22px] leading-[30px] sm:text-[26px] text-primary">{formatScore(score)}</dd>
        </div>
      </dl>

      {isRecord ? (
        <InitialsForm rank={rankFor(scores, score)} onSave={handleSave} />
      ) : (
        <p className="font-terminal text-[22px] leading-[26px] text-muted text-center">
          {NOTICES.notInTop(formatScore(lowestScore(scores)))}.{" "}
          <Link to={ROUTES.SCORES} className="text-primary underline hover:text-ink">
            Ver puntajes
          </Link>
        </p>
      )}

      <WordChain words={words} layout="vertical" />

      <ButtonRow label="Acciones">
        <ArcadeButton to={ROUTES.HOME}>Volver al inicio</ArcadeButton>
        <ArcadeButton onClick={onPlayAgain} variant="primary">
          Jugar de nuevo
        </ArcadeButton>
      </ButtonRow>
    </ScreenLayout>
  );
}
