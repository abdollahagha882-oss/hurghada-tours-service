import Link from 'next/link'
import Image from 'next/image'

export default function TourCard({ tour }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
      {/* Image */}
      <div className="relative h-64 rounded-t-2xl overflow-hidden">
        {tour.images && tour.images.length > 0 ? (
          <Image
            src={tour.images[0]}
            alt={tour.title}
            fill
            className="object-cover hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
            <span className="text-white text-lg font-semibold text-center px-4">{tour.title}</span>
          </div>
        )}
        
        {/* Badges */}
        <div className="absolute top-4 left-4">
          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            {tour.category}
          </span>
        </div>
        
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
          <span className="text-orange-500 font-bold">★</span>
          <span className="font-semibold ml-1">{tour.rating}</span>
        </div>
        
        <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded text-sm">
          {tour.images?.length || 0} photos
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 hover:text-blue-600 transition-colors">
          <Link href={`/tours/${tour.slug}`}>{tour.title}</Link>
        </h3>
        
        <p className="text-gray-600 mb-4 line-clamp-2">{tour.description}</p>
        
        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tour.features.slice(0, 2).map((feature, index) => (
            <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
              {feature}
            </span>
          ))}
          {tour.features.length > 2 && (
            <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
              +{tour.features.length - 2} more
            </span>
          )}
        </div>

        {/* Price & Duration */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <span className="text-2xl font-bold text-blue-600">${tour.price}</span>
            <span className="text-gray-500 line-through ml-2">${tour.originalPrice}</span>
          </div>
          <span className="text-gray-500 bg-gray-100 px-3 py-1 rounded-full text-sm">
            {tour.duration}
          </span>
        </div>

        {/* Action Button */}
        <Link href={`/tours/${tour.slug}`}>
          <button className="w-full btn-primary">
            View Gallery & Details
          </button>
        </Link>
      </div>
    </div>
  )
}
