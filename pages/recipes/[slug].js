import { NextSeo } from 'next-seo'
import ReactPlayer from 'react-player'
import SocialShare from '../../components/SocialShare'
import RecipeRating from '../../components/RecipeRating'
import { getAllRecipeSlugs, getRecipeBySlug } from '../../lib/contentful'
import { mockRecipes } from '../../lib/mockData'

export default function Recipe({ recipe }) {
  if (!recipe) return <div className="container mx-auto p-6">Recipe not found</div>

  const fields = recipe.fields
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const pageUrl = `${siteUrl}/recipes/${fields.slug}`

  return (
    <>
      <NextSeo
        title={fields.title}
        description={fields.description?.slice(0, 160)}
        canonical={pageUrl}
        openGraph={{
          type: 'article',
          url: pageUrl,
          title: fields.title,
          description: fields.description,
          images: fields.featuredImage ? [{ url: `https:${fields.featuredImage.fields.file.url}` }] : []
        }}
      />
      <main className="bg-gray-50 py-8">
        <article className="container mx-auto px-6 max-w-3xl">
          <header className="mb-8">
            <h1 className="text-4xl font-bold mb-4">{fields.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-gray-600 text-sm mb-4">
              {fields.difficulty && (
                <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full">
                  Difficulty: <strong>{fields.difficulty}</strong>
                </span>
              )}
              {fields.cookingTime && (
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                  ⏱️ <strong>{fields.cookingTime} min</strong>
                </span>
              )}
              {fields.cuisine && (
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full">
                  {fields.cuisine}
                </span>
              )}
            </div>
            <p className="text-lg text-gray-700 mb-4">{fields.description}</p>
            <SocialShare title={fields.title} url={pageUrl} />
          </header>

          {fields.videoUrl && (
            <div className="my-8 rounded-lg overflow-hidden shadow-lg bg-black">
              <ReactPlayer url={fields.videoUrl} controls width="100%" height={400} />
            </div>
          )}

          {fields.featuredImage && (
            <img
              src={`https:${fields.featuredImage.fields.file.url}`}
              alt={fields.title}
              className="w-full rounded-lg shadow-lg mb-8"
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <section className="mb-12 bg-white p-6 rounded-lg shadow">
                <h2 className="text-3xl font-semibold mb-4">Ingredients</h2>
                {fields.ingredients ? (
                  <ul className="space-y-2">
                    {Array.isArray(fields.ingredients) ? (
                      fields.ingredients.map((ing, i) => (
                        <li key={i} className="flex items-center text-lg">
                          <span className="mr-3 text-orange-500">✓</span>{ing}
                        </li>
                      ))
                    ) : (
                      <li>{JSON.stringify(fields.ingredients)}</li>
                    )}
                  </ul>
                ) : (
                  <p className="text-gray-500">No ingredients listed</p>
                )}
              </section>

              <section className="mb-12 bg-white p-6 rounded-lg shadow">
                <h2 className="text-3xl font-semibold mb-4">Instructions</h2>
                {fields.instructions ? (
                  <div className="prose max-w-none space-y-4" dangerouslySetInnerHTML={{ __html: fields.instructions }} />
                ) : (
                  <p className="text-gray-500">No instructions listed</p>
                )}
              </section>

              <section className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-2xl font-semibold mb-4">Comments</h3>
                <p className="text-gray-600 mb-4">Comments feature — integrate a provider like Disqus or build a custom API route for user comments.</p>
                <textarea className="w-full border rounded p-3 mb-3" placeholder="Leave a comment..." rows="3"></textarea>
                <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Post Comment</button>
              </section>
            </div>

            <div>
              <div className="bg-white p-6 rounded-lg shadow sticky top-6">
                <RecipeRating recipeId={recipe.sys.id} />
                
                <div className="border-t pt-6">
                  <h4 className="font-semibold mb-4">Quick Info</h4>
                  <div className="space-y-3 text-sm">
                    {fields.cookingTime && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Prep Time:</span>
                        <strong>{Math.ceil(fields.cookingTime * 0.4)} min</strong>
                      </div>
                    )}
                    {fields.cookingTime && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cook Time:</span>
                        <strong>{fields.cookingTime} min</strong>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-600">Servings:</span>
                      <strong>4</strong>
                    </div>
                  </div>
                </div>

                <div className="border-t mt-6 pt-6">
                  <h4 className="font-semibold mb-3">Share Recipe</h4>
                  <SocialShare title={fields.title} url={pageUrl} />
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}

export async function getStaticPaths() {
  // Use mock recipes for paths during development
  const mockSlugs = mockRecipes.map(r => r.fields.slug)
  const paths = mockSlugs.map((s) => ({ params: { slug: s } }))
  return { paths, fallback: 'blocking' }
}

export async function getStaticProps({ params }) {
  // Try to get from CMS first, fall back to mock data
  const recipe = await getRecipeBySlug(params.slug)
  
  if (!recipe) {
    const mockRecipe = mockRecipes.find(r => r.fields.slug === params.slug)
    if (mockRecipe) {
      return { props: { recipe: mockRecipe }, revalidate: 60 }
    }
    return { notFound: true }
  }

  return { props: { recipe }, revalidate: 60 }
}
