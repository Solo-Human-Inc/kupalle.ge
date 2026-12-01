import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base works both on <user>.github.io/<repo>/ and on a custom domain.
export default defineConfig({
  base: './',
  plugins: [react()],
})
