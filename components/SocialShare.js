export default function SocialShare({ title, url }) {
  const encUrl = encodeURIComponent(url)
  const encTitle = encodeURIComponent(title)

  return (
    <div className="flex gap-4 mt-6 pt-6 border-t">
      <a
        href={`https://twitter.com/intent/tweet?url=${encUrl}&text=${encTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-400 hover:text-blue-600 text-sm font-semibold"
      >
        Share on Twitter
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 text-sm font-semibold"
      >
        Share on Facebook
      </a>
      <a
        href={`https://www.pinterest.com/pin/create/button/?url=${encUrl}&description=${encTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-red-600 hover:text-red-800 text-sm font-semibold"
      >
        Share on Pinterest
      </a>
    </div>
  )
}
