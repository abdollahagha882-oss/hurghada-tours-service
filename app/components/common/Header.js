'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">HT</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">HurghadaTours</div>
              <div className="text-sm text-gray-600">Best Travel Experiences</div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">Home</Link>
            <Link href="/tours" className="text-gray-700 hover:text-blue-600 font-medium">Tours</Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium">About</Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium">Contact</Link>
            
            {/* Language Selector */}
            <select className="border rounded-lg px-3 py-2 text-gray-700">
              <option>English</option>
              <option>Deutsch</option>
              <option>Polski</option>
              <option>Română</option>
              <option>Čeština</option>
            </select>

            <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-lg">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-2xl text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 bg-white border rounded-lg p-4">
            <Link href="/" className="block py-2 text-gray-700 hover:text-blue-600">Home</Link>
            <Link href="/tours" className="block py-2 text-gray-700 hover:text-blue-600">Tours</Link>
            <Link href="/about" className="block py-2 text-gray-700 hover:text-blue-600">About</Link>
            <Link href="/contact" className="block py-2 text-gray-700 hover:text-blue-600">Contact</Link>
            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-lg mt-4">
              Book Now
            </button>
          </div>
        )}
      </nav>
    </header>
  )
}
