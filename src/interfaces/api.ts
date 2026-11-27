// Respuesta 200 de GET /validate.
export type ValidateWordResponse = {
  exists: boolean;
};

// Body de error de la API. La consigna documenta `error`, pero la API
// devuelve `message` (probado con el parámetro vacío): se aceptan los dos.
export type ApiErrorBody = {
  message?: string;
  error?: string;
};
