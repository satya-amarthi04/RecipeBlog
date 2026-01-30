import Link from 'next/link'
import { NextSeo } from 'next-seo'
import RecipeCard from '../components/RecipeCard'
import { getFeaturedRecipes } from '../lib/contentful'
import { mockRecipes } from '../lib/mockData'
import { useState } from 'react'

export default function Home({ featured = [] }) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  // Use mock data if no CMS data
  const recipes = featured.length > 0 ? featured : mockRecipes.filter(r => r.fields.isFeatured)
  const recentRecipes = mockRecipes.slice(0, 3)

  return (
    <>
      <NextSeo
        title="Recipe Blog - Discover Delicious Recipes"
        description="Explore a curated collection of recipes from around the world. Find easy, delicious recipes for every occasion."
        openGraph={{
          type: 'website',
          url: 'http://localhost:3000',
          title: 'Recipe Blog - Discover Delicious Recipes',
          description: 'Explore curated recipes from around the world.'
        }}
      />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl font-bold mb-4">Discover Delicious Recipes</h1>
            <p className="text-xl mb-8 opacity-90">Explore thousands of recipes from around the world, from quick weeknight dinners to impressive special occasion dishes.</p>
            <Link href="/recipes" className="inline-block bg-white text-orange-600 font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition">
              Browse All Recipes
            </Link>
          </div>
        </section>

        <div className="container mx-auto px-6">
          {/* Featured Section */}
          <section className="py-12">
            <h2 className="text-4xl font-bold mb-8 text-center">Featured Recipes</h2>
            {recipes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {recipes.map((r) => (
                  <RecipeCard key={r.sys.id} recipe={r} />
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No featured recipes yet. Add your Contentful credentials to see recipes.</p>
            )}
          </section>

          {/* Categories Section */}
          <section className="py-12 bg-gray-50 -mx-6 px-6">
            <h2 className="text-4xl font-bold mb-8 text-center">Browse by Cuisine</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Italian', 'Thai', 'Mexican', 'Japanese', 'Greek', 'Indian', 'French', 'Chinese'].map((cuisine) => (
                <div key={cuisine} className="bg-white p-6 rounded-lg shadow text-center hover:shadow-lg transition cursor-pointer">
                  <h3 className="font-semibold text-lg">{cuisine}</h3>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Recipes */}
          <section className="py-12">
            <h2 className="text-3xl font-bold mb-8">Recent Additions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentRecipes.map((r) => (
                <RecipeCard key={r.sys.id} recipe={r} />
              ))}
            </div>
          </section>

          {/* Newsletter Section */}
          <section className="bg-blue-50 p-8 rounded-lg my-12">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-2">Subscribe to Our Newsletter</h2>
              <p className="text-gray-700 mb-6">Get new recipes delivered to your inbox every week. Never miss out on delicious ideas!</p>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="px-8 py-3 bg-blue-600 text-white font-bold rounded hover:bg-blue-700 transition"
                >
                  Subscribe
                </button>
              </form>
              {subscribed && <p className="text-green-600 mt-3 font-semibold">Thank you for subscribing!</p>}
            </div>
          </section>

          {/* Stats Section */}
          <section className="py-12 bg-gray-900 text-white -mx-6 px-6">
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold">{mockRecipes.length}+</div>
                <p className="text-gray-400 mt-2">Recipes</p>
              </div>
              <div>
                <div className="text-4xl font-bold">50K+</div>
                <p className="text-gray-400 mt-2">Users</p>
              </div>
              <div>
                <div className="text-4xl font-bold">8</div>
                <p className="text-gray-400 mt-2">Cuisines</p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

export async function getStaticProps() {
  const featured = await getFeaturedRecipes()
  return { props: { featured }, revalidate: 60 }
}
