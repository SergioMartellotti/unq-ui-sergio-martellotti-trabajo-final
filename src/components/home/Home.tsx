import { ROUTES } from "../../constants/routes";
import ArcadeButton from "../ui/ArcadeButton";
import GameTitle from "../ui/GameTitle";
import ScreenLayout from "../ui/ScreenLayout";
import HomeSubtitle from "./HomeSubtitle";

// Pantalla de inicio: el "menú" de la máquina arcade.
export default function Home() {
  return (
    <ScreenLayout>
      <GameTitle />

      <HomeSubtitle />

      <nav aria-label="Menú principal" className="w-full flex flex-col items-center gap-[16px]">
        <ArcadeButton to={ROUTES.GAME} variant="primary">
          Iniciar
        </ArcadeButton>
        <ArcadeButton to={ROUTES.RULES}>Reglas</ArcadeButton>
        <ArcadeButton to={ROUTES.SCORES}>Puntajes</ArcadeButton>
      </nav>

      <p
        aria-hidden="true"
        className="font-arcade text-[12px] text-error uppercase animate-blink motion-reduce:animate-none"
      >
        Presiona iniciar
      </p>
    </ScreenLayout>
  );
}
