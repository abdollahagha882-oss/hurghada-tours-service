// components/gallery/ImageGallery.js
export default function ImageGallery({ images }) {
  return (
    <div className="image-gallery">
      {images?.map((image, index) => (
        <img key={index} src={image} alt={`Gallery ${index + 1}`} />
      ))}
    </div>
  );
}
