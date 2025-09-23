import Link from 'next/link'
import Image from 'next/image'
import { toursData } from '../../data/tours-data'

export default function FeaturedTours() {
  const featuredTours = toursData.slice(0, 3) // أول 3 جولات كمميزة

  return (
    <section className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-wide">Popular Tours</span>
          <h2 className="text-4xl lg:text-5xl font-bold mt-2 mb-4">Featured Adventures</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most popular tours chosen by thousands of international tourists
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {featuredTours.map((tour) => (
            <div key={tour.id} className="bg-white rounded-2xl shadow-xl card-hover group">
              {/* Tour Image */}
              <div className="relative h-64 rounded-t-2xl overflow-hidden">
                {tour.images && tour.images.length > 0 ? (
                  <Image 
                    src={tour.images[0]} 
                    alt={tour.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                    <span className="text-white text-lg font-semibold">{tour.title}</span>
                  </div>
                )}
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {tour.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                  <span className="text-orange-500 font-bold">★</span>
                  <span className="font-semibold ml-1">{tour.rating}</span>
                  <span className="text-gray-500 text-sm ml-1">({tour.reviews})</span>
                </div>
                <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded text-sm">
                  {tour.images?.length || 0} photos
                </div>
              </div>

              {/* Tour Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">{tour.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{tour.description}</p>
                
                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {tour.features.slice(0, 3).map((feature, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                      {feature}
                    </span>
                  ))}
                  {tour.features.length > 3 && (
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                      +{tour.features.length - 3} more
                    </span>
                  )}
                </div>

                {/* Price and Duration */}
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <span className="text-2xl font-bold text-blue-600">${tour.price}</span>
                    <span className="text-gray-500 line-through ml-2">${tour.originalPrice}</span>
                  </div>
                  <span className="text-gray-500">{tour.duration}</span>
                </div>

                {/* Action Button */}
                <Link href={`/tours/${tour.slug}`}>
                  <button className="w-full btn-primary group-hover:bg-blue-700">
                    View Gallery & Book
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/tours">
            <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300">
              View All {toursData.length} Tours
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}
