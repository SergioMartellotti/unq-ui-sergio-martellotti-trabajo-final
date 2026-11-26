import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderApp } from "./helpers";

describe("<App />", () => {
  it("arranca en la pantalla de inicio", () => {
    renderApp();

    expect(screen.getByRole("heading", { name: "Palabras Encadenadas" })).toBeInTheDocument();
  });

  it("una ruta que no existe vuelve al inicio", () => {
    renderApp("/no-existe");

    expect(screen.getByRole("heading", { name: "Palabras Encadenadas" })).toBeInTheDocument();
  });
});
