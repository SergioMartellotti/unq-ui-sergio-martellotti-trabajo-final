import { ROUTES } from "../../constants/routes";
import ArcadeButton from "../ui/ArcadeButton";
import GameTitle from "../ui/GameTitle";
import ScreenLayout from "../ui/ScreenLayout";

// Pantalla de inicio: el "menú" de la máquina arcade.
export default function Home() {
  return (
    <ScreenLayout>
      <GameTitle />

      <p className="font-terminal text-[24px] leading-[28px] text-muted text-center">
        Encadená palabras antes de que se acabe el tiempo
      </p>

      <nav aria-label="Menú principal" className="w-full flex flex-col items-center gap-[16px]">
        <ArcadeButton to={ROUTES.GAME} variant="primary">
          Iniciar
        </ArcadeButton>
        <ArcadeButton to={ROUTES.RULES}>Reglas</ArcadeButton>
      </nav>

      <p
        aria-hidden="true"
        className="font-arcade text-[12px] text-error uppercase animate-blink motion-reduce:animate-none"
      >
        Insertar ficha
      </p>
    </ScreenLayout>
  );
}
