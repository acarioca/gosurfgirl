import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Own port so it never collides with other local Vite projects on 5173.
  server: { port: 5180, strictPort: true },
  preview: { port: 5181, strictPort: true },
})
