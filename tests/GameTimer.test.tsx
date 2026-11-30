import { act, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FADE_MIN_OPACITY, TURN_SECONDS } from "../src/constants/game";
import { DEFAULT_SCORES, LEADERBOARD_SIZE, LEADERBOARD_STORAGE_KEY } from "../src/constants/leaderboard";
import { ERRORS, NOTICES } from "../src/constants/messages";
import { rankFor } from "../src/utils/leaderboard";
import { jsonResponse, mockFetch, renderApp } from "./helpers";

// Tests del tiempo de la partida, con reloj falso para no esperar segundos reales.
function renderGame() {
  vi.useFakeTimers();
  // Testing Library espera un setTimeout(0) después de cada acción y solo sabe
  // avanzarlo con los fake timers de Jest: sin este "jest" mínimo que delega en
  // Vitest, los tests se quedan colgados. (setup.ts lo saca después de cada test.)
  vi.stubGlobal("jest", { advanceTimersByTime: (ms: number) => vi.advanceTimersByTime(ms) });
  return renderApp("/jugar", { advanceTimers: (ms) => vi.advanceTimersByTime(ms) });
}

// Deja que se resuelvan las promesas pendientes (la respuesta mockeada de la API).
async function flush() {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(0);
  });
}

// Avanza el reloj de a un segundo (cada paso reprograma el siguiente timeout).
async function advanceSeconds(seconds: number) {
  for (let i = 0; i < seconds; i++) {
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
  }
}

async function submitWord(user: ReturnType<typeof renderGame>, word: string) {
  const input = screen.getByLabelText("Palabra");
  await user.clear(input);
  await user.type(input, `${word}{Enter}`);
  await flush();
}

function timeLeft() {
  return Number(screen.getByRole("progressbar", { name: "Tiempo restante" }).getAttribute("aria-valuenow"));
}

function chainItems() {
  return within(screen.getByRole("list", { name: "Cadena de palabras" })).queryAllByRole("listitem");
}

describe("<Game /> tiempo", () => {
  it("antes de la primera palabra válida el tiempo no corre", async () => {
    mockFetch().mockResolvedValue(jsonResponse({ exists: false }));
    const user = renderGame();

    await advanceSeconds(5);
    await submitWord(user, "xyzqw"); // inválida: tampoco lo arranca
    await advanceSeconds(5);

    expect(timeLeft()).toBe(TURN_SECONDS);
  });

  it("arranca con la primera palabra válida y descuenta de a un segundo", async () => {
    mockFetch().mockImplementation(async () => jsonResponse({ exists: true }));
    const user = renderGame();

    await submitWord(user, "casa");
    expect(timeLeft()).toBe(TURN_SECONDS);

    await advanceSeconds(3);
    expect(timeLeft()).toBe(TURN_SECONDS - 3);
  });

  it("una palabra válida reinicia el tiempo; una inválida no", async () => {
    mockFetch().mockImplementation(async () => jsonResponse({ exists: true }));
    const user = renderGame();

    await submitWord(user, "casa");
    await advanceSeconds(5);
    await submitWord(user, "luna"); // no encadena
    expect(timeLeft()).toBe(TURN_SECONDS - 5);

    await submitWord(user, "árbol");
    expect(timeLeft()).toBe(TURN_SECONDS);
  });

  it("al llegar a 0 termina la partida y no se pueden ingresar más palabras", async () => {
    mockFetch().mockImplementation(async () => jsonResponse({ exists: true }));
    const user = renderGame();

    await submitWord(user, "casa");
    await advanceSeconds(TURN_SECONDS);

    expect(screen.getByRole("heading", { name: "Fin de la simulacion" })).toBeInTheDocument();
    expect(screen.queryByLabelText("Palabra")).not.toBeInTheDocument();
  });

  it("si el tiempo se acaba mientras se espera la API, esa palabra no cuenta", async () => {
    let resolveLate: (response: Response) => void = () => {};
    mockFetch()
      .mockResolvedValueOnce(jsonResponse({ exists: true }))
      .mockReturnValueOnce(new Promise((resolve) => (resolveLate = resolve)));
    const user = renderGame();

    await submitWord(user, "casa");
    await submitWord(user, "árbol"); // queda esperando la respuesta
    await advanceSeconds(TURN_SECONDS);

    resolveLate(jsonResponse({ exists: true }));
    await flush();

    expect(chainItems()).toHaveLength(1);
    expect(screen.getByText("Puntaje final").nextElementSibling).toHaveTextContent("0004");
  });

  it("la cadena, la línea de la letra siguiente y el botón Enviar se apagan con el tiempo y vuelven con una palabra válida", async () => {
    mockFetch().mockImplementation(async () => jsonResponse({ exists: true }));
    const user = renderGame();
    // El botón se toma de nuevo en cada chequeo: el formulario se vuelve a renderizar.
    const fading = () => [
      screen.getByTestId("chain-wrapper"),
      screen.getByTestId("prompt-wrapper"),
      screen.getByRole("button", { name: "Enviar" }).parentElement!,
    ];
    fading().forEach((element) => expect(element).toHaveStyle({ opacity: "1" }));

    await submitWord(user, "casa");
    await advanceSeconds(TURN_SECONDS - 1); // 1 s antes del final ya apunta al mínimo
    fading().forEach((element) => expect(element).toHaveStyle({ opacity: String(FADE_MIN_OPACITY) }));

    await submitWord(user, "árbol");
    fading().forEach((element) => expect(Number(element.style.opacity)).toBeGreaterThan(0.9));
  });

});

describe("<Game /> fin de partida", () => {
  // Juega una partida con estas palabras (todas válidas) y deja que se acabe el tiempo.
  async function playAndLose(words: string[]) {
    mockFetch().mockImplementation(async () => jsonResponse({ exists: true }));
    const user = renderGame();
    for (const word of words) await submitWord(user, word);
    await advanceSeconds(TURN_SECONDS);
    return user;
  }

  it("muestra la cantidad de palabras, el puntaje final y la cadena", async () => {
    await playAndLose(["casa", "árbol"]);

    expect(screen.getByRole("heading", { name: "Fin de la simulacion" })).toBeInTheDocument();
    expect(screen.getByText(NOTICES.TIME_UP)).toBeInTheDocument();
    expect(screen.getByText("Palabras encadenadas").nextElementSibling).toHaveTextContent("2");
    expect(screen.getByText("Puntaje final").nextElementSibling).toHaveTextContent("0009");
    expect(chainItems()).toHaveLength(2);
  });

  it("'Jugar de nuevo' arranca una partida desde cero", async () => {
    const user = await playAndLose(["casa"]);

    await user.click(screen.getByRole("button", { name: "Jugar de nuevo" }));

    expect(screen.getByRole("heading", { name: "Partida" })).toBeInTheDocument();
    expect(screen.getByText("0000")).toBeInTheDocument();
    expect(chainItems()).toHaveLength(0);
    expect(timeLeft()).toBe(TURN_SECONDS);
    expect(screen.getByLabelText("Palabra")).toHaveFocus();

    await advanceSeconds(3); // la nueva partida espera la primera palabra
    expect(timeLeft()).toBe(TURN_SECONDS);
  });

  it("'Volver al inicio' lleva al menú", async () => {
    const user = await playAndLose(["casa"]);

    await user.click(screen.getByRole("link", { name: "Volver al inicio" }));

    expect(screen.getByRole("heading", { name: "Palabras Encadenadas" })).toBeInTheDocument();
  });

  describe("ranking", () => {
    it("si entra al top 10 pide las iniciales y al guardar muestra la tabla con el puntaje resaltado", async () => {
      const user = await playAndLose(["casa", "árbol"]); // 9 puntos

      expect(screen.getByText(NOTICES.newRecord(rankFor(DEFAULT_SCORES, 9)))).toBeInTheDocument();
      const initials = screen.getByLabelText("Tus iniciales");
      expect(initials).toHaveFocus();

      await user.type(initials, "s1ma"); // el número no se llega a escribir
      expect(initials).toHaveValue("SMA");
      await user.click(screen.getByRole("button", { name: "Guardar" }));

      expect(screen.getByRole("heading", { name: "Puntajes" })).toBeInTheDocument();
      const newRow = document.querySelector('tr[aria-current="true"]') as HTMLElement;
      expect(newRow).toHaveTextContent("SMA");
      expect(newRow).toHaveTextContent("0009");
      expect(localStorage.getItem(LEADERBOARD_STORAGE_KEY)).toContain('"initials":"SMA"');
    });

    it("con menos de 3 letras muestra un error y no guarda", async () => {
      const user = await playAndLose(["casa"]);

      await user.type(screen.getByLabelText("Tus iniciales"), "sm");
      await user.click(screen.getByRole("button", { name: "Guardar" }));

      expect(screen.getByRole("alert")).toHaveTextContent(ERRORS.INITIALS_INVALID);
      expect(screen.getByRole("heading", { name: "Fin de la simulacion" })).toBeInTheDocument();
      expect(localStorage.getItem(LEADERBOARD_STORAGE_KEY)).toBeNull();
    });

    it("si no entra al top 10 lo avisa, no pide iniciales y el foco va al título", async () => {
      const fullTable = Array.from({ length: LEADERBOARD_SIZE }, (_, i) => ({
        id: `full-${i}`,
        initials: "TOP",
        score: 100,
        words: 10,
        date: "2026-01-01T00:00:00.000Z",
      }));
      localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(fullTable));

      await playAndLose(["casa"]);

      expect(screen.getByText(/No entraste al top 10: el último tiene 0100 puntos/)).toBeInTheDocument();
      expect(screen.queryByLabelText("Tus iniciales")).not.toBeInTheDocument();
      expect(screen.getByRole("heading", { name: "Fin de la simulacion" })).toHaveFocus();
      expect(screen.getByRole("link", { name: "Ver puntajes" })).toBeInTheDocument();
    });
  });
});
