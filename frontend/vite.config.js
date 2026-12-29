import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The resume readers load only when needed. Preparing them at the start stops a page reload during the first upload.
  optimizeDeps: { include: ['mammoth', 'pdfjs-dist/legacy/build/pdf.min.mjs'] },
})
