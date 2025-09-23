import Image from 'next/image';

export default function Home() {
  const tours = [
    {
      id: 1,
      title: "Red Sea Diving Adventure",
      description: "Explore the breathtaking coral reefs with professional diving instructors.",
      price: 75,
      originalPrice: 90,
      duration: "6 hours",
      features: ["Professional Guide", "Full Equipment", "+2 more"],
      rating: 4.8,
      category: "Water Sports",
      image: "/api/placeholder/400/250"
    },
    {
      id: 2,
      title: "Desert Safari Experience", 
      description: "Quad biking, camel riding, and traditional Bedouin experience.",
      price: 55,
      originalPrice: 65,
      duration: "8 hours",
      features: ["Quad Biking", "Camel Ride", "+2 more"],
      rating: 4.7,
      category: "Desert",
      image: "/api/placeholder/400/250"
    },
    {
      id: 3,
      title: "Snorkeling Paradise Tour",
      description: "Enjoy the beauty of Red Sea marine life with guided snorkeling.",
      price: 45,
      originalPrice: 55,
      duration: "5 hours", 
      features: ["Snorkeling Gear", "Boat Trip", "+2 more"],
      rating: 4.9,
      category: "Water Sports",
      image: "/api/placeholder/400/250"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* الهيدر */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Amazing Tours in Hurghada</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Experience the best of Red Sea adventures with our exclusive tours. From diving to desert safaris, create unforgettable memories.</p>
          <div className="space-x-4">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300">
              Explore All Tours
            </button>
            <button className="border border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition duration-300">
              Watch Video Tour
            </button>
          </div>
        </div>
      </header>

      {/* الإحصائيات */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="text-4xl font-bold text-blue-600 mb-2">2,000+</div>
            <div className="text-gray-600 text-lg">Happy Tourists</div>
          </div>
          <div className="p-6">
            <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
            <div className="text-gray-600 text-lg">Amazing Tours</div>
          </div>
          <div className="p-6">
            <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
            <div className="text-gray-600 text-lg">Satisfaction Rate</div>
          </div>
        </div>
      </section>

      {/* البطاقات */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Featured Adventures</h2>
            <p className="text-gray-600 text-lg">Discover our most popular tours chosen by thousands of international tourists</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tours.map((tour) => (
              <div key={tour.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition duration-300">
                {/* الصورة */}
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 relative flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-6xl mb-2">🌊</div>
                    <div className="text-lg font-semibold">Tour Photos</div>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                    🖼️ 4 photos
                  </span>
                </div>
                
                {/* المحتوى */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                      {tour.category}
                    </span>
                    <span className="flex items-center text-yellow-500 bg-yellow-50 px-2 py-1 rounded">
                      ★ {tour.rating}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{tour.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{tour.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {tour.features.map((feature, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm">
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-2xl font-bold text-blue-600">${tour.price}</span>
                      <span className="text-gray-400 line-through ml-2">${tour.originalPrice}</span>
                      <div className="text-gray-500 text-sm mt-1">{tour.duration}</div>
                    </div>
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300 font-medium">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
