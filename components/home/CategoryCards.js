import Image from 'next/image';
import Link from 'next/link';

const categories = [
  {
    name: 'Exquisite Furniture',
    slug: 'Furniture',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
  },
  {
    name: 'Luxurious Carpets',
    slug: 'Carpets',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
  },
  {
    name: 'Paper Mache Art',
    slug: 'Paper Mache',
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600&q=80',
  },
  {
    name: 'Decor & Crafts',
    slug: 'Decor',
    image: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=600&q=80',
  },
];

export default function CategoryCards() {
  return (
    <section className="bg-white border-t-2 border-b-2 border-gold/30">
      <div className="grid grid-cols-2 md:grid-cols-4">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/shop?category=${encodeURIComponent(cat.slug)}`}
            className="relative h-64 overflow-hidden cursor-pointer group block"
          >
            {/* Image */}
            <div className="absolute inset-0 group-hover:scale-110 transition-transform duration-500">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 z-10" />

            {/* Gold Border on Hover */}
            <div className="absolute inset-0 border-0 group-hover:border-4 group-hover:border-gold transition-all duration-300 z-20" />

            {/* Label */}
            <div className="absolute bottom-0 w-full text-center py-4 bg-gradient-to-t from-black/80 to-transparent z-30">
              <span className="text-white font-playfair text-lg font-semibold">
                {cat.name}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
