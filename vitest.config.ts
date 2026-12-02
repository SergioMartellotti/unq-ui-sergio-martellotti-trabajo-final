import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.test.{ts,tsx}'],
    // Los tests no dependen del .env: la API está mockeada, solo hacen falta la URL y la ruta.
    env: {
      VITE_WORD_API_URL: 'https://word-api-hmlg.vercel.app',
      VITE_WORD_VALIDATE_ROUTE: '/api/validate',
    },
  },
})
