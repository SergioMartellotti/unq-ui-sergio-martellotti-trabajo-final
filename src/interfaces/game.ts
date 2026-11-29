// Estado de la partida (ver hooks/useGame.ts).
export type GameStatus = "waiting" | "playing" | "over";

// Resultado de la última palabra enviada, para mostrar debajo del input.
export type Feedback = {
  type: "success" | "error";
  text: string;
};
