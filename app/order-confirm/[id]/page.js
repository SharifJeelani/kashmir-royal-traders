import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { formatPrice } from '@/lib/helpers';
import Image from 'next/image';

export const dynamic = 'force-dynamic';

export default async function OrderConfirmPage({ params }) {
  let order = null;
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl && supabaseUrl !== 'your_supabase_project_url' && supabaseUrl.startsWith('http')) {
      const supabase = createServerComponentClient({ cookies });
      const { data } = await supabase.from('orders').select('*').eq('id', params.id).single();
      order = data;
    }
  } catch { order = null; }

  if (!order) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center">
        <h2 className="font-playfair text-2xl text-brown-primary font-bold mb-4">Order Not Found</h2>
        <Link href="/shop" className="btn-primary rounded">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream py-16">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl border border-gold/20 overflow-hidden">
          {/* Header */}
          <div className="bg-brown-primary px-8 py-10 text-center">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="font-playfair text-3xl text-white font-bold mb-2">Thank You!</h1>
            <p className="text-gold-light">Your order has been placed successfully</p>
          </div>

          <div className="px-8 py-6">
            {/* Order ID */}
            <div className="bg-gold/10 border border-gold/30 rounded-lg p-4 mb-6 text-center">
              <p className="text-sm text-gray-500 mb-1">Order ID</p>
              <p className="font-mono text-gold font-bold text-sm">{order.id}</p>
            </div>

            {/* Order Items */}
            <h2 className="font-playfair text-lg text-brown-primary font-bold mb-4">Order Items</h2>
            <div className="space-y-3 mb-6 border border-gray-100 rounded-lg overflow-hidden">
              {(order.items || []).map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 px-4 py-3 border-b border-gray-100 last:border-0">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-gold/20">
                    {item.image ? (
                      <Image src={item.image} alt={item.name} fill className="object-cover" sizes="48px" />
                    ) : (
                      <div className="w-full h-full bg-cream flex items-center justify-center text-xl">🏺</div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-brown-primary text-sm">{item.name}</p>
                    <p className="text-xs text-gray-400">Qty: {item.quantity || 1}</p>
                  </div>
                  <p className="font-bold text-gold text-sm">{formatPrice(item.price * (item.quantity || 1))}</p>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="flex justify-between items-center border-t-2 border-gold/30 pt-4 mb-6">
              <span className="font-bold text-brown-primary">Total Amount</span>
              <span className="font-bold text-gold text-xl">{formatPrice(order.total_amount)}</span>
            </div>

            {/* Shipping Address */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-brown-primary mb-2 text-sm">Shipping Address</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {order.customer_name}<br />
                {order.address_line1}
                {order.address_line2 && <>, {order.address_line2}</>}<br />
                {order.city}, {order.state} - {order.pincode}<br />
                {order.country}<br />
                <span className="text-gray-400">{order.customer_phone} | {order.customer_email}</span>
              </p>
            </div>

            {/* Payment & Delivery */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-1">Payment Method</p>
                <p className="font-semibold text-brown-primary text-sm">{order.payment_method}</p>
                <p className="text-xs text-amber-600 mt-1">Status: {order.payment_status}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-1">Est. Delivery</p>
                <p className="font-semibold text-brown-primary text-sm">7-14 Business Days</p>
                <p className="text-xs text-gray-400 mt-1">Tracking will be updated</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/my-orders" className="btn-primary flex-1 text-center rounded py-3">
                Track Orders
              </Link>
              <Link href="/shop" className="flex-1 text-center border-2 border-brown-primary text-brown-primary hover:bg-brown-primary hover:text-white transition-all rounded py-3 font-semibold">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
