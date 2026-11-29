import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ERRORS, NOTICES } from "../src/constants/messages";
import { jsonResponse, mockFetch, renderApp, requestedUrl } from "./helpers";

function renderGame() {
  return renderApp("/jugar");
}

async function submitWord(user: ReturnType<typeof renderGame>, word: string) {
  await user.type(screen.getByLabelText("Palabra"), word);
  await user.click(screen.getByRole("button", { name: "Enviar" }));
}

describe("<Game />", () => {
  it("espera la primera palabra con el input listo para escribir", () => {
    renderGame();

    expect(screen.getByRole("heading", { name: "Partida" })).toBeInTheDocument();
    expect(screen.getByText(NOTICES.WAITING_FIRST_WORD)).toBeInTheDocument();
    expect(screen.getByLabelText("Palabra")).toHaveFocus();
  });

  it("'Salir' vuelve al inicio", async () => {
    const user = renderGame();

    await user.click(screen.getByRole("link", { name: "Salir" }));

    expect(screen.getByRole("heading", { name: "Palabras Encadenadas" })).toBeInTheDocument();
  });

  it("con una palabra que existe muestra OK y limpia el input", async () => {
    mockFetch().mockResolvedValue(jsonResponse({ exists: true }));
    const user = renderGame();

    await submitWord(user, "casa");

    expect(await screen.findByText(NOTICES.wordAccepted("casa"))).toBeInTheDocument();
    expect(screen.getByLabelText("Palabra")).toHaveValue("");
  });

  it("con una palabra que no existe muestra el error y deja la palabra en el input", async () => {
    mockFetch().mockResolvedValue(jsonResponse({ exists: false }));
    const user = renderGame();

    await submitWord(user, "xyzqw");

    expect(await screen.findByRole("alert")).toHaveTextContent(ERRORS.WORD_NOT_FOUND);
    expect(screen.getByLabelText("Palabra")).toHaveValue("xyzqw");
  });

  it("manda la palabra normalizada (sin espacios en los bordes y en minúsculas)", async () => {
    const fetchMock = mockFetch();
    fetchMock.mockResolvedValue(jsonResponse({ exists: true }));
    const user = renderGame();

    await submitWord(user, "  CAÑO ");

    expect(await screen.findByText(NOTICES.wordAccepted("caño"))).toBeInTheDocument();
    expect(requestedUrl(fetchMock).searchParams.get("word")).toBe("caño");
  });

  it("también se envía con Enter", async () => {
    mockFetch().mockResolvedValue(jsonResponse({ exists: true }));
    const user = renderGame();

    await user.type(screen.getByLabelText("Palabra"), "luna{Enter}");

    expect(await screen.findByText(NOTICES.wordAccepted("luna"))).toBeInTheDocument();
  });

  it("con el input vacío no llama a la API", async () => {
    const fetchMock = mockFetch();
    const user = renderGame();

    await submitWord(user, "   ");

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("mientras valida muestra el aviso y no deja mandar otra palabra", async () => {
    const fetchMock = mockFetch();
    fetchMock.mockReturnValue(new Promise(() => {})); // nunca responde
    const user = renderGame();

    await submitWord(user, "casa");
    expect(screen.getByRole("status")).toHaveTextContent(NOTICES.VALIDATING);

    await user.click(screen.getByRole("button", { name: "Enviar" }));
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("las palabras válidas se agregan a la cadena, en orden", async () => {
    mockFetch().mockImplementation(async () => jsonResponse({ exists: true }));
    const user = renderGame();

    await submitWord(user, "casa");
    await screen.findByText(NOTICES.wordAccepted("casa"));
    await submitWord(user, "Árbol");
    await screen.findByText(NOTICES.wordAccepted("árbol"));

    const chain = screen.getByRole("list", { name: "Cadena de palabras" });
    const items = within(chain).getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(within(items[0]).getByText("casa")).toBeInTheDocument();
    expect(within(items[1]).getByText("árbol")).toBeInTheDocument();
  });

  it("después de una palabra válida indica con qué letra sigue la cadena", async () => {
    mockFetch().mockResolvedValue(jsonResponse({ exists: true }));
    const user = renderGame();

    await submitWord(user, "mamá");

    expect(await screen.findByText(NOTICES.nextLetter("a"))).toBeInTheDocument();
  });

  it("si la palabra no respeta la cadena muestra el error sin consultar la API", async () => {
    const fetchMock = mockFetch();
    fetchMock.mockResolvedValue(jsonResponse({ exists: true }));
    const user = renderGame();

    await submitWord(user, "casa");
    await screen.findByText(NOTICES.wordAccepted("casa"));
    await submitWord(user, "luna");

    expect(screen.getByRole("alert")).toHaveTextContent(ERRORS.chainBroken("a"));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(within(screen.getByRole("list", { name: "Cadena de palabras" })).getAllByRole("listitem")).toHaveLength(1);
  });

  it("si la palabra ya está en la cadena (aunque cambie la tilde) muestra el error sin consultar la API", async () => {
    const fetchMock = mockFetch();
    fetchMock.mockImplementation(async () => jsonResponse({ exists: true }));
    const user = renderGame();

    for (const word of ["casa", "árbol", "luna"]) {
      await submitWord(user, word);
      await screen.findByText(NOTICES.wordAccepted(word));
    }
    await submitWord(user, "ARBOL");

    expect(screen.getByRole("alert")).toHaveTextContent(ERRORS.WORD_REPEATED);
    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(screen.getByLabelText("Palabra")).toHaveValue("ARBOL");
  });

  it("arranca en 0 puntos y suma 1 por letra de cada palabra válida", async () => {
    mockFetch().mockImplementation(async () => jsonResponse({ exists: true }));
    const user = renderGame();
    expect(screen.getByText("0000")).toBeInTheDocument();

    for (const word of ["casa", "árbol", "luna"]) {
      await submitWord(user, word);
      await screen.findByText(NOTICES.wordAccepted(word));
    }

    expect(screen.getByText("0013")).toBeInTheDocument(); // 4 + 5 + 4
    expect(screen.getByText("03")).toBeInTheDocument(); // cantidad de palabras
  });

  it("las palabras inválidas no suman puntos", async () => {
    mockFetch()
      .mockResolvedValueOnce(jsonResponse({ exists: true }))
      .mockResolvedValueOnce(jsonResponse({ exists: false }));
    const user = renderGame();

    await submitWord(user, "casa");
    await screen.findByText(NOTICES.wordAccepted("casa"));
    await user.clear(screen.getByLabelText("Palabra"));
    await submitWord(user, "axyzqw");
    await screen.findByRole("alert");

    expect(screen.getByText("0004")).toBeInTheDocument();
  });

  it("si no hay conexión con la API muestra el error", async () => {
    mockFetch().mockRejectedValue(new TypeError("Failed to fetch"));
    const user = renderGame();

    await submitWord(user, "casa");

    expect(await screen.findByRole("alert")).toHaveTextContent(ERRORS.CONNECTION);
  });
});
