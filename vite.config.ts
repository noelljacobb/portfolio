import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' + HashRouter = aman di GitHub Pages untuk nama repo apa pun
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
