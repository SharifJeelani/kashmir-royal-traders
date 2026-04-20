// Kashmir Royal Traders - Seed Script
// Run: node scripts/seed.js
// Make sure .env.local is populated with real Supabase credentials first

require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const products = [
  {
    name: 'Hand-carved Walnut Dining Table',
    category: 'Furniture',
    price: 85000,
    original_price: 110000,
    stock: 5,
    short_description: 'Exquisite dining table crafted from premium Kashmiri walnut with intricate hand-carved floral motifs.',
    full_description: 'This magnificent dining table is a testament to the centuries-old woodcarving tradition of Kashmir. Each piece is hand-crafted by master artisans using premium walnut wood sourced from the walnut orchards of the Kashmir Valley. The intricate floral and paisley motifs are carved entirely by hand, taking over 200 hours of skilled craftsmanship.\n\nDimensions: 72" L × 36" W × 30" H\nSeating capacity: 8-10 persons\nFinish: Natural walnut oil\nCare: Wipe with dry cloth, avoid direct sunlight',
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80'],
    tags: ['walnut', 'dining', 'handcarved', 'luxury'],
    featured: true,
    active: true,
  },
  {
    name: 'Persian-Style Hand-knotted Silk Carpet',
    category: 'Carpets',
    price: 145000,
    original_price: 180000,
    stock: 3,
    short_description: 'Museum-quality hand-knotted silk carpet with over 500 knots per square inch, Persian medallion design.',
    full_description: 'This extraordinary carpet represents the pinnacle of Kashmiri weaving artistry. Woven entirely from natural silk thread with over 500 knots per square inch, this masterpiece takes a team of weavers over 18 months to complete.\n\nSize: 6×9 feet\nMaterial: 100% pure silk\nKnot density: 500+ KPSI\nDesign: Persian medallion with floral border\nCare: Professional cleaning recommended',
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'],
    tags: ['silk', 'carpet', 'persian', 'handknotted'],
    featured: true,
    active: true,
  },
  {
    name: 'Paper Mache Decorative Vase',
    category: 'Paper Mache',
    price: 4500,
    original_price: 6000,
    stock: 25,
    short_description: 'Hand-painted paper mache vase with traditional Kashmiri floral motifs in vibrant natural colors.',
    full_description: 'Crafted using the ancient Kashmiri paper mache technique, this beautiful vase takes weeks to create. The paper pulp is shaped by hand, dried, and then painted by skilled artisans using traditional motifs passed down through generations.\n\nHeight: 12 inches\nMaterial: Paper mache with natural pigments\nFinish: Lacquer coated for durability\nDesign: Traditional floral motifs',
    images: ['https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80'],
    tags: ['papermache', 'vase', 'handpainted', 'traditional'],
    featured: true,
    active: true,
  },
  {
    name: 'Pashmina Embroidered Cushion Set',
    category: 'Decor',
    price: 8500,
    original_price: 12000,
    stock: 15,
    short_description: 'Set of 2 pure pashmina cushion covers with Sozni embroidery, adding luxury to any living space.',
    full_description: 'These exquisite cushion covers are made from the finest Grade A pashmina wool, hand-embroidered using the delicate Sozni needlework technique. Each cushion takes a skilled embroiderer over 3 weeks to complete.\n\nSet of 2 cushion covers\nSize: 18×18 inches\nMaterial: 100% pure pashmina\nEmbroidery: Sozni needlework\nCare: Dry clean only',
    images: ['https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=80'],
    tags: ['pashmina', 'cushion', 'sozni', 'embroidery'],
    featured: true,
    active: true,
  },
  {
    name: 'Kashmiri Walnut Wood Jewellery Box',
    category: 'Furniture',
    price: 12000,
    original_price: 15000,
    stock: 10,
    short_description: 'Intricately carved walnut jewellery box with velvet interior lining and multiple compartments.',
    full_description: 'A perfect blend of utility and artistry, this jewellery box is carved from a single block of Kashmiri walnut. The exterior features traditional vine and flower patterns while the interior is lined with soft velvet.\n\nDimensions: 12" × 8" × 6"\nMaterial: Pure walnut wood\nInterior: Velvet lined\nCompartments: 12 sections',
    images: ['https://images.unsplash.com/photo-1544376664-80b17f09d399?w=800&q=80'],
    tags: ['walnut', 'jewellery', 'box', 'carved'],
    featured: false,
    active: true,
  },
  {
    name: 'Hand-knotted Woollen Namdah Rug',
    category: 'Carpets',
    price: 18000,
    original_price: 24000,
    stock: 8,
    short_description: 'Traditional Kashmiri Namdah rug with hand-appliqued floral patterns on natural wool.',
    full_description: 'The Namdah rug is a unique art form from Kashmir where patterns are appliqued onto a felt base using colored wool. This stunning piece features traditional botanical patterns.\n\nSize: 4×6 feet\nMaterial: Natural wool\nTechnique: Hand applique\nDesign: Botanical garden motif',
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80'],
    tags: ['namdah', 'woollen', 'rug', 'traditional'],
    featured: false,
    active: true,
  },
  {
    name: 'Large Paper Mache Wall Panel',
    category: 'Paper Mache',
    price: 25000,
    original_price: 32000,
    stock: 4,
    short_description: 'Statement wall art piece in paper mache featuring Dal Lake and shikaras, a slice of Kashmir.',
    full_description: 'This large-format wall panel depicts the iconic Dal Lake with shikaras and houseboats, painted in exquisite detail. A masterpiece of Kashmiri paper mache art.\n\nDimensions: 36" × 24"\nMaterial: Paper mache on wooden frame\nFinish: High-gloss lacquer\nScene: Dal Lake, Srinagar',
    images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80'],
    tags: ['papermache', 'wall', 'panel', 'dallake'],
    featured: false,
    active: true,
  },
  {
    name: 'Copper Samovar Tea Set',
    category: 'Decor',
    price: 15000,
    original_price: 20000,
    stock: 6,
    short_description: 'Traditional Kashmiri copper samovar with 6 cups, hand-engraved with intricate floral patterns.',
    full_description: 'The Kashmiri samovar is an integral part of the culture and hospitality of Kashmir. This handcrafted copper samovar with 6 matching cups is engraved with traditional floral motifs by master craftsmen.\n\nCapacity: 2 liters\nMaterial: Pure copper\nIncludes: Samovar + 6 cups + tray\nFinish: Lacquer coated',
    images: ['https://images.unsplash.com/photo-1571945228-9e7b5e96ac1c?w=800&q=80'],
    tags: ['copper', 'samovar', 'tea', 'traditional'],
    featured: false,
    active: true,
  },
  {
    name: 'Crewel Embroidered Curtain Pair',
    category: 'Decor',
    price: 22000,
    original_price: 28000,
    stock: 12,
    short_description: 'Pair of crewel embroidered curtains on cotton base with vibrant woolen thread floral design.',
    full_description: 'Crewel embroidery is one of Kashmir\'s most celebrated art forms. These stunning curtains feature dense woolen thread embroidery on a natural cotton base, depicting the lush flora of the Kashmir Valley.\n\nSize: 54" × 108" (per panel), set of 2\nMaterial: Cotton base with woolen thread\nStyle: Crewel floral\nCare: Dry clean recommended',
    images: ['https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80'],
    tags: ['crewel', 'curtain', 'embroidered', 'wool'],
    featured: true,
    active: true,
  },
  {
    name: 'Kashmiri Walnut Console Table',
    category: 'Furniture',
    price: 45000,
    original_price: 58000,
    stock: 3,
    short_description: 'Slender console table in carved walnut with serpentine legs and hand-crafted detailing.',
    full_description: 'An elegant statement piece for any entryway or living room. This console table features traditional Kashmiri carved panels on the front apron and shapely carved legs.\n\nDimensions: 48" × 14" × 32"\nMaterial: Solid walnut\nCarving: Traditional vine and leaf\nFinish: Natural oil wax',
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80'],
    tags: ['walnut', 'console', 'carved', 'furniture'],
    featured: false,
    active: true,
  },
  {
    name: 'Hand-knotted Gabba Carpet',
    category: 'Carpets',
    price: 28000,
    original_price: 36000,
    stock: 7,
    short_description: 'Colorful patchwork Gabba carpet with geometric designs, made from recycled wool.',
    full_description: 'Gabba carpets are a sustainable and colorful tradition from Kashmir, made by recycling old woolen shawls into vibrant floor coverings. Each carpet is unique.\n\nSize: 5×7 feet\nMaterial: Recycled wool\nStyle: Patchwork geometric\nCare: Spot clean or professional wash',
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80'],
    tags: ['gabba', 'carpet', 'woollen', 'geometric'],
    featured: false,
    active: true,
  },
  {
    name: 'Paper Mache Trinket Box Set',
    category: 'Paper Mache',
    price: 2800,
    original_price: 4000,
    stock: 30,
    short_description: 'Set of 3 hand-painted paper mache trinket boxes in graduating sizes, perfect as gifts.',
    full_description: 'This delightful set of three nesting boxes makes the perfect gift. Each box is hand-painted with different traditional Kashmiri motifs including paisley, chinar leaf, and floral patterns.\n\nSizes: Small (3"), Medium (4.5"), Large (6")\nMaterial: Paper mache\nDesign: Paisley, chinar, floral\nFinish: Lacquer sealed',
    images: ['https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80'],
    tags: ['papermache', 'box', 'gift', 'set'],
    featured: false,
    active: true,
  },
];

const heroSlides = [
  {
    image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80',
    title: 'Handcrafted Luxury',
    subtitle: 'for Your Home',
    sort_order: 0,
    active: true,
  },
  {
    image_url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1920&q=80',
    title: 'Exquisite Furniture',
    subtitle: 'Carved by Master Artisans',
    sort_order: 1,
    active: true,
  },
  {
    image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80',
    title: 'From the Valley',
    subtitle: 'Authentic Since Generations',
    sort_order: 2,
    active: true,
  },
];

const galleryImages = [
  { image_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80', sort_order: 0 },
  { image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', sort_order: 1 },
  { image_url: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600&q=80', sort_order: 2 },
  { image_url: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=600&q=80', sort_order: 3 },
  { image_url: 'https://images.unsplash.com/photo-1544376664-80b17f09d399?w=600&q=80', sort_order: 4 },
  { image_url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80', sort_order: 5 },
  { image_url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80', sort_order: 6 },
  { image_url: 'https://images.unsplash.com/photo-1571945228-9e7b5e96ac1c?w=600&q=80', sort_order: 7 },
];

const testimonials = [
  {
    customer_name: 'Anjali S.',
    review: 'Absolutely in love with the carpet I purchased. Exceptional quality! The craftsmanship is unlike anything I have seen before. It has become the centerpiece of my living room.',
    rating: 5,
    active: true,
  },
  {
    customer_name: 'Rahul M.',
    review: 'Beautiful craftsmanship, the furniture is stunning. Highly recommend! Every guest who visits asks about my dining table. Worth every rupee.',
    rating: 5,
    active: true,
  },
];

async function seed() {
  console.log('🌱 Starting seed...\n');

  // Seed products
  console.log('📦 Inserting products...');
  const { data: insertedProducts, error: prodError } = await supabase
    .from('products')
    .insert(products)
    .select();

  if (prodError) {
    console.error('Error inserting products:', prodError.message);
  } else {
    console.log(`✅ Inserted ${insertedProducts.length} products\n`);
  }

  // Seed hero slides
  console.log('🖼️ Inserting hero slides...');
  const { data: insertedSlides, error: slidesError } = await supabase
    .from('hero_slides')
    .insert(heroSlides)
    .select();

  if (slidesError) {
    console.error('Error inserting slides:', slidesError.message);
  } else {
    console.log(`✅ Inserted ${insertedSlides.length} hero slides\n`);
  }

  // Seed gallery
  console.log('🎨 Inserting gallery images...');
  const { data: insertedGallery, error: galleryError } = await supabase
    .from('gallery')
    .insert(galleryImages)
    .select();

  if (galleryError) {
    console.error('Error inserting gallery:', galleryError.message);
  } else {
    console.log(`✅ Inserted ${insertedGallery.length} gallery images\n`);
  }

  // Seed testimonials
  console.log('💬 Inserting testimonials...');
  const { data: insertedTestimonials, error: testimonialError } = await supabase
    .from('testimonials')
    .insert(testimonials)
    .select();

  if (testimonialError) {
    console.error('Error inserting testimonials:', testimonialError.message);
  } else {
    console.log(`✅ Inserted ${insertedTestimonials.length} testimonials\n`);
  }

  // ============================================================
  // SET ADMIN USER
  // After running this seed, update the email below to YOUR email
  // to give your account admin access
  // ============================================================

  const ADMIN_EMAIL = 'your-email@example.com'; // <-- CHANGE THIS

  console.log('👑 Setting admin user...');
  const { data: adminUser } = await supabase
    .from('profiles')
    .select('id')
    .eq('email', ADMIN_EMAIL)
    .single();

  if (adminUser) {
    const { error: adminError } = await supabase
      .from('profiles')
      .update({ role: 'admin' })
      .eq('email', ADMIN_EMAIL);

    if (adminError) {
      console.error('Error setting admin:', adminError.message);
    } else {
      console.log(`✅ Set ${ADMIN_EMAIL} as admin\n`);
    }
  } else {
    console.log(`⚠️  User with email ${ADMIN_EMAIL} not found.`);
    console.log('   Please register first at /register, then run: node scripts/seed.js\n');
  }

  console.log('🎉 Seed complete! Visit http://localhost:3000 to see your store.');
  console.log('📊 Admin panel: http://localhost:3000/admin');
}

seed().catch(console.error);
