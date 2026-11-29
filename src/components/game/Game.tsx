import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FADE_MIN_OPACITY } from "../../constants/game";
import { NOTICES } from "../../constants/messages";
import { ROUTES } from "../../constants/routes";
import { useGame } from "../../hooks/useGame";
import { lastLetter } from "../../utils/word";
import GameTitle from "../ui/GameTitle";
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
    // Arriba de todo: en el celular el teclado tapa la mitad de abajo de la pantalla.
    <ScreenLayout align="top">
      {/* Nombre del juego (decorativo) y debajo el título de la pantalla. */}
      <div className="flex flex-col items-center gap-[4px]">
        <GameTitle compact />
        <h1 className="font-arcade text-[12px] leading-[20px] sm:text-[14px] text-muted uppercase">Partida</h1>
      </div>

      <div className="w-full flex flex-wrap items-center justify-between gap-x-[16px] gap-y-[8px]">
        <Link
          to={ROUTES.HOME}
          className="font-arcade text-[10px] sm:text-[12px] leading-[20px] text-muted uppercase
                     hover:text-primary focus-visible:outline-4 focus-visible:outline-error"
        >
          <span aria-hidden="true">&lt; </span>Salir
        </Link>
        <ScoreBoard score={score} wordCount={words.length} />
      </div>

      <TimerBar secondsLeft={secondsLeft} fraction={timeFraction} running={status === "playing"} />

      <TimeFade opacity={fadeOpacity} testId="prompt-wrapper" className="w-full">
        <p className="min-h-[26px]">
          {/* key: cuando cambia el texto, la línea se vuelve a escribir desde cero */}
          <TypedLine key={prompt} messages={promptMessages} accessibleText={prompt} loop={false} />
        </p>
      </TimeFade>

      <WordForm onSubmit={submitWord} busy={validating} submitOpacity={fadeOpacity} />

      {/* Alto fijo: el resto de la pantalla no salta cuando aparece o cambia el mensaje */}
      <div className="w-full min-h-[48px] sm:min-h-[56px] font-terminal text-[20px] leading-[24px] sm:text-[24px] sm:leading-[28px] text-center">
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
    </ScreenLayout>
  );
}
