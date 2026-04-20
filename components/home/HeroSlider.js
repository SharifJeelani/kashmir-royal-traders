'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function HeroSlider({ slides = [] }) {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next, slides.length]);

  if (!slides || slides.length === 0) {
    return (
      <div className="relative w-full h-64 md:h-[600px] bg-brown-primary flex items-center justify-center">
        <div className="text-center text-gold">
          <p className="font-playfair text-4xl">Kashmir Royal Traders</p>
          <p className="text-gold-light mt-2">Authentic Kashmiri Handcrafted Luxury</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-64 md:h-[600px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image */}
          <Image
            src={slide.image_url}
            alt={slide.title || 'Kashmir Royal Traders'}
            fill
            className="object-cover"
            priority={index === 0}
            sizes="100vw"
          />

          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10" />

          {/* Content */}
          <div className="absolute left-8 md:left-16 top-1/2 -translate-y-1/2 z-20 max-w-xl">
            <p className="font-playfair italic text-gold-light text-base md:text-lg mb-1 md:mb-2">
              Authentic Kashmiri
            </p>
            <h1 className="font-playfair font-bold text-white text-3xl md:text-6xl leading-tight">
              {slide.title || 'Handcrafted Luxury'}
            </h1>
            <p className="font-playfair italic text-gold-light text-base md:text-xl mt-1 md:mt-2 mb-6 md:mb-8">
              {slide.subtitle || 'for Your Home'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/shop" className="btn-primary inline-block text-center rounded text-sm md:text-base">
                Shop Now
              </Link>
              <Link href="/shop" className="btn-outline inline-block text-center rounded text-sm md:text-base">
                Explore Collection
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Dot Indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-30">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === current ? 'bg-gold w-6' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Arrow Navigation */}
      {slides.length > 1 && (
        <>
          <button
            onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/30 hover:bg-black/60 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors"
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/30 hover:bg-black/60 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors"
            aria-label="Next slide"
          >
            ›
          </button>
        </>
      )}
    </div>
  );
}
