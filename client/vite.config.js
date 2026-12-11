import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/tasks': process.env.API_URL || 'http://localhost:3001' } },
})
