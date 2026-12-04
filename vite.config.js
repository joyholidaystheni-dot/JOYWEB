import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function nonBlockingStylesheet() {
  return {
    name: 'non-blocking-stylesheet',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html.replace(
          /<link rel="stylesheet" crossorigin href="([^"]+)"\s*\/?>/,
          (_match, href) =>
            `<link rel="stylesheet" href="${href}" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="${href}"></noscript>`,
        )
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), nonBlockingStylesheet()],
  server: {
    port: 3000,
    open: false,
    host: '127.0.0.1'
  },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
          if (id.includes('node_modules/gsap')) return 'gsap';
          if (id.includes('node_modules/framer-motion')) return 'motion';
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) return 'vendor';
        }
      }
    }
  }
})
