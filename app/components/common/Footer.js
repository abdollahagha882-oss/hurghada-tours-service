import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">HT</span>
              </div>
              <span className="text-2xl font-bold">HurghadaTours</span>
            </Link>
            <p className="text-blue-200 mb-6 max-w-md">
              Your premier choice for unforgettable travel experiences in Hurghada. 
              We specialize in creating magical moments for international tourists.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                <span>📘</span>
              </div>
              <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                <span>📷</span>
              </div>
              <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                <span>🐦</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/tours" className="text-blue-200 hover:text-white transition-colors">All Tours</Link></li>
              <li><Link href="/about" className="text-blue-200 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-blue-200 hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="text-blue-200 hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-blue-200">
              <div className="flex items-center space-x-2">
                <span>📧</span>
                <span>info@hurghadatours.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>📱</span>
                <span>+20 100 000 0000</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>📍</span>
                <span>Hurghada, Red Sea, Egypt</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-700 mt-12 pt-8 flex flex-col lg:flex-row justify-between items-center">
          <p className="text-blue-300 text-sm">
            © 2024 Hurghada Tours. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 lg:mt-0">
            <Link href="/privacy" className="text-blue-300 hover:text-white text-sm transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-blue-300 hover:text-white text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
