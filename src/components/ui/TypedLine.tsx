import { useTypewriter } from "../../hooks/useTypewriter";
import TerminalLine from "./TerminalLine";

type TypedLineProps = {
  messages: string[];
  // Texto fijo para lectores de pantalla (el animado se oculta: leerían cada letra).
  accessibleText: string;
  loop?: boolean;
};

// Línea de terminal que se va escribiendo sola, con el cursor parpadeando al final.
export default function TypedLine({ messages, accessibleText, loop = true }: TypedLineProps) {
  const typed = useTypewriter(messages, { loop });

  return (
    <>
      <span className="sr-only">{accessibleText}</span>
      <span aria-hidden="true">
        <TerminalLine text={typed} cursor />
      </span>
    </>
  );
}
