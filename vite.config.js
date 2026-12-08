import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
function seoFiles(site) {
  return { name: 'seo-files', generateBundle() {
    const today = new Date().toISOString().slice(0, 10)
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>\n</urlset>\n` })
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n` })
  } }
}
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // no Vercel, o domínio de produção do projeto manda (evita variável antiga no painel)
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : ''
  const site = (vercel || process.env.VITE_SITE_URL || env.VITE_SITE_URL || '').replace(/\/$/, '')
  const siteHtml = { name: 'site-url', transformIndexHtml: { order: 'pre', handler: (html) => html.replaceAll('%VITE_SITE_URL%', site) } }
  return { plugins: [siteHtml, react(), seoFiles(site)] }
})
