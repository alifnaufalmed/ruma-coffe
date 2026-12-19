import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Inline hero slide WebPs (17-80KB) so horizontal curtain-wipe transitions have 0ms image decode flicker
    assetsInlineLimit: 100000,
  },
})
