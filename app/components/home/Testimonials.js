const testimonials = [
  {
    id: 1,
    name: "Anna Schmidt",
    country: "Germany",
    avatar: "🇩🇪",
    text: "The diving tour was absolutely incredible! Professional guides and amazing marine life. Will definitely come back!",
    rating: 5,
    tour: "Red Sea Diving"
  },
  {
    id: 2,
    name: "Jan Kowalski",
    country: "Poland",
    avatar: "🇵🇱",
    text: "Best desert safari experience ever! The quad biking was thrilling and the Bedouin dinner under the stars was magical.",
    rating: 5,
    tour: "Desert Safari"
  },
  {
    id: 3,
    name: "Emma Johnson",
    country: "United Kingdom",
    avatar: "🇬🇧",
    text: "Giftun Island paradise lived up to its name. Crystal clear waters and delicious lunch. Highly recommended!",
    rating: 5,
    tour: "Giftun Island Tour"
  },
  {
    id: 4,
    name: "Maria Popescu",
    country: "Romania",
    avatar: "🇷🇴",
    text: "Excellent service from start to finish. The team was professional and the tours were well organized. Perfect vacation!",
    rating: 5,
    tour: "Multiple Tours"
  }
]

export default function Testimonials() {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-wide">Testimonials</span>
          <h2 className="text-4xl lg:text-5xl font-bold mt-2 mb-4">What Our Guests Say</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied international guests
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg border border-blue-100 card-hover">
              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 text-lg">
                  {'★'.repeat(testimonial.rating)}
                </div>
                <span className="ml-2 text-gray-600">{testimonial.tour}</span>
              </div>
              
              {/* Testimonial Text */}
              <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              
              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div className="ml-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600 text-sm">{testimonial.country}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">2,000+</div>
            <div className="text-gray-600">Happy Guests</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">98%</div>
            <div className="text-gray-600">Satisfaction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">50+</div>
            <div className="text-gray-600">Tour Options</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">24/7</div>
            <div className="text-gray-600">Support</div>
          </div>
        </div>
      </div>
    </section>
  )
}
