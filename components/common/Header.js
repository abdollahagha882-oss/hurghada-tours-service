import { useState } from 'react'
import Link from 'next/link'
import LanguageSwitcher from './LanguageSwitcher'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-lg">
      <nav className="container mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          <Link href="/">
            <a className="text-2xl font-bold text-blue-600">HurghadaTours</a>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/"><a className="text-gray-700 hover:text-blue-600">Home</a></Link>
            <Link href="/tours"><a className="text-gray-700 hover:text-blue-600">Tours</a></Link>
            <Link href="/about"><a className="text-gray-700 hover:text-blue-600">About</a></Link>
            <Link href="/contact"><a className="text-gray-700 hover:text-blue-600">Contact</a></Link>
            <LanguageSwitcher />
          </div>

          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4">
            <Link href="/"><a className="block py-2 text-gray-700">Home</a></Link>
            <Link href="/tours"><a className="block py-2 text-gray-700">Tours</a></Link>
            <Link href="/about"><a className="block py-2 text-gray-700">About</a></Link>
            <Link href="/contact"><a className="block py-2 text-gray-700">Contact</a></Link>
          </div>
        )}
      </nav>
    </header>
  )
}
