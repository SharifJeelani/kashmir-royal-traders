import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import Link from 'next/link';
import StatsCard from '@/components/admin/StatsCard';
import { formatPrice } from '@/lib/helpers';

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

export default async function AdminDashboard() {
  let productCount = 0, orderCount = 0, recentOrders = [], totalRevenue = 0;
  let pendingCount = 0;

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl && supabaseUrl !== 'your_supabase_project_url' && supabaseUrl.startsWith('http')) {
      const supabase = createServerComponentClient({ cookies });

      const [p, o, pending, recent, revenue] = await Promise.all([
        supabase.from('products').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('*', { count: 'exact', head: true }).eq('order_status', 'Pending'),
        supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(5),
        supabase.from('orders').select('total_amount').neq('order_status', 'Cancelled'),
      ]);

      productCount = p.count || 0;
      orderCount = o.count || 0;
      pendingCount = pending.count || 0;
      recentOrders = recent.data || [];
      totalRevenue = (revenue.data || []).reduce((sum, o) => sum + (parseFloat(o.total_amount) || 0), 0);
    }
  } catch { /* Supabase not configured */ }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-playfair text-2xl text-brown-primary font-bold">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Welcome back to Kashmir Royal Traders</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/products/add" className="btn-primary rounded text-sm py-2 px-4">
            + Add Product
          </Link>
          <Link href="/admin/orders" className="bg-white border border-gold/30 text-brown-primary hover:bg-gold/10 rounded text-sm py-2 px-4 transition-colors font-medium">
            View Orders
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Total Products"
          value={productCount || 0}
          icon="🏺"
          color="gold"
          subtitle="Active in shop"
        />
        <StatsCard
          title="Total Orders"
          value={orderCount || 0}
          icon="📦"
          color="blue"
          subtitle="All time orders"
        />
        <StatsCard
          title="Pending Orders"
          value={pendingCount}
          icon="⏳"
          color="amber"
          subtitle="Needs attention"
        />
        <StatsCard
          title="Total Revenue"
          value={formatPrice(totalRevenue)}
          icon="💰"
          color="green"
          subtitle="Excluding cancelled"
        />
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-xl shadow-sm border border-gold/20 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-playfair text-lg text-brown-primary font-bold">Recent Orders</h2>
          <Link href="/admin/orders" className="text-gold text-sm hover:text-gold-dark font-medium transition-colors">
            View All →
          </Link>
        </div>

        {!recentOrders || recentOrders.length === 0 ? (
          <div className="p-8 text-center text-gray-400">No orders yet</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Order ID</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <span className="font-mono text-xs text-gray-600">{order.id.slice(0, 8)}...</span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-brown-primary">{order.customer_name}</p>
                      <p className="text-xs text-gray-400">{order.customer_email}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(order.created_at).toLocaleDateString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-gold">
                      {formatPrice(order.total_amount)}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={order.order_status} />
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="text-gold text-sm hover:text-gold-dark font-medium"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
