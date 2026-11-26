import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TYPEWRITER } from "../src/constants/texts";
import { useTypewriter } from "../src/hooks/useTypewriter";

const MESSAGES = ["hola", "chau"];

// Avanza el reloj `steps` veces de a `ms`. Cada paso va en su propio act porque
// el hook programa el siguiente timeout recién después de volver a renderizar.
function advance(ms: number, steps = 1) {
  for (let i = 0; i < steps; i++) {
    act(() => {
      vi.advanceTimersByTime(ms);
    });
  }
}

describe("useTypewriter", () => {
  it("escribe el mensaje letra por letra", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useTypewriter(MESSAGES));

    expect(result.current).toBe("");
    advance(TYPEWRITER.TYPE_MS);
    expect(result.current).toBe("h");
    advance(TYPEWRITER.TYPE_MS, 3);
    expect(result.current).toBe("hola");
  });

  it("espera con el mensaje completo, lo borra y escribe el siguiente", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useTypewriter(MESSAGES));

    advance(TYPEWRITER.TYPE_MS, 4);
    advance(TYPEWRITER.PAUSE_MS - 1);
    expect(result.current).toBe("hola"); // todavía en pausa

    advance(1);
    advance(TYPEWRITER.DELETE_MS, 4);
    expect(result.current).toBe("");

    advance(TYPEWRITER.TYPE_MS, 2);
    expect(result.current).toBe("c");
  });

  it("sin loop escribe el último mensaje y lo deja escrito", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useTypewriter(["listo"], { loop: false }));

    advance(TYPEWRITER.TYPE_MS, 5);
    expect(result.current).toBe("listo");

    advance(TYPEWRITER.PAUSE_MS + 10_000);
    expect(result.current).toBe("listo");
  });

  it("con animaciones reducidas muestra el primer mensaje completo y no cambia", () => {
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("reduce") }));
    const { result } = renderHook(() => useTypewriter(MESSAGES));

    expect(result.current).toBe("hola");
    advance(10_000);
    expect(result.current).toBe("hola");
  });
});
