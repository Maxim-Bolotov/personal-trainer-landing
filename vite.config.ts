import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    watch: {
      // На macOS Vite иногда не замечает изменения от внешних редакторов без опроса файлов.
      usePolling: true,
      interval: 300,
    },
  },
})
