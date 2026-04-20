'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

const categories = ['Furniture', 'Carpets', 'Paper Mache', 'Decor'];

const priceRanges = [
  { label: 'Under ₹5,000', min: 0, max: 5000 },
  { label: '₹5,000 - ₹20,000', min: 5000, max: 20000 },
  { label: '₹20,000 - ₹50,000', min: 20000, max: 50000 },
  { label: '₹50,000 - ₹1,00,000', min: 50000, max: 100000 },
  { label: 'Above ₹1,00,000', min: 100000, max: 999999 },
];

export default function FilterSidebar({ currentCategory, currentMinPrice, currentMaxPrice }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete('page');
    router.push(`/shop?${params.toString()}`);
  };

  const clearAllFilters = () => {
    router.push('/shop');
  };

  const sidebarContent = (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-playfair text-brown-primary font-bold text-lg mb-3 border-b border-gold/30 pb-2">
          Categories
        </h3>
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => updateFilter('category', '')}
              className={`flex items-center gap-2 w-full text-left text-sm py-1 transition-colors ${
                !currentCategory ? 'text-gold font-semibold' : 'text-gray-600 hover:text-gold'
              }`}
            >
              <span className={`w-4 h-4 rounded border-2 flex items-center justify-center ${!currentCategory ? 'border-gold bg-gold' : 'border-gray-300'}`}>
                {!currentCategory && <span className="text-white text-xs">✓</span>}
              </span>
              All Products
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => updateFilter('category', cat)}
                className={`flex items-center gap-2 w-full text-left text-sm py-1 transition-colors ${
                  currentCategory === cat ? 'text-gold font-semibold' : 'text-gray-600 hover:text-gold'
                }`}
              >
                <span className={`w-4 h-4 rounded border-2 flex items-center justify-center ${currentCategory === cat ? 'border-gold bg-gold' : 'border-gray-300'}`}>
                  {currentCategory === cat && <span className="text-white text-xs">✓</span>}
                </span>
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-playfair text-brown-primary font-bold text-lg mb-3 border-b border-gold/30 pb-2">
          Price Range
        </h3>
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => { updateFilter('minPrice', ''); updateFilter('maxPrice', ''); }}
              className={`flex items-center gap-2 w-full text-left text-sm py-1 transition-colors ${
                !currentMinPrice && !currentMaxPrice ? 'text-gold font-semibold' : 'text-gray-600 hover:text-gold'
              }`}
            >
              <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${!currentMinPrice && !currentMaxPrice ? 'border-gold' : 'border-gray-300'}`}>
                {(!currentMinPrice && !currentMaxPrice) && <span className="w-2 h-2 rounded-full bg-gold block" />}
              </span>
              All Prices
            </button>
          </li>
          {priceRanges.map((range) => {
            const isSelected = String(currentMinPrice) === String(range.min) && String(currentMaxPrice) === String(range.max);
            return (
              <li key={range.label}>
                <button
                  onClick={() => {
                    const params = new URLSearchParams(searchParams.toString());
                    params.set('minPrice', range.min);
                    params.set('maxPrice', range.max);
                    params.delete('page');
                    router.push(`/shop?${params.toString()}`);
                  }}
                  className={`flex items-center gap-2 w-full text-left text-sm py-1 transition-colors ${
                    isSelected ? 'text-gold font-semibold' : 'text-gray-600 hover:text-gold'
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-gold' : 'border-gray-300'}`}>
                    {isSelected && <span className="w-2 h-2 rounded-full bg-gold block" />}
                  </span>
                  {range.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Clear Filters */}
      {(currentCategory || currentMinPrice || currentMaxPrice) && (
        <button
          onClick={clearAllFilters}
          className="w-full text-center text-sm text-red-500 hover:text-red-700 border border-red-200 rounded py-2 transition-colors"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex items-center gap-2 btn-primary rounded text-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          {mobileOpen ? 'Hide Filters' : 'Show Filters'}
        </button>
        {mobileOpen && (
          <div className="mt-4 bg-white rounded-lg p-4 shadow-md border border-gold/20">
            {sidebarContent}
          </div>
        )}
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64 flex-shrink-0">
        <div className="bg-white rounded-lg p-6 shadow-md border border-gold/20 sticky top-24">
          {sidebarContent}
        </div>
      </div>
    </>
  );
}
