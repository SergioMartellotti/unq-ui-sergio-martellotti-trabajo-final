import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// Variables que tiene que tener el .env (ver .env.example y el README).
const REQUIRED_ENV = ['VITE_WORD_API_URL']

// Si falta alguna variable o la URL no es válida, `npm run dev` y `npm run build`
// no arrancan: mejor un error claro al levantar que un juego que no valida palabras.
function checkEnv(env: Record<string, string>) {
  const missing = REQUIRED_ENV.filter((name) => !env[name]?.trim())
  if (missing.length > 0) {
    throw new Error(
      `Faltan variables de entorno: ${missing.join(', ')}.\n` +
        'Creá un archivo .env en la raíz del proyecto copiando .env.example (ver README).',
    )
  }
  try {
    new URL(env.VITE_WORD_API_URL)
  } catch {
    throw new Error(`VITE_WORD_API_URL no es una URL válida: "${env.VITE_WORD_API_URL}".`)
  }
}

// https://vite.dev/config/
// La API de palabras responde con "Access-Control-Allow-Origin: *",
// así que se la llama directo y no hace falta proxy.
export default defineConfig(({ mode }) => {
  // Lee el .env y también las variables del sistema (así se configura en Render).
  checkEnv(loadEnv(mode, process.cwd(), 'VITE_'))

  return {
    plugins: [react(), tailwindcss()],
  }
})
