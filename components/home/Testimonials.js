export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Anna Schmidt",
      country: "Germany",
      text: "Amazing experience! The diving tour was incredible.",
      rating: 5
    },
    {
      id: 2,
      name: "Jan Kowalski",
      country: "Poland",
      text: "Best desert safari ever! Highly recommended.",
      rating: 5
    }
  ]

  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                {'★'.repeat(testimonial.rating)}
                {'☆'.repeat(5 - testimonial.rating)}
              </div>
              <p className="text-gray-700 mb-4">"{testimonial.text}"</p>
              <div className="font-semibold">{testimonial.name}</div>
              <div className="text-gray-600 text-sm">{testimonial.country}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
