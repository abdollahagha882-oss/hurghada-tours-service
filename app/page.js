"use client";

import Image from 'next/image';
import { useState } from 'react';

export default function Home() {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const tours = [
    {
      id: 1,
      title: "Red Sea Diving Adventure",
      description: "Explore the breathtaking coral reefs of the Red Sea with professional diving instructors. Discover vibrant marine life and underwater wonders like you've never seen before.",
      price: 75,
      originalPrice: 90,
      duration: "6 hours",
      features: ["Professional Guide", "Full Equipment", "Underwater Photos", "Refreshments"],
      rating: 4.8,
      category: "Water Sports",
      reviews: 127,
      difficulty: "Beginner",
      included: ["Equipment", "Guide", "Photos", "Snacks"],
      image: "/images/diving.jpg"
    },
    {
      id: 2,
      title: "Desert Safari Experience", 
      description: "Experience the magic of the Egyptian desert with quad biking, camel riding, and traditional Bedouin hospitality under the stars.",
      price: 55,
      originalPrice: 65,
      duration: "8 hours", 
      features: ["Quad Biking", "Camel Ride", "Bedouin Dinner", "Stargazing"],
      rating: 4.7,
      category: "Desert",
      reviews: 89,
      difficulty: "Moderate",
      included: ["Transport", "Dinner", "Guide", "Equipment"],
      image: "/images/desert.jpg"
    },
    {
      id: 3,
      title: "Snorkeling Paradise Tour",
      description: "Perfect for non-divers! Enjoy the beauty of Red Sea marine life with guided snorkeling in crystal clear waters.",
      price: 45,
      originalPrice: 55,
      duration: "5 hours",
      features: ["Snorkeling Gear", "Boat Trip", "Marine Guide", "Lunch"],
      rating: 4.9,
      category: "Water Sports",
      reviews: 203,
      difficulty: "Easy",
      included: ["Gear", "Boat", "Lunch", "Guide"],
      image: "/images/snorkeling.jpg"
    },
    {
      id: 4,
      title: "Luxury Yacht Cruise",
      description: "Sail the Red Sea in style aboard our luxury yacht. Perfect for couples and special occasions.",
      price: 120,
      originalPrice: 150,
      duration: "4 hours",
      features: ["Luxury Yacht", "Gourmet Food", "Open Bar", "Music"],
      rating: 4.9,
      category: "Luxury",
      reviews: 67,
      difficulty: "Easy",
      included: ["Yacht", "Food", "Drinks", "Music"],
      image: "/images/yacht.jpg"
    },
    {
      id: 5,
      title: "Historical City Tour",
      description: "Discover the rich history and culture of Hurghada with our expert local guides.",
      price: 35,
      originalPrice: 45,
      duration: "3 hours",
      features: ["Local Guide", "Transport", "Museum Tickets", "Souvenirs"],
      rating: 4.6,
      category: "Cultural",
      reviews: 54,
      difficulty: "Easy",
      included: ["Guide", "Transport", "Tickets"],
      image: "/images/cultural.jpg"
    },
    {
      id: 6,
      title: "Fishing Adventure",
      description: "Experience deep sea fishing in the Red Sea. Catch your own dinner with expert fishermen.",
      price: 85,
      originalPrice: 100,
      duration: "5 hours",
      features: ["Fishing Gear", "Expert Guide", "Boat Trip", "Keep Your Catch"],
      rating: 4.7,
      category: "Adventure",
      reviews: 42,
      difficulty: "Moderate",
      included: ["Equipment", "Boat", "Guide", "Licenses"],
      image: "/images/fishing.jpg"
    }
  ];

  const categories = ['All', 'Water Sports', 'Desert', 'Luxury', 'Cultural', 'Adventure'];
  const filteredTours = activeFilter === 'All' ? tours : tours.filter(tour => tour.category === activeFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* الهيدر المحسن */}
      <header className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Discover Amazing Tours in <span className="text-yellow-300">Hurghada</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Experience the best of Red Sea adventures with our exclusive tours. From diving to desert safaris, 
            create unforgettable memories in Egypt's paradise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-300 transition duration-300 transform hover:scale-105 shadow-2xl">
              🚀 Explore All Tours
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-600 transition duration-300 transform hover:scale-105">
              📹 Watch Video Tour
            </button>
          </div>
        </div>
        
        {/* موجات تصميم */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-20">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" className="fill-current text-white"></path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60-42.86V0Z" opacity=".5" className="fill-current text-white"></path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" className="fill-current text-white"></path>
          </svg>
        </div>
      </header>

      {/* الإحصائيات المحسنة */}
      <section className="py-16 bg-white relative -mt-1">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg">
              <div className="text-5xl font-bold text-blue-600 mb-3">2,000+</div>
              <div className="text-gray-700 text-lg font-semibold">Happy Tourists</div>
              <div className="text-gray-500 mt-2">From around the world</div>
            </div>
            <div className="p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl shadow-lg">
              <div className="text-5xl font-bold text-green-600 mb-3">50+</div>
              <div className="text-gray-700 text-lg font-semibold">Amazing Tours</div>
              <div className="text-gray-500 mt-2">Carefully curated experiences</div>
            </div>
            <div className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg">
              <div className="text-5xl font-bold text-purple-600 mb-3">98%</div>
              <div className="text-gray-700 text-lg font-semibold">Satisfaction Rate</div>
              <div className="text-gray-500 mt-2">Customer happiness guaranteed</div>
            </div>
          </div>
        </div>
      </section>

      {/* فلترة البطاقات */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Featured Adventures</h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              Discover our most popular tours chosen by thousands of international tourists
            </p>
          </div>
          
          {/* أزرار التصفية */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-full font-semibold transition duration-300 ${
                  activeFilter === category 
                    ? 'bg-blue-600 text-white shadow-lg transform scale-105' 
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* البطاقات المحسنة */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour) => (
              <div key={tour.id} className="group bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition duration-500 transform hover:-translate-y-2">
                {/* الصورة المحسنة */}
                <div className="relative h-64 bg-gradient-to-br from-blue-400 to-purple-500 overflow-hidden">
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-center transform group-hover:scale-110 transition duration-300">
                      <div className="text-6xl mb-2">🌴</div>
                      <div className="text-2xl font-bold">{tour.category}</div>
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 bg-yellow-400 text-blue-900 px-3 py-1 rounded-full text-sm font-bold">
                    {tour.difficulty}
                  </div>
                  <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                    🖼️ 4 photos
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center space-x-1 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full">
                    <span>★</span>
                    <span>{tour.rating}</span>
                    <span>({tour.reviews})</span>
                  </div>
                </div>
                
                {/* المحتوى المحسن */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 leading-tight">{tour.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{tour.description}</p>
                  
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {tour.features.slice(0, 4).map((feature, index) => (
                      <span key={index} className="bg-gray-50 text-gray-700 px-3 py-2 rounded-lg text-sm text-center border border-gray-200">
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2">Included:</h4>
                    <div className="flex flex-wrap gap-1">
                      {tour.included.map((item, index) => (
                        <span key={index} className="bg-green-50 text-green-700 px-2 py-1 rounded text-xs">
                          ✓ {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-3xl font-bold text-blue-600">${tour.price}</span>
                      <span className="text-gray-400 line-through ml-2 text-lg">${tour.originalPrice}</span>
                      <div className="text-gray-500 text-sm mt-1">{tour.duration}</div>
                    </div>
                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition duration-300 font-semibold transform hover:scale-105">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* قسم جديد - تقييمات العملاء */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white bg-opacity-10 p-8 rounded-2xl backdrop-blur-sm">
              <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
              <p className="text-lg mb-4">"The diving experience was incredible! Professional team and amazing marine life."</p>
              <div className="font-semibold">- Sarah M., UK</div>
            </div>
            <div className="bg-white bg-opacity-10 p-8 rounded-2xl backdrop-blur-sm">
              <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
              <p className="text-lg mb-4">"Desert safari was the highlight of our trip. Unforgettable sunset and delicious dinner."</p>
              <div className="font-semibold">- Ahmed R., Egypt</div>
            </div>
            <div className="bg-white bg-opacity-10 p-8 rounded-2xl backdrop-blur-sm">
              <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
              <p className="text-lg mb-4">"Perfect snorkeling tour for beginners. Crystal clear waters and friendly guides."</p>
              <div className="font-semibold">- Maria L., Spain</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
