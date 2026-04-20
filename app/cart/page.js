'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '@/lib/helpers';
import { useToast } from '@/components/ui/Toast';

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [mounted, setMounted] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    setMounted(true);
    const loadCart = () => {
      try {
        const stored = JSON.parse(localStorage.getItem('cartItems') || '[]');
        setCart(stored);
      } catch {
        setCart([]);
      }
    };
    loadCart();
    window.addEventListener('cartUpdated', loadCart);
    return () => window.removeEventListener('cartUpdated', loadCart);
  }, []);

  const updateQuantity = (id, newQty) => {
    if (newQty < 1) {
      removeItem(id);
      return;
    }
    const updated = cart.map((item) =>
      item.id === id ? { ...item, quantity: newQty } : item
    );
    setCart(updated);
    localStorage.setItem('cartItems', JSON.stringify(updated));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    localStorage.setItem('cartItems', JSON.stringify(updated));
    window.dispatchEvent(new Event('cartUpdated'));
    showToast('Item removed from cart', 'info');
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  const shipping = subtotal > 1000 ? 0 : 150;
  const total = subtotal + shipping;

  if (!mounted) return null;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center py-24 px-4">
        <span className="text-8xl mb-6">🛒</span>
        <h2 className="font-playfair text-3xl text-brown-primary font-bold mb-3">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8 text-center">Discover our beautiful collection of authentic Kashmiri handicrafts</p>
        <Link href="/shop" className="btn-primary rounded inline-block">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream py-10">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="font-playfair text-3xl text-brown-primary font-bold mb-8">
          Shopping Cart ({cart.length} item{cart.length !== 1 ? 's' : ''})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gold/20 overflow-hidden">
              {/* Table Header */}
              <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-100 text-sm font-semibold text-gray-600">
                <div className="col-span-5">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-1 text-center">Total</div>
                <div className="col-span-1"></div>
              </div>

              {cart.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-4 px-6 py-5 border-b border-gray-100 items-center last:border-0">
                  {/* Image & Name */}
                  <div className="col-span-12 md:col-span-5 flex items-center gap-4">
                    <Link href={`/product/${item.id}`} className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-gold/20">
                      {item.image ? (
                        <Image src={item.image} alt={item.name} fill className="object-cover" sizes="64px" />
                      ) : (
                        <div className="w-full h-full bg-cream flex items-center justify-center text-2xl">🏺</div>
                      )}
                    </Link>
                    <div>
                      <Link href={`/product/${item.id}`} className="font-playfair text-brown-primary font-bold hover:text-gold transition-colors text-sm">
                        {item.name}
                      </Link>
                      <p className="text-xs text-gray-400 mt-0.5">{item.category}</p>
                      <p className="text-gold font-bold text-sm md:hidden mt-1">{formatPrice(item.price)}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="hidden md:block col-span-2 text-center text-gray-700 text-sm">
                    {formatPrice(item.price)}
                  </div>

                  {/* Quantity */}
                  <div className="col-span-6 md:col-span-3 flex items-center justify-start md:justify-center">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                        className="w-9 h-9 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors font-bold"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm font-bold text-brown-primary">
                        {item.quantity || 1}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                        className="w-9 h-9 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Line Total */}
                  <div className="col-span-4 md:col-span-1 text-right md:text-center text-gold font-bold text-sm">
                    {formatPrice(item.price * (item.quantity || 1))}
                  </div>

                  {/* Remove */}
                  <div className="col-span-2 md:col-span-1 flex justify-end">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-400 hover:text-red-600 transition-colors p-1"
                      aria-label="Remove item"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between mt-4">
              <Link href="/shop" className="flex items-center gap-2 text-gold hover:text-gold-dark text-sm font-medium transition-colors">
                ← Continue Shopping
              </Link>
              <button
                onClick={() => {
                  setCart([]);
                  localStorage.setItem('cartItems', '[]');
                  window.dispatchEvent(new Event('cartUpdated'));
                  showToast('Cart cleared', 'info');
                }}
                className="text-red-400 hover:text-red-600 text-sm font-medium transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-xl shadow-sm border border-gold/20 p-6 sticky top-24">
              <h2 className="font-playfair text-xl text-brown-primary font-bold mb-6 pb-3 border-b border-gold/20">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal ({cart.length} items)</span>
                  <span className="font-medium text-brown-primary">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className={`font-medium ${shipping === 0 ? 'text-green-600' : 'text-brown-primary'}`}>
                    {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                  </span>
                </div>
                {shipping === 0 && (
                  <p className="text-green-600 text-xs">🎉 You qualify for free shipping!</p>
                )}
                {shipping > 0 && (
                  <p className="text-gray-400 text-xs">Free shipping on orders above ₹1,000</p>
                )}
              </div>

              <div className="border-t-2 border-gold/30 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-brown-primary">Total</span>
                  <span className="font-bold text-gold text-2xl">{formatPrice(total)}</span>
                </div>
              </div>

              <Link href="/checkout" className="btn-primary w-full block text-center rounded text-base py-4">
                Proceed to Checkout
              </Link>

              <div className="mt-4 flex items-center justify-center gap-2 text-gray-400 text-xs">
                <span>🔒</span>
                <span>Secure Checkout - 100% Safe</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
