import { ROUTES } from "../../constants/routes";
import ArcadeButton from "../ui/ArcadeButton";
import ScreenLayout from "../ui/ScreenLayout";

// Pantalla de la partida. Por ahora es un esqueleto: la lógica del juego
// (input, timer, puntaje y cadena) se agrega en los próximos pasos.
export default function Game() {
  return (
    <ScreenLayout>
      <h1 className="font-arcade text-[20px] leading-[32px] text-primary uppercase">Partida</h1>
      <p className="font-terminal text-[24px] text-muted">Próximamente</p>
      <ArcadeButton to={ROUTES.HOME}>Volver</ArcadeButton>
    </ScreenLayout>
  );
}
