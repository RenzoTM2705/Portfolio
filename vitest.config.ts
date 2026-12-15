import { defineConfig } from 'vitest/config'

// Pruebas unitarias: lógica del formulario y función de contacto (entorno Node).
export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
  },
})
