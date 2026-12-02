// Tipos de las variables del .env que usa el código de la app (import.meta.env).
// Vite solo expone al navegador las que empiezan con VITE_ (PORT lo usa solo vite.config.ts).
interface ImportMetaEnv {
  readonly VITE_WORD_API_URL: string;
  readonly VITE_WORD_VALIDATE_ROUTE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
