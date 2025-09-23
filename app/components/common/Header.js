'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import LanguageSwitcher from './LanguageSwitcher'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">HT</span>
            </div>
            <span className={`text-2xl font-bold transition-colors duration-300 ${
              isScrolled ? 'text-blue-600' : 'text-white'
            }`}>HurghadaTours</span>
          </Link>
          
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/" className={`font-medium transition-colors duration-300 hover:text-blue-600 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Home</Link>
            <Link href="/tours" className={`font-medium transition-colors duration-300 hover:text-blue-600 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Tours</Link>
            <Link href="/about" className={`font-medium transition-colors duration-300 hover:text-blue-600 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>About</Link>
            <Link href="/contact" className={`font-medium transition-colors duration-300 hover:text-blue-600 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Contact</Link>
            <LanguageSwitcher isScrolled={isScrolled} />
            <button className="btn-secondary">Book Now</button>
          </div>

          <button 
            className={`lg:hidden text-2xl transition-colors duration-300 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 ${
          isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden`}>
          <div className="py-4 space-y-4">
            <Link href="/" className="block text-gray-700 hover:text-blue-600 font-medium">Home</Link>
            <Link href="/tours" className="block text-gray-700 hover:text-blue-600 font-medium">Tours</Link>
            <Link href="/about" className="block text-gray-700 hover:text-blue-600 font-medium">About</Link>
            <Link href="/contact" className="block text-gray-700 hover:text-blue-600 font-medium">Contact</Link>
            <button className="btn-secondary w-full">Book Now</button>
          </div>
        </div>
      </nav>
    </header>
  )
}
