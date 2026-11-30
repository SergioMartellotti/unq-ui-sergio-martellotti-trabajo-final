import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DEFAULT_SCORES, LEADERBOARD_STORAGE_KEY } from "../src/constants/leaderboard";
import { renderApp } from "./helpers";

function rows() {
  // La primera fila es el encabezado.
  return within(screen.getByRole("table")).getAllByRole("row").slice(1);
}

describe("<Scores />", () => {
  it("'Puntajes' del menú lleva a la tabla", async () => {
    const user = renderApp();

    await user.click(screen.getByRole("link", { name: "Puntajes" }));

    expect(screen.getByRole("heading", { name: "Puntajes" })).toBeInTheDocument();
  });

  it("la primera vez muestra los puntajes de base, de mayor a menor", () => {
    renderApp("/puntajes");

    expect(rows()).toHaveLength(DEFAULT_SCORES.length);
    expect(rows()[0]).toHaveTextContent("01NEO006009");
    expect(rows()[4]).toHaveTextContent("AIC");
  });

  it("muestra lo que está guardado en el navegador", () => {
    localStorage.setItem(
      LEADERBOARD_STORAGE_KEY,
      JSON.stringify([{ id: "a", initials: "SMA", score: 77, words: 9, date: "2026-11-30T00:00:00.000Z" }]),
    );
    renderApp("/puntajes");

    expect(rows()).toHaveLength(1);
    expect(rows()[0]).toHaveTextContent("SMA");
  });

  it("si la tabla quedó vacía lo indica", () => {
    localStorage.setItem(LEADERBOARD_STORAGE_KEY, "[]");
    renderApp("/puntajes");

    expect(screen.getByText("Todavía no hay puntajes")).toBeInTheDocument();
  });

  it("'Jugar' lleva a la partida", async () => {
    const user = renderApp("/puntajes");

    await user.click(screen.getByRole("link", { name: "Jugar" }));
    expect(screen.getByRole("heading", { name: "Partida" })).toBeInTheDocument();
  });
});
