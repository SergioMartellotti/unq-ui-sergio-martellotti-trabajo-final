import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useCountdown } from "../src/hooks/useCountdown";

// Avanza el reloj de a un segundo; cada paso en su act porque el hook programa
// el siguiente timeout recién después de volver a renderizar.
function advanceSeconds(seconds: number) {
  for (let i = 0; i < seconds; i++) {
    act(() => {
      vi.advanceTimersByTime(1000);
    });
  }
}

function renderCountdown(totalSeconds = 15) {
  vi.useFakeTimers();
  return renderHook(() => useCountdown(totalSeconds));
}

describe("useCountdown", () => {
  it("no arranca sola: queda en el total y sin correr", () => {
    const { result } = renderCountdown();

    advanceSeconds(5);

    expect(result.current.secondsLeft).toBe(15);
    expect(result.current.isRunning).toBe(false);
    expect(result.current.fraction).toBe(1);
  });

  it("con restart() descuenta de a un segundo", () => {
    const { result } = renderCountdown();

    act(() => result.current.restart());
    advanceSeconds(3);

    expect(result.current.secondsLeft).toBe(12);
    expect(result.current.isRunning).toBe(true);
  });

  it("restart() vuelve al total", () => {
    const { result } = renderCountdown();

    act(() => result.current.restart());
    advanceSeconds(10);
    act(() => result.current.restart());

    expect(result.current.secondsLeft).toBe(15);
    advanceSeconds(1);
    expect(result.current.secondsLeft).toBe(14);
  });

  it("al llegar a 0 se detiene y queda vencida", () => {
    const { result } = renderCountdown(3);

    act(() => result.current.restart());
    advanceSeconds(3);

    expect(result.current.secondsLeft).toBe(0);
    expect(result.current.isExpired).toBe(true);
    expect(result.current.isRunning).toBe(false);

    advanceSeconds(5);
    expect(result.current.secondsLeft).toBe(0); // no sigue en negativo
  });

  it("mientras corre, fraction apunta al segundo siguiente", () => {
    const { result } = renderCountdown(10);

    act(() => result.current.restart());
    expect(result.current.fraction).toBeCloseTo(0.9);

    advanceSeconds(9);
    expect(result.current.fraction).toBe(0); // 1 s antes del final ya apunta a 0
  });
});
