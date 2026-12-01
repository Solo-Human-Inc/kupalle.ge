import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from the custom domain root (kupalle.ge), so assets live at /.
export default defineConfig({
  base: '/',
  plugins: [react()],
})
