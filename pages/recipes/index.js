import { useState, useMemo } from 'react'
import { NextSeo } from 'next-seo'
import RecipeCard from '../../components/RecipeCard'
import { mockRecipes } from '../../lib/mockData'

export default function Recipes({ recipes = [] }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('')
  const [selectedCuisine, setSelectedCuisine] = useState('')

  // Use mock data if no CMS data
  const allRecipes = recipes.length > 0 ? recipes : mockRecipes

  const difficulties = ['Easy', 'Medium', 'Hard']
  const cuisines = [...new Set(allRecipes.map(r => r.fields.cuisine).filter(Boolean))]

  const filtered = useMemo(() => {
    return allRecipes.filter(r => {
      const matchSearch = !searchTerm || r.fields.title?.toLowerCase().includes(searchTerm.toLowerCase()) || r.fields.description?.toLowerCase().includes(searchTerm.toLowerCase())
      const matchDifficulty = !selectedDifficulty || r.fields.difficulty === selectedDifficulty
      const matchCuisine = !selectedCuisine || r.fields.cuisine === selectedCuisine
      return matchSearch && matchDifficulty && matchCuisine
    })
  }, [allRecipes, searchTerm, selectedDifficulty, selectedCuisine])

  return (
    <>
      <NextSeo
        title="All Recipes"
        description="Browse our complete collection of recipes from around the world."
      />
      <main className="bg-gray-50 py-8">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-bold mb-2">All Recipes</h1>
          <p className="text-gray-600 mb-8">Explore {allRecipes.length} recipes from different cuisines</p>

          <div className="bg-white p-6 rounded-lg shadow mb-8">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-2">Search</label>
                <input
                  type="text"
                  placeholder="Search by recipe name or ingredient..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Difficulty</label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="px-4 py-2 border rounded focus:outline-none focus:border-blue-500"
                >
                  <option value="">All Levels</option>
                  {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Cuisine</label>
                <select
                  value={selectedCuisine}
                  onChange={(e) => setSelectedCuisine(e.target.value)}
                  className="px-4 py-2 border rounded focus:outline-none focus:border-blue-500"
                >
                  <option value="">All Cuisines</option>
                  {cuisines.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div>
              <p className="text-gray-600 mb-6">Showing {filtered.length} recipe{filtered.length !== 1 ? 's' : ''}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map(r => <RecipeCard key={r.sys.id} recipe={r} />)}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg">
              <p className="text-gray-500 text-lg mb-4">No recipes found matching your criteria.</p>
              <p className="text-gray-400">Try adjusting your search filters or browse all recipes.</p>
            </div>
          )}
        </div>
      </main>
    </>
  )
}

export async function getStaticProps() {
  // Placeholder - in real app, fetch all recipes from CMS
  return { props: { recipes: [] }, revalidate: 60 }
}
