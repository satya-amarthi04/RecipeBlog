const contentful = require('contentful')

const space = process.env.CONTENTFUL_SPACE_ID
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN

let client = null

if (space && accessToken) {
  client = contentful.createClient({
    space,
    accessToken
  })
} else {
  console.warn('Warning: Contentful env vars (CONTENTFUL_SPACE_ID, CONTENTFUL_ACCESS_TOKEN) not set. CMS functions will return empty.')
}

async function getAllRecipeSlugs() {
  if (!client) return []
  const res = await client.getEntries({ content_type: 'recipe', select: 'fields.slug' })
  return res.items.map(i => i.fields.slug)
}

async function getRecipeBySlug(slug) {
  if (!client) return null
  const res = await client.getEntries({ content_type: 'recipe', 'fields.slug': slug, limit: 1 })
  return res.items[0] || null
}

async function getFeaturedRecipes() {
  if (!client) return []
  const res = await client.getEntries({ content_type: 'recipe', 'fields.isFeatured': true })
  return res.items
}

module.exports = { getAllRecipeSlugs, getRecipeBySlug, getFeaturedRecipes }
