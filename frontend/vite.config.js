import { defineConfig } from 'vite'

import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      // Use explicit IPv4 loopback to avoid potential IPv6/localhost resolution issues
      '/api': 'http://127.0.0.1:4000'
    }
  }
})
