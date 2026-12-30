import { defineConfig, type Plugin } from "vite"
import react from '@vitejs/plugin-react'

// Each project has its own HTML file, so every page has its own address, title and link preview.
// Runs before the page is drawn, so a dark-mode visitor never sees a white flash.
const theme: Plugin = {
  name: "theme",
  transformIndexHtml: () => [{
    tag: "script",
    injectTo: "head-prepend",
    children: `let t;try{t=localStorage.getItem("theme")}catch{}document.documentElement.dataset.theme=t==="light"||t==="dark"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"`,
  }],
};

export default defineConfig({
  plugins: [react(), theme],
  build: {
    rollupOptions: {
      input: ['index.html', 'alpha/index.html', 'tsaitung/index.html', 'photobooth/index.html', 'malware/index.html', 'jift/index.html', 'ardell/index.html'],
    },
  },
})
