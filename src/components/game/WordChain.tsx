import { CHAIN_LETTER_DELAY_MS } from "../../constants/game";
import TimeFade from "../ui/TimeFade";

type WordChainLayout = "inline" | "vertical";

type WordChainProps = {
  words: string[];
  // inline (partida): una palabra al lado de la otra, separadas por "•", y
  // cuando no entran bajan de renglón; se lee rápido mientras se juega.
  // vertical (fin de partida): cada palabra es una columna, como la lluvia de Matrix.
  layout?: WordChainLayout;
  // Opacidad de las palabras (se apagan con el tiempo del turno). El marco no se apaga.
  opacity?: number;
};

const listClasses: Record<WordChainLayout, string> = {
  // min-h: 3 renglones de 32px.
  inline: "min-h-[96px] flex flex-wrap justify-center content-start items-baseline gap-y-[4px] leading-[32px]",
  // min-h: 5 letras de 26px.
  vertical: "min-h-[130px] flex flex-wrap justify-center items-start gap-x-[16px] gap-y-[24px] leading-[26px]",
};

const wordClasses: Record<WordChainLayout, string> = {
  inline: "flex items-baseline",
  vertical: "flex flex-col items-center",
};

// Cadena de palabras válidas, dentro de un marco blanco que arranca con un alto
// mínimo y crece solo a medida que hacen falta más renglones (o letras).
// Las letras aparecen una tras otra; la última letra de la última palabra queda
// resaltada: es la letra con la que tiene que empezar la siguiente.
export default function WordChain({ words, layout = "inline", opacity = 1 }: WordChainProps) {
  return (
    <div className="w-full border-4 border-ink p-[12px] sm:p-[16px]">
      <TimeFade opacity={opacity} testId="chain-wrapper">
        <ol
          aria-label="Cadena de palabras"
          className={`${listClasses[layout]} font-terminal text-[28px] text-primary uppercase`}
        >
          {words.map((word, wordIndex) => {
            const isLastWord = wordIndex === words.length - 1;
            const letters = [...word];

            return (
              // La cadena solo crece al final, así que el índice es una key estable.
              <li key={wordIndex} className={wordClasses[layout]}>
                {/* Para lectores de pantalla (y tests), la palabra entera; las letras sueltas se ocultan */}
                <span className="sr-only">{word}</span>
                {letters.map((letter, letterIndex) => {
                  const isNextLetter = isLastWord && letterIndex === letters.length - 1;
                  return (
                    <span
                      key={letterIndex}
                      aria-hidden="true"
                      style={{ animationDelay: `${letterIndex * CHAIN_LETTER_DELAY_MS}ms` }}
                      className={`animate-drop motion-reduce:animate-none text-center
                                  ${layout === "vertical" ? "w-[24px]" : ""}
                                  ${isNextLetter ? "bg-ink text-screen" : ""}`}
                    >
                      {letter}
                    </span>
                  );
                })}
                {layout === "inline" && !isLastWord && (
                  <span aria-hidden="true" className="mx-[10px] text-muted">
                    •
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </TimeFade>
    </div>
  );
}
