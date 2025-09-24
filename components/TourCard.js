// components/TourCard.js
import Image from 'next/image';

export default function TourCard({ tour }) {
  return (
    <div className="tour-card">
      <div className="image-container">
        <Image 
          src={tour.image} 
          alt={tour.title}
          width={400}
          height={250}
          className="tour-image"
        />
        <span className="photo-count">🖼️ {tour.photos.length} photos</span>
      </div>

      <div className="card-content">
        <h3>{tour.title}</h3>
        <div className="price-duration">
          <span className="price">${tour.price} <del>${tour.originalPrice}</del></span>
          <span className="duration">{tour.duration} hours</span>
        </div>
        
        <div className="features">
          {tour.features.map((feature, index) => (
            <span key={index} className="feature-tag">{feature}</span>
          ))}
        </div>

        <button className="view-details-btn">
          View Gallery & Details
        </button>
      </div>
    </div>
  );
}