import { TURN_SECONDS } from "../../constants/game";
import { ROUTES } from "../../constants/routes";
import { RULES_PROMPT } from "../../constants/texts";
import { formatTwoDigits } from "../../utils/format";
import ArcadeButton from "../ui/ArcadeButton";
import ButtonRow from "../ui/ButtonRow";
import ScreenLayout from "../ui/ScreenLayout";
import TypedLine from "../ui/TypedLine";

// Se define fuera del componente para que sea siempre el mismo array
// (el hook de la animación lo usa como dependencia).
const PROMPT_MESSAGES = [RULES_PROMPT];

const RULES = [
  "Escribí cualquier palabra para empezar la cadena.",
  "Cada palabra nueva tiene que empezar con la última letra de la anterior.",
  "Tiene que existir en el diccionario español y no podés repetirla.",
  'Las tildes no cuentan: "mamá" encadena con la "a", y "árbol" y "arbol" son la misma palabra. (Ver ejemplo ↓)',
  "Cada letra de una palabra válida suma 1 punto.",
  `Tenés ${TURN_SECONDS} segundos por turno. El tiempo arranca con la primera palabra y vuelve a ${TURN_SECONDS} con cada palabra válida.`,
  "Las palabras inválidas no suman puntos ni reinician el tiempo.",
  "Si el tiempo llega a 0, el sistema te desconecta y termina la partida.",
];

// Ejemplo de la consigna, en verde igual que la cadena del juego.
const EXAMPLE = ["casa", "árbol", "luna"];

export default function Rules() {
  return (
    <ScreenLayout>
      <h1 className="font-arcade text-[20px] leading-[32px] text-primary text-center uppercase">
        Reglas del sistema
      </h1>

      {/* min-h: reserva el alto de la línea para que no salte mientras se escribe */}
      <p className="w-full min-h-[26px]">
        <TypedLine messages={PROMPT_MESSAGES} accessibleText={RULES_PROMPT} loop={false} />
      </p>

      <ol className="w-full flex flex-col gap-[12px] font-terminal text-[22px] leading-[26px] text-ink">
        {RULES.map((rule, index) => (
          <li key={rule} className="flex gap-[12px]">
            <span aria-hidden="true" className="font-matrix text-[18px] text-primary shrink-0">
              [{formatTwoDigits(index + 1)}]
            </span>
            <span>{rule}</span>
          </li>
        ))}
      </ol>

      <section aria-label="Ejemplo" className="w-full border-4 border-ink p-[16px] flex flex-col gap-[8px]">
        <p className="font-arcade text-[12px] text-muted uppercase">Ejemplo</p>
        <p className="font-terminal text-[28px] leading-[32px] uppercase">
          {EXAMPLE.map((word, index) => (
            <span key={word}>
              {index > 0 && <span className="text-muted"> → </span>}
              <span className="text-primary">{word}</span>
            </span>
          ))}
        </p>
        <p className="font-terminal text-[22px] leading-[26px] text-muted">4 + 5 + 4 = 13 puntos</p>
      </section>

      <ButtonRow label="Acciones">
        <ArcadeButton to={ROUTES.HOME}>Volver</ArcadeButton>
        <ArcadeButton to={ROUTES.GAME} variant="primary">
          Iniciar
        </ArcadeButton>
      </ButtonRow>
    </ScreenLayout>
  );
}
