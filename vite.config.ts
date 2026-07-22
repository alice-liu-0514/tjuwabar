/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages 專案頁面（<user>.github.io/tjuwabar/）需要非根路徑的 base；
  // 本機 dev/build/e2e 維持 '/'，只有 CI 部署到 Pages 時才設 GH_PAGES=true。
  base: process.env.GH_PAGES === 'true' ? '/tjuwabar/' : '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/unit/setup.ts'],
    exclude: ['**/node_modules/**', '**/tests/e2e/**'],
  },
})
