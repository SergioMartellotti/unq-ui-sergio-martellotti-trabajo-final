import { act, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FADE_MIN_OPACITY, TURN_SECONDS } from "../src/constants/game";
import { NOTICES } from "../src/constants/messages";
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

    expect(timeLeft()).toBe(0);
    expect(screen.getByRole("alert")).toHaveTextContent(/fin de la simulacion/i);
    expect(screen.getByText(NOTICES.TIME_UP)).toBeInTheDocument();
    expect(screen.queryByLabelText("Palabra")).not.toBeInTheDocument();
    expect(chainItems()).toHaveLength(1);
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
    expect(screen.getByText("0004")).toBeInTheDocument();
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

  it("al terminar, la línea que avisa que se acabó el tiempo se ve normal", async () => {
    mockFetch().mockImplementation(async () => jsonResponse({ exists: true }));
    const user = renderGame();

    await submitWord(user, "casa");
    await advanceSeconds(TURN_SECONDS);

    expect(screen.getByTestId("prompt-wrapper")).toHaveStyle({ opacity: "1" });
  });
});
