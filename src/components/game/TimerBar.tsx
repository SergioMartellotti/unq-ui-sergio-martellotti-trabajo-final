import { TIMER_WARNING_SECONDS, TURN_SECONDS } from "../../constants/game";
import { formatTwoDigits } from "../../utils/format";

type TimerBarProps = {
  secondsLeft: number;
  // De 1 a 0: ancho hacia el que se anima la barra (ver useCountdown).
  fraction: number;
  running: boolean;
};

// Barra de tiempo del turno, estilo arcade. Se achica de forma continua
// (transición de 1 s por cada segundo) y en los últimos segundos se pone
// amarilla y parpadea.
export default function TimerBar({ secondsLeft, fraction, running }: TimerBarProps) {
  const warning = running && secondsLeft <= TIMER_WARNING_SECONDS;
  const color = warning ? "bg-error" : "bg-ink";

  return (
    <div className="w-full flex items-center gap-[12px]">
      <div
        role="progressbar"
        aria-label="Tiempo restante"
        aria-valuemin={0}
        aria-valuemax={TURN_SECONDS}
        aria-valuenow={secondsLeft}
        aria-valuetext={`${secondsLeft} segundos`}
        className={`flex-1 h-[20px] border-4 p-[2px] ${warning ? "border-error" : "border-ink"}`}
      >
        <div
          style={{ width: `${fraction * 100}%` }}
          className={`h-full ${color} transition-[width] duration-1000 ease-linear motion-reduce:transition-none
                      ${warning ? "animate-blink motion-reduce:animate-none" : ""}`}
        />
      </div>
      <span
        aria-hidden="true"
        className={`w-[56px] text-right font-arcade text-[14px] ${warning ? "text-error" : "text-ink"}`}
      >
        {formatTwoDigits(secondsLeft)}s
      </span>
    </div>
  );
}
