import Link from 'next/link'

export default function RecipeCard({ recipe }) {
  const f = recipe.fields
  return (
    <article className="border rounded-lg overflow-hidden hover:shadow-lg transition">
      {f.featuredImage && (
        <img
          src={`https:${f.featuredImage.fields.file.url}?w=400&h=250&fit=fill`}
          alt={f.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{f.description}</p>
        <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
          {f.difficulty && <span>{f.difficulty}</span>}
          {f.cookingTime && <span>{f.cookingTime} min</span>}
        </div>
        <Link href={`/recipes/${f.slug}`} className="text-blue-600 font-semibold hover:text-blue-800">
          Read Recipe →
        </Link>
      </div>
    </article>
  )
}
