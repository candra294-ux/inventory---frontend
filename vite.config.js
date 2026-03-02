import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // Frontend berjalan di port 3000
    proxy: {
      // Mengarahkan hit ke /api langsung ke backend server
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      }
    }
  },
  resolve: {
    alias: {
      // Memudahkan import dengan @ (opsional)
      '@': '/src',
    },
  },
})