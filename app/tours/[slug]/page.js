import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { toursData, getTourInfoFromSlug } from '../../data/tours-data'
import ImageGallery from '../../components/gallery/ImageGallery'

export async function generateStaticParams() {
  return toursData.map((tour) => ({
    slug: tour.slug,
  }))
}

export default function TourDetail({ params }) {
  const tour = getTourInfoFromSlug(params.slug)
  
  if (!tour) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <nav className="flex space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <span>›</span>
            <Link href="/tours" className="hover:text-blue-600">Tours</Link>
            <span>›</span>
            <span className="text-blue-600">{tour.title}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Image Gallery */}
          <div>
            <ImageGallery images={tour.images} title={tour.title} />
          </div>

          {/* Tour Details */}
          <div className="space-y-6">
            <div>
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                {tour.category}
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold mt-4 mb-2">{tour.title}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center text-yellow-400">
                  {'★'.repeat(5)}
                  <span className="ml-2 text-gray-700 font-semibold">{tour.rating}</span>
                </div>
                <span className="text-gray-500">({tour.reviews} reviews)</span>
              </div>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed">{tour.description}</p>

            {/* Highlights */}
            <div>
              <h3 className="text-xl font-semibold mb-3">Tour Highlights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {tour.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-xl font-semibold mb-3">What's Included</h3>
              <div className="flex flex-wrap gap-2">
                {tour.features.map((feature, index) => (
                  <span key={index} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            {/* Pricing & Booking */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-3xl font-bold text-blue-600">${tour.price}</span>
                  <span className="text-gray-500 line-through ml-2 text-lg">${tour.originalPrice}</span>
                  <div className="text-green-600 font-semibold mt-1">
                    Save ${tour.originalPrice - tour.price}!
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-gray-600">{tour.duration}</div>
                  <div className="text-sm text-gray-500">per person</div>
                </div>
              </div>

              <button className="w-full btn-primary text-lg py-4">
                Book This Tour Now
              </button>

              <div className="text-center mt-4 text-sm text-gray-600">
                Free cancellation up to 24 hours before tour
              </div>
            </div>
          </div>
        </div>

        {/* Related Tours */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8 text-center">You Might Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {toursData
              .filter(t => t.slug !== tour.slug)
              .slice(0, 3)
              .map(relatedTour => (
                <Link key={relatedTour.id} href={`/tours/${relatedTour.slug}`}>
                  <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="relative h-48">
                      {relatedTour.images && relatedTour.images.length > 0 ? (
                        <Image
                          src={relatedTour.images[0]}
                          alt={relatedTour.title}
                          fill
                          className="object-cover rounded-t-lg"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200 rounded-t-lg flex items-center justify-center">
                          <span className="text-gray-500">No image</span>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold mb-2">{relatedTour.title}</h3>
                      <div className="flex justify-between items-center">
                        <span className="text-blue-600 font-bold">${relatedTour.price}</span>
                        <span className="text-gray-500 text-sm">{relatedTour.duration}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
