const defaultTestimonials = [
  {
    id: '1',
    customer_name: 'Anjali S.',
    review: 'Absolutely in love with the carpet I purchased. Exceptional quality! The craftsmanship is unlike anything I have seen before.',
    rating: 5,
  },
  {
    id: '2',
    customer_name: 'Rahul M.',
    review: 'Beautiful craftsmanship, the furniture is stunning. Highly recommend! Every guest who visits asks about it.',
    rating: 5,
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-1 mt-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= rating ? 'text-gold' : 'text-gray-300'}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function Testimonials({ testimonials = [] }) {
  const displayTestimonials = testimonials.length > 0 ? testimonials : defaultTestimonials;

  return (
    <section className="bg-white section-padding">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="ornamental-title mb-3">Customer Testimonials</h2>
        <div className="gold-divider mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {displayTestimonials.slice(0, 4).map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-cream rounded-lg shadow-md p-8 relative border border-gold/20"
            >
              {/* Opening Quote */}
              <span className="absolute top-4 left-6 text-6xl text-gold font-playfair leading-none opacity-50 select-none">
                "
              </span>

              <StarRating rating={testimonial.rating || 5} />

              <p className="font-playfair italic text-gray-700 text-lg mt-4 leading-relaxed pl-2">
                {testimonial.review}
              </p>

              <p className="font-bold text-brown-primary mt-6">
                — {testimonial.customer_name}
              </p>

              {/* Closing Quote */}
              <div className="text-right">
                <span className="text-6xl text-gold font-playfair leading-none opacity-50 select-none">
                  "
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
