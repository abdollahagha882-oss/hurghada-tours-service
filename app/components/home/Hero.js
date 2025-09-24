export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-20 lg:py-32">
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            Discover Amazing Tours in <span className="text-orange-400">Hurghada</span>
          </h1>
          
          <p className="text-xl lg:text-2xl mb-8 text-blue-100 leading-relaxed">
            Experience the best of Red Sea adventures with our exclusive tours. 
            From diving to desert safaris, create unforgettable memories in Egypt's paradise.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105">
              Explore All Tours
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-3 px-6 rounded-lg transition-all duration-300">
              Watch Video Tour
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400">2,000+</div>
              <div className="text-blue-200">Happy Tourists</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400">50+</div>
              <div className="text-blue-200">Amazing Tours</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400">98%</div>
              <div className="text-blue-200">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
