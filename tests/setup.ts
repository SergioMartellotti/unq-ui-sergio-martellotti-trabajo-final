import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// Después de cada test: desmonta lo renderizado, restaura los mocks (fetch,
// timers, spies) y borra el localStorage (el ranking de un test no pasa al siguiente).
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.useRealTimers();
  localStorage.clear();
});
