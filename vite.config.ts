import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// La API de palabras responde con "Access-Control-Allow-Origin: *",
// así que se la llama directo y no hace falta proxy.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
