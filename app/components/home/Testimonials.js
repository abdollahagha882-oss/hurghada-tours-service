export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Anna Schmidt",
      country: "Germany",
      text: "The diving tour was absolutely incredible! Professional guides and amazing marine life. Will definitely come back!",
      rating: 5,
      tour: "Red Sea Diving"
    },
    {
      id: 2, 
      name: "Jan Kowalski",
      country: "Poland",
      text: "Best desert safari experience ever! The quad biking was thrilling and the Bedouin dinner under the stars was magical.",
      rating: 5,
      tour: "Desert Safari"
    },
    {
      id: 3,
      name: "Emma Johnson", 
      country: "United Kingdom",
      text: "Giftun Island paradise lived up to its name. Crystal clear waters and delicious lunch. Highly recommended!",
      rating: 5,
      tour: "Island Tour"
    },
    {
      id: 4,
      name: "Maria Popescu",
      country: "Romania", 
      text: "Excellent service from start to finish. The team was professional and the tours were well organized. Perfect vacation!",
      rating: 5,
      tour: "Multiple Tours"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-wide text-sm">Testimonials</span>
          <h2 className="text-4xl lg:text-5xl font-bold mt-2 mb-4 text-gray-900">What Our Guests Say</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied international guests
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg border border-blue-100">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 text-lg">
                  {'★'.repeat(testimonial.rating)}
                </div>
                <span className="ml-2 text-gray-600 text-sm">{testimonial.tour}</span>
              </div>
              
              <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="ml-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600 text-sm">{testimonial.country}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
