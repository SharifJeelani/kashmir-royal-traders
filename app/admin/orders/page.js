import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { formatPrice } from '@/lib/helpers';

const STATUS_OPTIONS = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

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

export default async function AdminOrdersPage({ searchParams }) {
  const { status } = searchParams;
  let orders = [];

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl && supabaseUrl !== 'your_supabase_project_url' && supabaseUrl.startsWith('http')) {
      const supabase = createServerComponentClient({ cookies });
      let query = supabase.from('orders').select('*').order('created_at', { ascending: false });
      if (status && status !== 'All') query = query.eq('order_status', status);
      const { data } = await query;
      orders = data || [];
    }
  } catch { /* Supabase not configured */ }

  return (
    <div className="p-6">
      <h1 className="font-playfair text-2xl text-brown-primary font-bold mb-6">Orders</h1>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {STATUS_OPTIONS.map((s) => (
          <Link
            key={s}
            href={s === 'All' ? '/admin/orders' : `/admin/orders?status=${s}`}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              (s === 'All' && !status) || status === s
                ? 'bg-gold text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-gold hover:text-gold'
            }`}
          >
            {s}
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gold/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Order ID</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Customer</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Items</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Total</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {!orders || orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-gray-400">No orders found</td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-gray-600 cursor-help" title={order.id}>
                        {order.id.slice(0, 8)}...
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium text-brown-primary">{order.customer_name}</p>
                      <p className="text-xs text-gray-400">{order.customer_email}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {new Date(order.created_at).toLocaleDateString('en-IN', {
                        day: '2-digit', month: 'short', year: 'numeric'
                      })}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {order.items?.length || 0}
                    </td>
                    <td className="px-4 py-3 text-sm font-bold text-gold">
                      {formatPrice(order.total_amount)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={order.order_status} />
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="text-gold hover:text-gold-dark text-sm font-medium"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
