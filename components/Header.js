import Link from 'next/link'
import { useRouter } from 'next/router'
import LanguageSwitcher from './LanguageSwitcher'

export default function Header() {
  const router = useRouter()

  return (
    <header className="bg-white shadow">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-orange-600">
          🍳 RecipeHub
        </Link>
        
        <ul className="hidden md:flex gap-8">
          <li>
            <Link href="/" className={`font-medium ${router.pathname === '/' ? 'text-orange-600' : 'hover:text-orange-600'}`}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/recipes" className={`font-medium ${router.pathname === '/recipes' ? 'text-orange-600' : 'hover:text-orange-600'}`}>
              Recipes
            </Link>
          </li>
          <li>
            <Link href="/about" className={`font-medium ${router.pathname === '/about' ? 'text-orange-600' : 'hover:text-orange-600'}`}>
              About
            </Link>
          </li>
          <li>
            <Link href="/contact" className={`font-medium ${router.pathname === '/contact' ? 'text-orange-600' : 'hover:text-orange-600'}`}>
              Contact
            </Link>
          </li>
        </ul>

        <LanguageSwitcher />
      </nav>
    </header>
  )
}
