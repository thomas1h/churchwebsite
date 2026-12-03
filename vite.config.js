import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const base = process.env.GITHUB_ACTIONS === 'true' ? '/NLF-WEBSITE/' : '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/gsap/') || id.includes('node_modules/lenis/')) return 'smooth-scroll'
        },
      },
    },
  },
})
