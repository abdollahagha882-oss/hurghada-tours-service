import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { toursData, getTourInfoFromSlug } from '../../data/tours-data';
import ImageGallery from '../../components/gallery/ImageGallery';

export async function generateStaticParams() {
  return toursData.map((tour) => ({
    slug: tour.slug,
  }));
}

export default function TourDetail({ params }) {
  const tour = getTourInfoFromSlug(params.slug);

  if (!tour) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 rtl:space-x-reverse">
            <span className="text-2xl font-bold text-blue-600">🏝️</span>
            <span className="text-xl font-bold text-gray-800">رحلات الغردقة</span>
          </Link>
          <Link href="/tours" className="text-blue-600 hover:text-blue-800 font-medium">
            كل الرحلات
          </Link>
        </div>
      </div>

      {/* Tour Details Section */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative h-96 w-full rounded-lg overflow-hidden">
              <Image
                src={tour.images[0]}
                alt={tour.title}
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
            </div>

            <div className="p-4">
              <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-2.5 py-0.5 rounded-full">{tour.category}</span>
              <h1 className="text-4xl lg:text-5xl font-bold mt-4 mb-2">{tour.title}</h1>
              <div className="flex items-center mb-4">
                <span className="text-yellow-500 text-xl">{'★'.repeat(Math.floor(tour.rating))}</span>
                <span className="text-gray-300 text-xl">{'★'.repeat(5 - Math.floor(tour.rating))}</span>
                <span className="text-gray-600 ml-2 text-sm font-medium">({tour.reviews} تقييم)</span>
              </div>
              <p className="text-gray-600 text-lg mb-6">{tour.description}</p>
              
              <div className="bg-gray-100 p-4 rounded-lg mb-6">
                <h3 className="font-semibold text-lg mb-2">مميزات الرحلة</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-700">
                  {tour.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span> {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-gray-400 line-through text-lg mr-2">{tour.originalPrice} جنيه</span>
                  <span className="text-blue-600 text-4xl font-bold">{tour.price} جنيه</span>
                </div>
                <div className="text-right">
                  <span className="text-gray-600 text-sm block">المدة</span>
                  <span className="text-lg font-semibold text-gray-800">{tour.duration}</span>
                </div>
              </div>

              <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg text-lg hover:bg-blue-700 transition-colors">
                احجز الرحلة الآن
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-4">معرض الصور</h2>
        <ImageGallery images={tour.images} />
      </div>

      {/* Related Tours */}
      <section className="bg-gray-100 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">رحلات ذات صلة</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {toursData.filter(t => t.slug !== tour.slug && t.category === tour.category).slice(0, 3).map(relatedTour => (
              <Link key={relatedTour.id} href={`/tours/${relatedTour.slug}`} className="block bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                <div className="relative w-full h-48">
                  <Image
                    src={relatedTour.images[0]}
                    alt={relatedTour.title}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                  <span className="absolute top-2 right-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">{relatedTour.category}</span>
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{relatedTour.title}</h3>
                  <p className="text-blue-600 font-bold text-lg mb-2">{relatedTour.price} جنيه</p>
                  <div className="flex items-center text-gray-500 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <span>{relatedTour.duration}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-4">
            <h4 className="text-xl font-bold mb-2">للاستفسار:</h4>
            <p className="flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.741 4.446a1 1 0 01-.54 1.06l-1.548.774a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.06-.54l4.446.741A1 1 0 0118 16.847V18a1 1 0 01-1 1H3a1 1 0 01-1-1v-2.153z" clipRule="evenodd" />
              </svg>
              +201148577199
            </p>
            <p className="flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              abdollahagha882@gmail.com
            </p>
          </div>
          <p className="text-gray-400 text-sm">
            © 2024 رحلات الغردقة السياحية. جميع الحقوق محفوظة.
          </p>
        </div>
      </footer>
    </div>
  );
}
