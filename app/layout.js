import './globals.css'
import { Inter, Poppins } from 'next/font/google'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export const metadata = {
  title: 'Hurghada Tours - Best Travel Experiences in Egypt',
  description: 'Discover amazing tours in Hurghada. Diving, desert safari, island tours and more for international tourists.',
  keywords: 'hurghada, tours, egypt, diving, safari, red sea',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.className}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
