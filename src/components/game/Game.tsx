import { useMemo } from "react";
import { FADE_MIN_OPACITY } from "../../constants/game";
import { NOTICES } from "../../constants/messages";
import { ROUTES } from "../../constants/routes";
import type { GameStatus } from "../../interfaces/game";
import { useGame } from "../../hooks/useGame";
import { lastLetter } from "../../utils/word";
import ArcadeButton from "../ui/ArcadeButton";
import ScreenLayout from "../ui/ScreenLayout";
import TimeFade from "../ui/TimeFade";
import TypedLine from "../ui/TypedLine";
import ScoreBoard from "./ScoreBoard";
import TimerBar from "./TimerBar";
import WordChain from "./WordChain";
import WordForm from "./WordForm";

// Línea "del sistema" según el estado de la partida.
function promptFor(status: GameStatus, lastWord: string | undefined): string {
  if (status === "over") return NOTICES.TIME_UP;
  return lastWord ? NOTICES.nextLetter(lastLetter(lastWord)) : NOTICES.WAITING_FIRST_WORD;
}

// Pantalla de la partida. Las reglas y el estado están en useGame; acá solo se muestran.
export default function Game() {
  const { status, words, lastWord, score, validating, feedback, secondsLeft, timeFraction, submitWord } =
    useGame();

  const prompt = promptFor(status, lastWord);
  // Mismo array mientras no cambie el texto (el hook de la animación lo usa como dependencia).
  const promptMessages = useMemo(() => [prompt], [prompt]);

  // La cadena, la línea de la letra siguiente y el botón Enviar se van apagando
  // a medida que pasa el tiempo y vuelven con cada palabra válida.
  const fadeOpacity = FADE_MIN_OPACITY + (1 - FADE_MIN_OPACITY) * timeFraction;
  // Al terminar, la línea avisa que se acabó el tiempo: tiene que leerse bien.
  const promptOpacity = status === "over" ? 1 : fadeOpacity;

  return (
    <ScreenLayout>
      <h1 className="font-arcade text-[20px] leading-[32px] text-primary uppercase">Partida</h1>

      <ScoreBoard score={score} wordCount={words.length} />

      <TimerBar secondsLeft={secondsLeft} fraction={timeFraction} running={status === "playing"} />

      <TimeFade opacity={promptOpacity} testId="prompt-wrapper" className="w-full">
        <p className="min-h-[26px]">
          {/* key: cuando cambia el texto, la línea se vuelve a escribir desde cero */}
          <TypedLine key={prompt} messages={promptMessages} accessibleText={prompt} loop={false} />
        </p>
      </TimeFade>

      {status === "over" ? (
        <p role="alert" className="font-arcade text-[16px] leading-[28px] text-error text-center uppercase">
          Fin de la simulacion
        </p>
      ) : (
        <WordForm onSubmit={submitWord} busy={validating} submitOpacity={fadeOpacity} />
      )}

      {/* Alto fijo: el resto de la pantalla no salta cuando aparece o cambia el mensaje */}
      <div className="w-full min-h-[56px] font-terminal text-[24px] leading-[28px] text-center">
        {validating && status !== "over" && (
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

      <TimeFade opacity={fadeOpacity} testId="chain-wrapper" className="w-full">
        <WordChain words={words} />
      </TimeFade>

      <ArcadeButton to={ROUTES.HOME}>Volver</ArcadeButton>
    </ScreenLayout>
  );
}
