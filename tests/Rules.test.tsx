import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TURN_SECONDS } from "../src/constants/game";
import { renderApp } from "./helpers";

describe("<Rules />", () => {
  it("explica las reglas con la duración del turno", () => {
    renderApp("/reglas");

    expect(screen.getByRole("heading", { name: "Reglas del sistema" })).toBeInTheDocument();
    expect(screen.getByText(/empezar con la última letra de la anterior/)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`Tenés ${TURN_SECONDS} segundos por turno`))).toBeInTheDocument();
  });

  it("muestra el ejemplo de la consigna con su puntaje", () => {
    renderApp("/reglas");

    expect(screen.getByText("árbol")).toBeInTheDocument();
    expect(screen.getByText("4 + 5 + 4 = 13 puntos")).toBeInTheDocument();
  });

  it("'Volver' lleva al inicio", async () => {
    const user = renderApp("/reglas");

    await user.click(screen.getByRole("link", { name: "Volver" }));

    expect(screen.getByRole("heading", { name: "Palabras Encadenadas" })).toBeInTheDocument();
  });

  it("'Iniciar' lleva a la partida", async () => {
    const user = renderApp("/reglas");

    await user.click(screen.getByRole("link", { name: "Iniciar" }));

    expect(screen.getByRole("heading", { name: "Partida" })).toBeInTheDocument();
  });
});
