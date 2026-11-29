import { useEffect, useRef } from "react";
import { NOTICES } from "../../constants/messages";
import { ROUTES } from "../../constants/routes";
import { formatScore } from "../../utils/format";
import ArcadeButton from "../ui/ArcadeButton";
import ButtonRow from "../ui/ButtonRow";
import ScreenLayout from "../ui/ScreenLayout";
import TypedLine from "../ui/TypedLine";
import WordChain from "./WordChain";

type GameOverProps = {
  words: string[];
  score: number;
  onPlayAgain: () => void;
};

// Fuera del componente para que sea siempre el mismo array (lo usa el hook de la animación).
const PROMPT_MESSAGES = [NOTICES.TIME_UP];

// Resumen al terminar la partida: cantidad de palabras, puntaje final y la cadena completa.
export default function GameOver({ words, score, onPlayAgain }: GameOverProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Al aparecer, el foco va al título: así un lector de pantalla anuncia que
  // terminó la partida (el input donde estaba el foco ya no existe).
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <ScreenLayout>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="font-arcade text-[20px] leading-[36px] text-error text-center uppercase outline-none"
      >
        Fin de la simulacion
      </h1>

      <p className="w-full min-h-[26px]">
        <TypedLine messages={PROMPT_MESSAGES} accessibleText={NOTICES.TIME_UP} loop={false} />
      </p>

      <dl className="w-full grid grid-cols-2 gap-[16px] text-center">
        <div className="border-4 border-ink p-[16px] flex flex-col gap-[12px]">
          <dt className="font-terminal text-[22px] text-muted">Palabras encadenadas</dt>
          <dd className="font-arcade text-[28px] text-ink">{words.length}</dd>
        </div>
        <div className="border-4 border-primary p-[16px] flex flex-col gap-[12px]">
          <dt className="font-terminal text-[22px] text-muted">Puntaje final</dt>
          <dd className="font-arcade text-[28px] text-primary">{formatScore(score)}</dd>
        </div>
      </dl>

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
