import Header from './components/common/Header'
import Hero from './components/home/Hero'
import FeaturedTours from './components/home/FeaturedTours'
import Testimonials from './components/home/Testimonials'
import Footer from './components/common/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <FeaturedTours />
      <Testimonials />
      <Footer />
    </main>
  )
}
