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
    // Input y botón en la misma fila: así ocupa menos alto y en el celular
    // queda todo arriba del teclado.
    <form onSubmit={handleSubmit} className="w-full flex items-end gap-[12px]">
      <div className="flex-1 min-w-0 flex items-center gap-[8px] border-b-4 border-ink focus-within:border-primary">
        <span aria-hidden="true" className="font-matrix text-[28px] sm:text-[32px] text-primary">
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
          // En el celular, la tecla Enter del teclado muestra "enviar" en vez de "siguiente".
          enterKeyHint="send"
          className="flex-1 min-w-0 bg-transparent py-[6px] outline-none
                     font-terminal text-[30px] leading-[36px] sm:text-[36px] sm:leading-[40px]
                     text-ink uppercase caret-primary"
        />
      </div>

      <TimeFade opacity={submitOpacity} className="shrink-0">
        <ArcadeButton type="submit" variant="primary" size="compact">
          Enviar
        </ArcadeButton>
      </TimeFade>
    </form>
  );
}
