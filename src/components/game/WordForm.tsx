import { useState, type FormEvent } from "react";
import ArcadeButton from "../ui/ArcadeButton";
import TimeFade from "../ui/TimeFade";

type WordFormProps = {
  // Recibe la palabra escrita (sin espacios en los bordes). Devuelve true si
  // la palabra fue aceptada: en ese caso se limpia el input para la siguiente.
  onSubmit: (word: string) => Promise<boolean>;
  // true mientras se valida una palabra: se puede seguir escribiendo,
  // pero no se puede mandar otra hasta que llegue la respuesta.
  busy: boolean;
  // Opacidad del botón Enviar: se apaga con el tiempo del turno (1 = normal).
  submitOpacity?: number;
};

// Línea de comandos donde se escribe cada palabra. Se envía con Enter o con el botón.
export default function WordForm({ onSubmit, busy, submitOpacity = 1 }: WordFormProps) {
  const [word, setWord] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = word.trim();
    if (busy || !trimmed) return;

    if (await onSubmit(trimmed)) setWord("");
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col items-center gap-[24px]">
      <div className="w-full flex items-center gap-[12px] border-b-4 border-ink focus-within:border-primary">
        <span aria-hidden="true" className="font-matrix text-[32px] text-primary">
          &gt;
        </span>
        <input
          aria-label="Palabra"
          value={word}
          onChange={(event) => setWord(event.target.value)}
          autoFocus
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="flex-1 min-w-0 bg-transparent py-[8px] outline-none
                     font-terminal text-[36px] leading-[40px] text-ink uppercase caret-primary"
        />
      </div>

      <TimeFade opacity={submitOpacity} className="w-full flex justify-center">
        <ArcadeButton type="submit" variant="primary">
          Enviar
        </ArcadeButton>
      </TimeFade>
    </form>
  );
}
