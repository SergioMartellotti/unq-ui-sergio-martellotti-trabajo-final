import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import App from "../src/App";

// Renderiza la app completa arrancando en `path` y devuelve el userEvent listo para usar.
// Con fake timers hay que pasar { advanceTimers } para que userEvent no se quede
// esperando un reloj que no avanza (ver tests/GameTimer.test.tsx).
export function renderApp(path = "/", userOptions?: Parameters<typeof userEvent.setup>[0]) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
  return userEvent.setup(userOptions);
}

export function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

// Reemplaza fetch por un mock y lo devuelve para configurar respuestas y revisar llamadas.
export function mockFetch() {
  const fetchMock = vi.fn<typeof fetch>();
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

// URL que se pidió en la llamada número `index` a fetch.
export function requestedUrl(fetchMock: ReturnType<typeof mockFetch>, index = 0): URL {
  return new URL(String(fetchMock.mock.calls[index][0]));
}
