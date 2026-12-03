import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { PUBLIC_ROUTES, ROUTES, SITE } from './src/lib/seo.js'

function generateSeoFiles() {
  return {
    name: 'generate-seo-files',
    closeBundle() {
      const dist = resolve(process.cwd(), 'dist')
      mkdirSync(dist, { recursive: true })
      const lastmod = new Date().toISOString().slice(0, 10)
      const urls = PUBLIC_ROUTES.map(({ canonical }) =>
        `  <url>\n    <loc>${canonical}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
      ).join('\n')
      writeFileSync(
        resolve(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
      writeFileSync(
        resolve(dist, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}sitemap.xml\n`,
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss(),generateSeoFiles()],
  ssgOptions: {
    dirStyle: "flat",
    includedRoutes: () => [...ROUTES.map(({ path }) => path), "/404"],
  },
})
