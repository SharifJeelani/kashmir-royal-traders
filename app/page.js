import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import HeroSlider from '@/components/home/HeroSlider';
import CategoryCards from '@/components/home/CategoryCards';
import TrustBar from '@/components/home/TrustBar';
import ValleyBanner from '@/components/home/ValleyBanner';
import GallerySection from '@/components/home/GallerySection';
import Testimonials from '@/components/home/Testimonials';
import ProductCard from '@/components/shop/ProductCard';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let heroSlides = [], featuredProducts = [], galleryImages = [], testimonials = [], settings = [];

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl && supabaseUrl !== 'your_supabase_project_url') {
      const supabase = createServerComponentClient({ cookies });
      const [s, p, g, t, st] = await Promise.all([
        supabase.from('hero_slides').select('*').eq('active', true).order('sort_order'),
        supabase.from('products').select('*').eq('featured', true).eq('active', true).limit(8),
        supabase.from('gallery').select('*').order('sort_order').limit(8),
        supabase.from('testimonials').select('*').eq('active', true).limit(6),
        supabase.from('settings').select('*'),
      ]);
      heroSlides = s.data || [];
      featuredProducts = p.data || [];
      galleryImages = g.data || [];
      testimonials = t.data || [];
      settings = st.data || [];
    }
  } catch {
    // Supabase not configured yet - show default content
  }

  const settingsMap = {};
  if (settings) {
    settings.forEach((s) => {
      settingsMap[s.key] = s.value;
    });
  }

  const defaultSlides = [
    {
      id: '1',
      image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80',
      title: 'Handcrafted Luxury',
      subtitle: 'for Your Home',
      sort_order: 0,
      active: true,
    },
  ];

  return (
    <div className="min-h-screen">
      <HeroSlider slides={heroSlides?.length ? heroSlides : defaultSlides} />
      <CategoryCards />
      <TrustBar />
      <ValleyBanner />

      {/* Featured Products Section */}
      {featuredProducts && featuredProducts.length > 0 && (
        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="ornamental-title mb-3">Featured Collection</h2>
            <div className="gold-divider mb-10"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Link href="/shop" className="btn-primary inline-block rounded">
                View All Products
              </Link>
            </div>
          </div>
        </section>
      )}

      <GallerySection images={galleryImages || []} />
      <Testimonials testimonials={testimonials || []} />
    </div>
  );
}
