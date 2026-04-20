'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useToast } from '@/components/ui/Toast';
import { formatPrice } from '@/lib/helpers';

export default function ProductCard({ product }) {
  const { showToast } = useToast();

  const addToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      const cart = JSON.parse(localStorage.getItem('cartItems') || '[]');
      const existingIndex = cart.findIndex((item) => item.id === product.id);

      if (existingIndex > -1) {
        cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + 1;
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          original_price: product.original_price,
          image: product.images?.[0] || null,
          category: product.category,
          quantity: 1,
        });
      }

      localStorage.setItem('cartItems', JSON.stringify(cart));
      window.dispatchEvent(new Event('cartUpdated'));
      showToast(`${product.name} added to cart!`, 'success');
    } catch {
      showToast('Failed to add to cart', 'error');
    }
  };

  const mainImage = product.images?.[0];

  return (
    <Link href={`/product/${product.id}`} className="block">
      <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow duration-300 group h-full flex flex-col">
        {/* Image */}
        <div className="relative h-56 overflow-hidden flex-shrink-0">
          {mainImage ? (
            <Image
              src={mainImage}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          ) : (
            <div className="w-full h-full bg-cream flex items-center justify-center">
              <span className="text-gold text-4xl">🏺</span>
            </div>
          )}

          {/* Category Badge */}
          <span className="absolute top-3 left-3 bg-gold text-white text-xs px-2 py-1 rounded font-semibold z-10">
            {product.category}
          </span>

          {/* Featured Badge */}
          {product.featured && (
            <span className="absolute top-3 right-3 bg-brown-primary text-gold-light text-xs px-2 py-1 rounded font-semibold z-10">
              ★ Featured
            </span>
          )}
        </div>

        {/* Body */}
        <div className="px-4 py-3 flex flex-col flex-1">
          <h3 className="font-playfair text-brown-primary font-bold text-base leading-snug line-clamp-2">
            {product.name}
          </h3>

          {product.short_description && (
            <p className="text-gray-500 text-sm mt-1 line-clamp-2 flex-1">
              {product.short_description}
            </p>
          )}

          {/* Price Row */}
          <div className="flex justify-between items-center mt-3">
            <span className="text-gold font-bold text-lg">{formatPrice(product.price)}</span>
            {product.original_price && product.original_price > product.price && (
              <span className="text-gray-400 line-through text-sm">
                {formatPrice(product.original_price)}
              </span>
            )}
          </div>

          {/* Stock indicator */}
          {product.stock <= 5 && product.stock > 0 && (
            <p className="text-red-500 text-xs mt-1">Only {product.stock} left!</p>
          )}
          {product.stock === 0 && (
            <p className="text-red-600 text-xs mt-1 font-semibold">Out of stock</p>
          )}

          {/* Add to Cart */}
          <button
            onClick={addToCart}
            disabled={product.stock === 0}
            className={`btn-primary w-full mt-3 text-sm rounded ${
              product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </Link>
  );
}
