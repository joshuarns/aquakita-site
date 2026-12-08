import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import seoDevApi from './scripts/seo-dev-api.mjs'

// The site is deployed to the root of public_html in cPanel. If it ever has to live in a
// sub-folder, build with `APP_BASE=/sub-folder/ npm run build` (and update public/.htaccess).
export default defineConfig({
  base: process.env.APP_BASE || '/',
  plugins: [react(), tailwindcss(), seoDevApi()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    target: 'es2022',
    assetsInlineLimit: 2048,
    rollupOptions: {
      output: {
        manualChunks: (id) => (id.includes('node_modules/react') ? 'react' : undefined),
      },
    },
  },
})
