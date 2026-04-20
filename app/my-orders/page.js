import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { formatPrice } from '@/lib/helpers';
import { redirect } from 'next/navigation';

function StatusBadge({ status }) {
  const classes = {
    Pending: 'badge-pending',
    Processing: 'badge-processing',
    Shipped: 'badge-shipped',
    Delivered: 'badge-delivered',
    Cancelled: 'badge-cancelled',
  };
  return <span className={classes[status] || 'badge-pending'}>{status}</span>;
}

export const dynamic = 'force-dynamic';

export default async function MyOrdersPage() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabaseUrl || supabaseUrl === 'your_supabase_project_url' || !supabaseUrl.startsWith('http')) {
    redirect('/login?redirect=/my-orders');
  }

  const supabase = createServerComponentClient({ cookies });

  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect('/login?redirect=/my-orders');

  const { data: orders } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', session.user.id)
    .order('created_at', { ascending: false });

  return (
    <div className="min-h-screen bg-cream py-10">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="font-playfair text-3xl text-brown-primary font-bold mb-8">My Orders</h1>

        {!orders || orders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gold/20 p-16 text-center">
            <span className="text-7xl block mb-6">📦</span>
            <h2 className="font-playfair text-2xl text-brown-primary font-bold mb-3">No Orders Yet</h2>
            <p className="text-gray-500 mb-8">Start exploring our beautiful collection</p>
            <Link href="/shop" className="btn-primary rounded inline-block">
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gold/20 overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-6 py-5 border-b border-gray-100">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Order ID</p>
                    <p className="font-mono text-xs text-brown-primary font-medium">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Date</p>
                    <p className="text-sm font-medium text-brown-primary">
                      {new Date(order.created_at).toLocaleDateString('en-IN', {
                        day: '2-digit', month: 'short', year: 'numeric'
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Items</p>
                    <p className="text-sm font-medium text-brown-primary">{order.items?.length || 0} item(s)</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Total</p>
                    <p className="text-sm font-bold text-gold">{formatPrice(order.total_amount)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Status</p>
                    <StatusBadge status={order.order_status} />
                  </div>
                  <Link
                    href={`/order-confirm/${order.id}`}
                    className="bg-gold/10 text-gold hover:bg-gold hover:text-white border border-gold/30 rounded px-4 py-2 text-sm font-medium transition-all"
                  >
                    View Details
                  </Link>
                </div>

                {/* Items preview */}
                <div className="px-6 py-3">
                  <p className="text-xs text-gray-400 mb-2">
                    {(order.items || []).map((item) => item.name).join(', ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
