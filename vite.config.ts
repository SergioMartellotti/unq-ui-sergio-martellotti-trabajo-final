import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { existsSync, readFileSync } from 'node:fs'
import { defineConfig, loadEnv } from 'vite'

// Configuración que se lee del .env (ver .env.example y el README).
// - PORT: puerto donde levanta nuestra app (npm run dev / npm run preview).
// - VITE_WORD_API_URL y VITE_WORD_VALIDATE_ROUTE: la API de la cátedra. Llevan
//   el prefijo VITE_ porque las usa el código que corre en el navegador.
//
// Si falta alguna o tiene un valor inválido, la app no arranca y el error dice
// cuál corregir. Para `npm run build` el puerto no hace falta.

type Env = Record<string, string | undefined>

function portError(value: string | undefined): string | null {
  if (!value?.trim()) return 'PORT: falta (ej. PORT=5173)'
  const port = Number(value)
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return `PORT: "${value}" no es un puerto válido (un número entre 1 y 65535)`
  }
  return null
}

function apiUrlError(value: string | undefined): string | null {
  if (!value?.trim()) return 'VITE_WORD_API_URL: falta (ej. VITE_WORD_API_URL=https://word-api-hmlg.vercel.app)'
  try {
    const { protocol } = new URL(value)
    if (protocol === 'http:' || protocol === 'https:') return null
  } catch {
    // cae al mensaje de abajo
  }
  return `VITE_WORD_API_URL: "${value}" no es una URL http o https válida`
}

function routeError(value: string | undefined): string | null {
  if (!value?.trim()) return 'VITE_WORD_VALIDATE_ROUTE: falta (ej. VITE_WORD_VALIDATE_ROUTE=/api/validate)'
  if (!value.startsWith('/')) return `VITE_WORD_VALIDATE_ROUTE: "${value}" tiene que empezar con /`
  return null
}

// Un .env creado desde PowerShell (echo ... > .env, o Set-Content -Encoding utf8)
// puede quedar en UTF-16 o con BOM: la primera variable no se lee y parecería que
// "falta". Se detecta antes para dar el error correcto.
function checkEnvFileEncoding() {
  if (!existsSync('.env')) return
  const bytes = readFileSync('.env')
  const hasUtf8Bom = bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf
  const isUtf16 = (bytes[0] === 0xff && bytes[1] === 0xfe) || (bytes[0] === 0xfe && bytes[1] === 0xff)
  if (hasUtf8Bom || isUtf16) {
    throw new Error(
      'El archivo .env está guardado en UTF-16 o con BOM y sus variables no se pueden leer.\n' +
        'Crealo de nuevo con "Copy-Item .env.example .env" o guardalo como UTF-8 (sin BOM) desde un editor.',
    )
  }
}

function checkEnv(env: Env, needsPort: boolean) {
  checkEnvFileEncoding()

  const errors = [
    needsPort ? portError(env.PORT) : null,
    apiUrlError(env.VITE_WORD_API_URL),
    routeError(env.VITE_WORD_VALIDATE_ROUTE),
  ].filter((error) => error !== null)

  if (errors.length > 0) {
    throw new Error(
      `Variables de entorno faltantes o inválidas:\n  - ${errors.join('\n  - ')}\n` +
        'Creá el archivo .env en la raíz del proyecto copiando .env.example (ver README).',
    )
  }
}

// https://vite.dev/config/
// La API de palabras responde con "Access-Control-Allow-Origin: *",
// así que se la llama directo y no hace falta proxy.
export default defineConfig(({ command, mode }) => {
  // '' = todas las variables del .env y del sistema (así también se configura en Render).
  const env = loadEnv(mode, process.cwd(), '')
  const isServer = command === 'serve' // npm run dev y npm run preview
  checkEnv(env, isServer)

  // strictPort: si el puerto está ocupado, falla en vez de elegir otro por su cuenta.
  const server = isServer ? { port: Number(env.PORT), strictPort: true } : undefined

  return {
    plugins: [react(), tailwindcss()],
    server,
    preview: server,
  }
})
