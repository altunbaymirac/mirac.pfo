import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { blogPosts } from './src/data/blogPosts.js'
import { PAGE_META, SITE_URL, pageTitle } from './src/data/pageMeta.js'

const escapeHtml = text => text
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function metaTags(route, { title, description, image, type }) {
  const full = escapeHtml(pageTitle(title))
  const text = escapeHtml(description)
  const url = SITE_URL + route
  return `<title>${full}</title>
    <meta name="description" content="${text}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:site_name" content="Miraç Altunbay" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${text}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${SITE_URL}${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />`
}

// Link previews are read without running JavaScript, so every page
// gets its own HTML file with its own tags.
function linkPreviews() {
  const slot = '<!-- page-meta -->'
  let config
  return {
    name: 'link-previews',
    configResolved(resolved) { config = resolved },
    transformIndexHtml: {
      order: 'pre',
      // The dev server has no per-page files; it only needs a title.
      handler: (html, ctx) => (ctx.server ? html.replace(slot, '<title>Miraç Altunbay</title>') : html)
    },
    closeBundle() {
      const outDir = path.resolve(config.root, config.build.outDir)
      const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      if (!template.includes(slot)) throw new Error(`index.html is missing ${slot}`)

      const pages = Object.entries(PAGE_META).map(([route, meta]) =>
        [route, { ...meta, title: meta.title.tr, type: 'website' }])
      for (const post of blogPosts) {
        pages.push([`/blog/${post.slug}`, {
          title: post.title,
          description: post.excerpt,
          image: post.ogImage || '/img/og/home.jpg',
          type: 'article'
        }])
      }

      for (const [route, meta] of pages) {
        if (!fs.existsSync(path.join(outDir, meta.image))) throw new Error(`${route}: ${meta.image} not found`)
        const dir = path.join(outDir, route)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), template.replace(slot, () => metaTags(route, meta)))
      }
    }
  }
}

export default defineConfig({
  plugins: [react(), linkPreviews()],
  server: {
    port: 3000,
    host: true
  }
})
