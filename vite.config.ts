import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Each project has its own HTML file, so every page has its own address, title and link preview.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: ['index.html', 'tsaitung/index.html', 'photobooth/index.html', 'malware/index.html', 'jift/index.html', 'ardell/index.html'],
    },
  },
})
