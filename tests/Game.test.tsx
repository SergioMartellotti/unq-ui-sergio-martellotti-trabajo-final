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

  it("si no hay conexión con la API muestra el error", async () => {
    mockFetch().mockRejectedValue(new TypeError("Failed to fetch"));
    const user = renderGame();

    await submitWord(user, "casa");

    expect(await screen.findByRole("alert")).toHaveTextContent(ERRORS.CONNECTION);
  });
});
