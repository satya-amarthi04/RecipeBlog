import { useState } from 'react'

export default function RecipeRating({ recipeId }) {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const handleRate = (value) => {
    setRating(value)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 2000)
  }

  return (
    <div className="mb-6">
      <h4 className="font-semibold mb-2">Rate this Recipe</h4>
      <div className="flex gap-2 mb-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => handleRate(star)}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            className="text-3xl transition"
          >
            {(hoverRating || rating) >= star ? '⭐' : '☆'}
          </button>
        ))}
      </div>
      {submitted && <p className="text-green-600 text-sm">Thanks for rating!</p>}
    </div>
  )
}
