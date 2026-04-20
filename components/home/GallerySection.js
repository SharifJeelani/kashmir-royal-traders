import Image from 'next/image';

const defaultImages = [
  { id: '1', image_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80' },
  { id: '2', image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80' },
  { id: '3', image_url: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600&q=80' },
  { id: '4', image_url: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=600&q=80' },
];

export default function GallerySection({ images = [] }) {
  const displayImages = images.length > 0 ? images : defaultImages;

  return (
    <section className="bg-cream section-padding">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="ornamental-title mb-3">Our Gallery</h2>
        <div className="gold-divider mb-8" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 border-2 border-gold p-2 mt-4 rounded">
          {displayImages.slice(0, 8).map((img) => (
            <div
              key={img.id}
              className="relative h-48 md:h-64 overflow-hidden group cursor-pointer"
            >
              <Image
                src={img.image_url}
                alt="Kashmir handicraft gallery"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/20 transition-colors duration-300 border-0 group-hover:border-2 group-hover:border-gold" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
