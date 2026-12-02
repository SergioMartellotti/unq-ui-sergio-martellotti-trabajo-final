// Tipos de las variables del .env que usa la app (import.meta.env).
// Vite solo expone al navegador las que empiezan con VITE_.
interface ImportMetaEnv {
  readonly VITE_WORD_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
