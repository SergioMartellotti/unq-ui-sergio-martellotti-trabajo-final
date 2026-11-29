import { useMemo, useState } from "react";
import { FADE_MIN_OPACITY } from "../../constants/game";
import { NOTICES } from "../../constants/messages";
import { ROUTES } from "../../constants/routes";
import { useGame } from "../../hooks/useGame";
import { lastLetter } from "../../utils/word";
import ArcadeButton from "../ui/ArcadeButton";
import ScreenLayout from "../ui/ScreenLayout";
import TimeFade from "../ui/TimeFade";
import TypedLine from "../ui/TypedLine";
import GameOver from "./GameOver";
import ScoreBoard from "./ScoreBoard";
import TimerBar from "./TimerBar";
import WordChain from "./WordChain";
import WordForm from "./WordForm";

// Pantalla de la partida. El `key` hace que "Jugar de nuevo" arranque una
// partida desde cero: React descarta la anterior con todo su estado (palabras,
// timer, mensajes) y monta una nueva.
export default function Game() {
  const [gameNumber, setGameNumber] = useState(0);
  return <GameSession key={gameNumber} onPlayAgain={() => setGameNumber((n) => n + 1)} />;
}

// Una partida. Las reglas y el estado están en useGame; acá solo se muestran.
function GameSession({ onPlayAgain }: { onPlayAgain: () => void }) {
  const { status, words, lastWord, score, validating, feedback, secondsLeft, timeFraction, submitWord } =
    useGame();

  const prompt = lastWord ? NOTICES.nextLetter(lastLetter(lastWord)) : NOTICES.WAITING_FIRST_WORD;
  // Mismo array mientras no cambie el texto (el hook de la animación lo usa como dependencia).
  const promptMessages = useMemo(() => [prompt], [prompt]);

  if (status === "over") {
    return <GameOver words={words} score={score} onPlayAgain={onPlayAgain} />;
  }

  // La cadena, la línea de la letra siguiente y el botón Enviar se van apagando
  // a medida que pasa el tiempo y vuelven con cada palabra válida.
  const fadeOpacity = FADE_MIN_OPACITY + (1 - FADE_MIN_OPACITY) * timeFraction;

  return (
    <ScreenLayout>
      <h1 className="font-arcade text-[20px] leading-[32px] text-primary uppercase">Partida</h1>

      <ScoreBoard score={score} wordCount={words.length} />

      <TimerBar secondsLeft={secondsLeft} fraction={timeFraction} running={status === "playing"} />

      <TimeFade opacity={fadeOpacity} testId="prompt-wrapper" className="w-full">
        <p className="min-h-[26px]">
          {/* key: cuando cambia el texto, la línea se vuelve a escribir desde cero */}
          <TypedLine key={prompt} messages={promptMessages} accessibleText={prompt} loop={false} />
        </p>
      </TimeFade>

      <WordForm onSubmit={submitWord} busy={validating} submitOpacity={fadeOpacity} />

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

      <TimeFade opacity={fadeOpacity} testId="chain-wrapper" className="w-full">
        <WordChain words={words} />
      </TimeFade>

      <ArcadeButton to={ROUTES.HOME}>Volver</ArcadeButton>
    </ScreenLayout>
  );
}
