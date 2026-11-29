import { formatScore, formatTwoDigits } from "../../utils/format";

type ScoreBoardProps = {
  score: number;
  wordCount: number;
};

// Marcador tipo arcade: cantidad de palabras y puntaje, con ceros adelante.
export default function ScoreBoard({ score, wordCount }: ScoreBoardProps) {
  return (
    <dl className="w-full flex justify-between font-arcade text-[12px] leading-[20px] uppercase">
      <div className="flex gap-[12px]">
        <dt className="text-muted">Palabras</dt>
        <dd className="text-ink">{formatTwoDigits(wordCount)}</dd>
      </div>
      <div className="flex gap-[12px]">
        <dt className="text-muted">Puntos</dt>
        <dd className="text-primary">{formatScore(score)}</dd>
      </div>
    </dl>
  );
}
