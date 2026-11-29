type GameTitleProps = {
  // false (inicio): título principal, grande y en dos líneas.
  // true (partida): una línea chica de "marca"; el título real de esa pantalla es otro.
  compact?: boolean;
};

// Nombre del juego: "Palabras" en verde y "Encadenadas" en blanco.
export default function GameTitle({ compact = false }: GameTitleProps) {
  if (compact) {
    return (
      // aria-hidden: es decorativo, el lector de pantalla ya anuncia el título de la pantalla.
      <p aria-hidden="true" className="font-arcade text-center uppercase text-[14px] leading-[24px] sm:text-[20px] sm:leading-[32px]">
        <span className="text-primary">Palabras</span> <span className="text-ink">Encadenadas</span>
      </p>
    );
  }

  return (
    <h1 className="font-arcade text-center uppercase text-[20px] leading-[36px] sm:text-[32px] sm:leading-[52px]">
      <span className="block text-primary">Palabras</span>{" "}
      <span className="block text-ink">Encadenadas</span>
    </h1>
  );
}
