import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HOME_SUBTITLES } from "../src/constants/texts";
import { renderApp } from "./helpers";

describe("<Home />", () => {
  it("muestra el título y el menú", () => {
    renderApp();

    expect(screen.getByRole("heading", { name: "Palabras Encadenadas" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Iniciar" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Reglas" })).toBeInTheDocument();
  });

  it("el subtítulo explica el juego (texto fijo para lectores de pantalla)", () => {
    renderApp();

    expect(screen.getByText(HOME_SUBTITLES[0])).toBeInTheDocument();
  });

  it("'Iniciar' lleva a la partida", async () => {
    const user = renderApp();

    await user.click(screen.getByRole("link", { name: "Iniciar" }));

    expect(screen.getByRole("heading", { name: "Partida" })).toBeInTheDocument();
  });

  it("'Reglas' lleva a las reglas", async () => {
    const user = renderApp();

    await user.click(screen.getByRole("link", { name: "Reglas" }));

    expect(screen.getByRole("heading", { name: "Reglas del sistema" })).toBeInTheDocument();
  });
});
