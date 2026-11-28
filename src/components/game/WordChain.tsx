import { CHAIN_LETTER_DELAY_MS } from "../../constants/game";

type WordChainProps = {
  words: string[];
};

// Cadena de palabras válidas, como la lluvia de Matrix: cada palabra es una
// columna verde que se escribe de arriba hacia abajo, letra por letra.
// La última letra de la última palabra queda resaltada: es la letra con la
// que tiene que empezar la siguiente.
export default function WordChain({ words }: WordChainProps) {
  return (
    <ol
      aria-label="Cadena de palabras"
      className="w-full flex flex-wrap justify-center items-start gap-x-[16px] gap-y-[24px]
                 font-terminal text-[28px] leading-[26px] text-primary uppercase"
    >
      {words.map((word, wordIndex) => {
        const isLastWord = wordIndex === words.length - 1;
        const letters = [...word];

        return (
          // La cadena solo crece al final, así que el índice es una key estable.
          <li key={wordIndex} className="flex flex-col items-center">
            {/* Para lectores de pantalla (y tests), la palabra entera; las letras sueltas se ocultan */}
            <span className="sr-only">{word}</span>
            {letters.map((letter, letterIndex) => {
              const isNextLetter = isLastWord && letterIndex === letters.length - 1;
              return (
                <span
                  key={letterIndex}
                  aria-hidden="true"
                  style={{ animationDelay: `${letterIndex * CHAIN_LETTER_DELAY_MS}ms` }}
                  className={`animate-drop motion-reduce:animate-none w-[24px] text-center
                              ${isNextLetter ? "bg-ink text-screen" : ""}`}
                >
                  {letter}
                </span>
              );
            })}
          </li>
        );
      })}
    </ol>
  );
}
