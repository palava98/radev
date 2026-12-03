import fs from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const dist = path.join(root, 'dist')
const templatePath = path.join(dist, 'index.html')
const seo = JSON.parse(await fs.readFile(path.join(root, 'src', 'data', 'seo.json'), 'utf8'))

const routes = Object.values(seo)

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function headFor(page) {
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const canonical = `https://www.radev.online${page.path === '/' ? '/' : page.path}`
  const robots = page.noindex ? 'noindex, nofollow' : 'index, follow'
  const type = page.ogType || 'website'
  return `    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:site_name" content="RADEVSEC" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="https://www.radev.online/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="RADEVSEC — Protecting Your Business, Securing Your Future." />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="https://www.radev.online/og-image.png" />
    <meta name="robots" content="${robots}" />`
}

function render(template, page) {
  const replacement = `<!-- seo:start -->\n${headFor(page)}\n    <!-- seo:end -->`
  return template.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, replacement)
}

const template = await fs.readFile(templatePath, 'utf8')

for (const page of routes) {
  const cleanPath = page.path.replace(/^\/|\/$/g, '')
  const filename = page.path === '/' ? 'index.html' : `${cleanPath}.html`
  const outputPath = path.join(dist, filename)
  await fs.mkdir(path.dirname(outputPath), { recursive: true })
  await fs.writeFile(outputPath, render(template, page))
}

const notFound = render(template, {
  path: '/404',
  title: 'Page Not Found | RADEVSEC',
  description: 'The page you requested could not be found on the RADEVSEC website.',
  noindex: true,
})
await fs.writeFile(path.join(dist, '404.html'), notFound)

const publicRoutes = routes.filter((page) => !page.noindex && page.path !== '/')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://www.radev.online/</loc></url>
${publicRoutes.map((page) => `  <url><loc>https://www.radev.online${page.path}</loc></url>`).join('\n')}
</urlset>
`
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap)

console.log(`Generated ${routes.length} route documents, 404.html and sitemap.xml`)
