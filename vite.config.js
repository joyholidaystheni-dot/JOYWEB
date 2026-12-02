import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: false,
    host: '127.0.0.1'
  },
  build: {
    // Target modern browsers for smaller bundles
    target: 'es2020',
    // Improve chunking for better Core Web Vitals / LCP
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['gsap', 'framer-motion'],
          three: ['three'],
        }
      }
    },
    // Raise chunk warning threshold slightly (3D globe is legitimately large)
    chunkSizeWarningLimit: 900,
  }
})
