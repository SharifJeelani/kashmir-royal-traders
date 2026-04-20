import Image from 'next/image';

export default function ValleyBanner() {
  return (
    <section className="relative h-64 md:h-96 overflow-hidden">
      {/* Background */}
      <Image
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
        alt="Valley of Kashmir"
        fill
        className="object-cover"
        sizes="100vw"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-brown-primary/70" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8 z-10">
        <h2 className="font-playfair italic text-gold text-3xl md:text-4xl font-bold">
          ✦ From the Valley of Kashmir ✦
        </h2>
        <div className="w-16 h-0.5 bg-gold my-4 mx-auto" />
        <p className="font-playfair italic text-cream/90 max-w-xl text-lg leading-relaxed">
          Every piece tells a story of tradition, patience,
          and artistry passed through generations...
        </p>
      </div>
    </section>
  );
}
