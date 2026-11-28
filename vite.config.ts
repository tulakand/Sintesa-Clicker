import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' agar asset path relatif → bisa dibuka via index.html lokal,
// GitHub Pages, maupun Vercel tanpa path prefix issue.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
