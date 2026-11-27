import { validateWordUrl } from "../constants/api";
import { ERRORS } from "../constants/messages";
import type { ApiErrorBody, ValidateWordResponse } from "../interfaces/api";

// Arma un mensaje legible a partir del body de error de la API.
async function getErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const body: ApiErrorBody = await response.json();
    return body.message ?? body.error ?? fallback;
  } catch {
    return fallback;
  }
}

/**
 * GET /validate?word=<palabra>
 * Devuelve true si la palabra existe en el diccionario español.
 * Si no se puede consultar, tira un Error con un mensaje listo para mostrar.
 */
export async function wordExists(word: string): Promise<boolean> {
  let response: Response;
  try {
    response = await fetch(validateWordUrl(word));
  } catch {
    throw new Error(ERRORS.CONNECTION);
  }

  if (!response.ok) {
    throw new Error(await getErrorMessage(response, ERRORS.VALIDATION_FAILED));
  }

  const body: ValidateWordResponse = await response.json();
  return body.exists;
}
