// Título del juego: "Palabras" en verde y "Encadenadas" en blanco.
export default function GameTitle() {
  return (
    <h1 className="font-arcade text-center uppercase text-[20px] leading-[36px] sm:text-[32px] sm:leading-[52px]">
      <span className="block text-primary">Palabras</span>{" "}
      <span className="block text-ink">Encadenadas</span>
    </h1>
  );
}
