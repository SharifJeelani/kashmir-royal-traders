import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import FilterSidebar from '@/components/shop/FilterSidebar';
import ProductGrid from '@/components/shop/ProductGrid';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function ShopPage({ searchParams }) {
  const { category, search, sort, page, minPrice, maxPrice } = searchParams;

  const currentPage = parseInt(page) || 1;
  const perPage = 12;
  const offset = (currentPage - 1) * perPage;

  let products = [];
  let count = 0;

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl && supabaseUrl !== 'your_supabase_project_url' && supabaseUrl.startsWith('http')) {
      const supabase = createServerComponentClient({ cookies });

      let query = supabase
        .from('products')
        .select('*', { count: 'exact' })
        .eq('active', true);

      if (category) query = query.eq('category', category);
      if (search) query = query.ilike('name', `%${search}%`);
      if (minPrice) query = query.gte('price', parseFloat(minPrice));
      if (maxPrice) query = query.lte('price', parseFloat(maxPrice));

      switch (sort) {
        case 'price_asc':
          query = query.order('price', { ascending: true });
          break;
        case 'price_desc':
          query = query.order('price', { ascending: false });
          break;
        case 'newest':
          query = query.order('created_at', { ascending: false });
          break;
        default:
          query = query.order('featured', { ascending: false }).order('created_at', { ascending: false });
      }

      const result = await query.range(offset, offset + perPage - 1);
      products = result.data || [];
      count = result.count || 0;
    }
  } catch {
    // Supabase not configured yet
  }

  const totalPages = Math.ceil(count / perPage);

  return (
    <div className="min-h-screen bg-cream py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-playfair text-3xl text-brown-primary font-bold mb-2">
            {category ? `${category}` : 'All Products'}
          </h1>
          <p className="text-gray-500 text-sm">
            {count} products found
            {category && ` in ${category}`}
            {search && ` for "${search}"`}
          </p>
        </div>

        <div className="flex gap-8 items-start">
          {/* Filter Sidebar */}
          <FilterSidebar
            currentCategory={category}
            currentMinPrice={minPrice}
            currentMaxPrice={maxPrice}
          />

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Search & Sort Bar */}
            <div className="bg-white rounded-lg shadow-sm border border-gold/20 p-4 mb-6 flex flex-col sm:flex-row gap-3">
              <form className="flex-1" method="GET" action="/shop">
                {category && <input type="hidden" name="category" value={category} />}
                <div className="relative">
                  <input
                    type="text"
                    name="search"
                    defaultValue={search}
                    placeholder="Search products..."
                    className="w-full border border-gray-300 rounded-md pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-gold transition-colors"
                  />
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </form>

              <form method="GET" action="/shop" id="sort-form">
                {category && <input type="hidden" name="category" value={category} />}
                {search && <input type="hidden" name="search" value={search} />}
                <select
                  name="sort"
                  defaultValue={sort || 'featured'}
                  className="border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-gold min-w-[160px] bg-white"
                  form="sort-form"
                >
                  <option value="featured">Featured First</option>
                  <option value="newest">Newest First</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
                <button type="submit" className="btn-primary rounded text-sm py-2 px-3 ml-2">Sort</button>
              </form>
            </div>

            {/* Products */}
            <ProductGrid products={products} />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-10">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
                  const params = new URLSearchParams();
                  if (category) params.set('category', category);
                  if (search) params.set('search', search);
                  if (sort) params.set('sort', sort);
                  if (minPrice) params.set('minPrice', minPrice);
                  if (maxPrice) params.set('maxPrice', maxPrice);
                  params.set('page', p);

                  return (
                    <Link
                      key={p}
                      href={`/shop?${params.toString()}`}
                      className={`w-10 h-10 flex items-center justify-center rounded font-medium text-sm transition-colors ${
                        p === currentPage
                          ? 'bg-gold text-white'
                          : 'bg-white text-brown-primary border border-gold/30 hover:border-gold'
                      }`}
                    >
                      {p}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
