import { useLocation } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { SCORES_PROMPT } from "../../constants/texts";
import { useLeaderboard } from "../../hooks/useLeaderboard";
import type { ScoresLocationState } from "../../interfaces/leaderboard";
import { formatScore, formatTwoDigits } from "../../utils/format";
import ArcadeButton from "../ui/ArcadeButton";
import ButtonRow from "../ui/ButtonRow";
import ScreenLayout from "../ui/ScreenLayout";
import TypedLine from "../ui/TypedLine";

// Fuera del componente para que sea siempre el mismo array (lo usa el hook de la animación).
const PROMPT_MESSAGES = [SCORES_PROMPT];

const cellClasses = "py-[8px] px-[4px]";

// Ranking de los 10 mejores puntajes.
export default function Scores() {
  const { scores } = useLeaderboard();
  const highlightId = (useLocation().state as ScoresLocationState | null)?.highlightId;

  return (
    <ScreenLayout>
      <h1 className="font-arcade text-[20px] leading-[32px] text-primary uppercase">Puntajes</h1>

      <p className="w-full min-h-[26px]">
        <TypedLine messages={PROMPT_MESSAGES} accessibleText={SCORES_PROMPT} loop={false} />
      </p>

      {scores.length === 0 ? (
        <p className="font-terminal text-[24px] text-muted text-center">Todavía no hay puntajes</p>
      ) : (
        <table className="w-full border-4 border-ink font-arcade text-[11px] sm:text-[14px] text-center uppercase">
          <caption className="sr-only">Los {scores.length} mejores puntajes</caption>
          <thead className="text-muted">
            <tr className="border-b-4 border-ink">
              <th scope="col" className={cellClasses}>#</th>
              <th scope="col" className={cellClasses}>Jugador</th>
              <th scope="col" className={cellClasses}>Puntos</th>
              <th scope="col" className={cellClasses}>Palabras</th>
            </tr>
          </thead>
          <tbody>
            {scores.map((entry, index) => {
              const isNew = entry.id === highlightId;
              return (
                <tr
                  key={entry.id}
                  aria-current={isNew ? "true" : undefined}
                  className={isNew ? "bg-primary text-screen animate-blink motion-reduce:animate-none" : "text-ink"}
                >
                  <td className={cellClasses}>{formatTwoDigits(index + 1)}</td>
                  <td className={cellClasses}>{entry.initials}</td>
                  <td className={`${cellClasses} ${isNew ? "" : "text-primary"}`}>{formatScore(entry.score)}</td>
                  <td className={cellClasses}>{formatTwoDigits(entry.words)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}

      <ButtonRow label="Acciones">
        <ArcadeButton to={ROUTES.HOME}>Volver</ArcadeButton>
        <ArcadeButton to={ROUTES.GAME} variant="primary">
          Jugar
        </ArcadeButton>
      </ButtonRow>
    </ScreenLayout>
  );
}
