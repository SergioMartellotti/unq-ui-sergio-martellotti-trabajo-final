import { useState, type FormEvent } from "react";
import { INITIALS_LENGTH } from "../../constants/leaderboard";
import { ERRORS, NOTICES } from "../../constants/messages";
import { isValidInitials, normalizeInitials } from "../../utils/leaderboard";
import ArcadeButton from "../ui/ArcadeButton";

type InitialsFormProps = {
  rank: number; // puesto en el que va a quedar
  onSave: (initials: string) => void;
};

// "Nuevo récord": pide las 3 iniciales, como en las máquinas arcade.
export default function InitialsForm({ rank, onSave }: InitialsFormProps) {
  const [initials, setInitials] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidInitials(initials)) {
      setError(ERRORS.INITIALS_INVALID);
      return;
    }
    onSave(initials);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full flex flex-col items-center gap-[8px]">
      <p className="font-arcade text-[14px] sm:text-[16px] leading-[24px] text-primary text-center uppercase animate-blink motion-reduce:animate-none">
        {NOTICES.newRecord(rank)}
      </p>

      {/* Etiqueta, campo y botón en una fila (si no entran en el celular, el botón baja) */}
      <div className="flex flex-wrap items-end justify-center gap-x-[8px] sm:gap-x-[12px] gap-y-[8px]">
        <label htmlFor="initials" className="font-terminal text-[20px] sm:text-[22px] leading-[40px] text-muted">
          Tus iniciales
        </label>
        <input
          id="initials"
          value={initials}
          // Solo letras, en mayúscula, hasta 3: lo que no sirve no se llega a escribir.
          onChange={(event) => {
            setInitials(normalizeInitials(event.target.value));
            setError(null);
          }}
          maxLength={INITIALS_LENGTH}
          autoFocus
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          enterKeyHint="done"
          aria-invalid={error !== null}
          aria-describedby={error ? "initials-error" : undefined}
          className="w-[84px] sm:w-[96px] bg-transparent border-b-4 border-ink focus:border-primary outline-none
                     font-arcade text-[20px] sm:text-[22px] leading-[36px] text-center text-ink tracking-[2px] caret-primary"
        />
        <ArcadeButton type="submit" variant="primary" size="compact">
          Guardar
        </ArcadeButton>
      </div>

      {/* Alto fijo: los botones de abajo no saltan cuando aparece el error */}
      <div className="min-h-[22px] font-terminal text-[20px] leading-[22px] text-error">
        {error && (
          <p id="initials-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
