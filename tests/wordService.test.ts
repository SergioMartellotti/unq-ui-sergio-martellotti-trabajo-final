import { describe, expect, it } from "vitest";
import { ERRORS } from "../src/constants/messages";
import { wordExists } from "../src/services/wordService";
import { jsonResponse, mockFetch, requestedUrl } from "./helpers";

describe("wordExists", () => {
  it("pide GET /api/validate con la palabra como query param", async () => {
    const fetchMock = mockFetch();
    fetchMock.mockResolvedValue(jsonResponse({ exists: true }));

    await wordExists("caño");

    const url = requestedUrl(fetchMock);
    expect(url.origin + url.pathname).toBe("https://word-api-hmlg.vercel.app/api/validate");
    expect(url.searchParams.get("word")).toBe("caño");
  });

  it("devuelve true si la palabra existe", async () => {
    mockFetch().mockResolvedValue(jsonResponse({ exists: true }));

    await expect(wordExists("casa")).resolves.toBe(true);
  });

  it("devuelve false si la palabra no existe", async () => {
    mockFetch().mockResolvedValue(jsonResponse({ exists: false }));

    await expect(wordExists("xyzqw")).resolves.toBe(false);
  });

  it("si la API responde con error, usa el mensaje del body", async () => {
    mockFetch().mockResolvedValue(jsonResponse({ message: "Invalid request" }, 400));

    await expect(wordExists("")).rejects.toThrow("Invalid request");
  });

  it("si el body de error no tiene mensaje, usa uno genérico", async () => {
    mockFetch().mockResolvedValue(new Response("Internal error", { status: 500 }));

    await expect(wordExists("casa")).rejects.toThrow(ERRORS.VALIDATION_FAILED);
  });

  it("si no hay conexión, tira el error de conexión", async () => {
    mockFetch().mockRejectedValue(new TypeError("Failed to fetch"));

    await expect(wordExists("casa")).rejects.toThrow(ERRORS.CONNECTION);
  });
});
