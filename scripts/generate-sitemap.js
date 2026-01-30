const fs = require('fs')
const { getAllRecipeSlugs } = require('../lib/contentful')

async function generate() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const slugs = await getAllRecipeSlugs()
  const urls = []
  slugs.forEach(s => {
    urls.push(`${siteUrl}/recipes/${s}`)
    // add locale variants if needed
  })

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>`
  fs.writeFileSync('public/sitemap.xml', xml)
  console.log('sitemap.xml written with', urls.length, 'urls')
}

generate().catch(err => { console.error(err); process.exit(1) })
