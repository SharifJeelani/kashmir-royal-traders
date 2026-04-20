const trustItems = [
  {
    icon: '🏺',
    title: '100% Handmade',
    subtitle: 'Every piece crafted by hand',
  },
  {
    icon: '🎨',
    title: 'Authentic Kashmiri Artisans',
    subtitle: 'Master craftsmen of Kashmir',
  },
  {
    icon: '🏔️',
    title: 'Direct from Kashmir',
    subtitle: 'Sourced straight from the Valley',
  },
  {
    icon: '🌍',
    title: 'Worldwide Shipping',
    subtitle: 'Delivered to your doorstep',
  },
];

export default function TrustBar() {
  return (
    <section className="bg-brown-primary py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="ornamental-title mb-10 text-gold">Featured Collection</h2>
        <div className="flex flex-wrap justify-center">
          {trustItems.map((item, index) => (
            <div key={index} className="flex items-center">
              <div className="flex flex-col items-center text-center px-6 md:px-10 py-4 min-w-[160px]">
                <span className="text-4xl mb-3">{item.icon}</span>
                <p className="text-gold font-bold text-sm uppercase tracking-wider">{item.title}</p>
                <p className="text-gold-light/70 text-xs mt-1">{item.subtitle}</p>
              </div>
              {index < trustItems.length - 1 && (
                <div className="hidden md:block w-px bg-gold opacity-30 self-stretch my-4" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
