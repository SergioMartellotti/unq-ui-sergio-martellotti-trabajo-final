import { HOME_SUBTITLES } from "../../constants/texts";
import TypedLine from "../ui/TypedLine";

// Subtítulo del inicio: los mensajes se escriben y se borran en loop, como en una
// terminal. Para lectores de pantalla queda fijo el primero, que explica el juego.
export default function HomeSubtitle() {
  return (
    <p className="w-full max-w-[480px] min-h-[78px] text-center">
      <TypedLine messages={HOME_SUBTITLES} accessibleText={HOME_SUBTITLES[0]} />
    </p>
  );
}
