'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '@/lib/helpers';
import { useToast } from '@/components/ui/Toast';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ProductCard from '@/components/shop/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) return;
        const data = await res.json();
        setProduct(data);

        const relRes = await fetch(`/api/products?category=${encodeURIComponent(data.category)}&limit=4`);
        const relData = await relRes.json();
        setRelatedProducts((relData.products || []).filter((p) => p.id !== id).slice(0, 4));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const addToCart = () => {
    if (!product) return;
    try {
      const cart = JSON.parse(localStorage.getItem('cartItems') || '[]');
      const existingIndex = cart.findIndex((item) => item.id === product.id);

      if (existingIndex > -1) {
        cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + quantity;
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          original_price: product.original_price,
          image: product.images?.[0] || null,
          category: product.category,
          quantity,
        });
      }

      localStorage.setItem('cartItems', JSON.stringify(cart));
      window.dispatchEvent(new Event('cartUpdated'));
      showToast(`${product.name} added to cart!`, 'success');
    } catch {
      showToast('Failed to add to cart', 'error');
    }
  };

  const addToWishlist = () => {
    if (!product) return;
    try {
      const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
      if (!wishlist.find((i) => i.id === product.id)) {
        wishlist.push({ id: product.id, name: product.name, price: product.price, image: product.images?.[0] });
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        window.dispatchEvent(new Event('cartUpdated'));
        showToast('Added to wishlist!', 'info');
      } else {
        showToast('Already in wishlist', 'info');
      }
    } catch {
      showToast('Failed to add to wishlist', 'error');
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner size="large" /></div>;
  if (!product) return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <p className="text-2xl font-playfair text-brown-primary mb-4">Product Not Found</p>
      <Link href="/shop" className="btn-primary rounded">Back to Shop</Link>
    </div>
  );

  const images = product.images?.length > 0 ? product.images : [null];
  const discount = product.original_price && product.original_price > product.price
    ? Math.round((1 - product.price / product.original_price) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-cream">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 py-3">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-gold">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-gold">Shop</Link>
            <span>/</span>
            <Link href={`/shop?category=${product.category}`} className="hover:text-gold">{product.category}</Link>
            <span>/</span>
            <span className="text-brown-primary font-medium truncate max-w-[200px]">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="relative h-96 rounded-xl overflow-hidden border-2 border-gold/20 bg-white">
              {images[activeImage] ? (
                <Image
                  src={images[activeImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-cream">
                  <span className="text-8xl">🏺</span>
                </div>
              )}
              {discount > 0 && (
                <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                  -{discount}%
                </span>
              )}
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                      activeImage === idx ? 'border-gold' : 'border-gray-200 hover:border-gold/50'
                    }`}
                  >
                    {img ? (
                      <Image src={img} alt={`Thumbnail ${idx + 1}`} fill className="object-cover" sizes="80px" />
                    ) : (
                      <div className="w-full h-full bg-cream flex items-center justify-center text-2xl">🏺</div>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <span className="inline-block bg-gold/10 text-gold text-sm font-semibold px-3 py-1 rounded-full mb-3 self-start">
              {product.category}
            </span>

            <h1 className="font-playfair text-3xl text-brown-primary font-bold leading-tight mb-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-4">
              <span className="text-gold text-3xl font-bold">{formatPrice(product.price)}</span>
              {product.original_price && product.original_price > product.price && (
                <span className="text-gray-400 line-through text-xl">{formatPrice(product.original_price)}</span>
              )}
              {discount > 0 && (
                <span className="bg-red-100 text-red-600 text-sm font-bold px-2 py-1 rounded">
                  Save {discount}%
                </span>
              )}
            </div>

            {product.short_description && (
              <p className="text-gray-600 leading-relaxed mb-6 border-t border-b border-gray-100 py-4">
                {product.short_description}
              </p>
            )}

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <span className={`w-2.5 h-2.5 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className={`text-sm font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </span>
            </div>

            {/* Quantity */}
            {product.stock > 0 && (
              <div className="flex items-center gap-4 mb-6">
                <label className="text-sm font-semibold text-brown-primary">Quantity:</label>
                <div className="flex items-center border-2 border-gold/30 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors font-bold text-xl"
                  >
                    −
                  </button>
                  <span className="w-12 text-center font-bold text-brown-primary">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="w-10 h-10 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors font-bold text-xl"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={addToCart}
                disabled={product.stock === 0}
                className={`btn-primary rounded text-base py-4 ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button
                onClick={addToWishlist}
                className="btn-outline border-2 border-brown-primary text-brown-primary hover:bg-brown-primary hover:text-white transition-all rounded py-4 text-base font-semibold"
              >
                ♡ Add to Wishlist
              </button>
            </div>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {product.tags.map((tag) => (
                  <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Full Description */}
        {product.full_description && (
          <div className="mt-16 bg-white rounded-xl p-8 border border-gold/20">
            <h2 className="font-playfair text-2xl text-brown-primary font-bold mb-4">Product Description</h2>
            <div className="prose prose-brown max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
              {product.full_description}
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="font-playfair text-2xl text-brown-primary font-bold mb-6">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
