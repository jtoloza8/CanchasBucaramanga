import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Redirige las llamadas /api/* al backend Express en el puerto 3001
    proxy: {
      '/api': 'http://localhost:3001'
    }
  }
})
