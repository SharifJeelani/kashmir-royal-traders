'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '@/lib/helpers';
import { useToast } from '@/components/ui/Toast';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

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

export default function AdminOrderDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { showToast } = useToast();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders/${id}`);
        if (!res.ok) throw new Error('Order not found');
        const data = await res.json();
        setOrder(data);
        setSelectedStatus(data.order_status);
      } catch {
        showToast('Failed to load order', 'error');
        router.push('/admin/orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  const updateStatus = async () => {
    if (selectedStatus === order.order_status) return;
    setUpdating(true);
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_status: selectedStatus }),
      });
      if (!res.ok) throw new Error('Failed to update status');
      setOrder((prev) => ({ ...prev, order_status: selectedStatus }));
      showToast('Order status updated!', 'success');
    } catch {
      showToast('Failed to update status', 'error');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="p-6 flex items-center justify-center h-96"><LoadingSpinner size="large" /></div>;
  if (!order) return null;

  return (
    <div className="p-6">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin/orders" className="text-gray-400 hover:text-gray-600">← Back to Orders</Link>
        <h1 className="font-playfair text-xl text-brown-primary font-bold">Order Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Customer + Items */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Info */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20">
            <h2 className="font-playfair text-lg text-brown-primary font-bold mb-4">Customer Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">Name</p>
                <p className="font-medium text-brown-primary">{order.customer_name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Email</p>
                <p className="font-medium text-brown-primary">{order.customer_email}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Phone</p>
                <p className="font-medium text-brown-primary">{order.customer_phone}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Order Date</p>
                <p className="font-medium text-brown-primary">
                  {new Date(order.created_at).toLocaleDateString('en-IN', {
                    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20">
            <h2 className="font-playfair text-lg text-brown-primary font-bold mb-4">Shipping Address</h2>
            <p className="text-gray-700 leading-relaxed">
              {order.address_line1}<br />
              {order.address_line2 && <>{order.address_line2}<br /></>}
              {order.city}, {order.state} - {order.pincode}<br />
              {order.country}
            </p>
          </div>

          {/* Items */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20">
            <h2 className="font-playfair text-lg text-brown-primary font-bold mb-4">Order Items</h2>
            <div className="space-y-3">
              {(order.items || []).map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 border border-gold/20">
                    {item.image ? (
                      <Image src={item.image} alt={item.name} fill className="object-cover" sizes="56px" />
                    ) : (
                      <div className="w-full h-full bg-cream flex items-center justify-center text-2xl">🏺</div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-brown-primary">{item.name}</p>
                    <p className="text-xs text-gray-400">{item.category} · Qty: {item.quantity || 1}</p>
                  </div>
                  <p className="font-bold text-gold">{formatPrice(item.price * (item.quantity || 1))}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 mt-4 pt-4">
              <div className="flex justify-between text-sm text-gray-500 mb-1">
                <span>Subtotal</span>
                <span>{formatPrice(order.total_amount - (order.total_amount > 1000 ? 0 : 150))}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500 mb-3">
                <span>Shipping</span>
                <span>{order.total_amount > 1000 ? 'FREE' : '₹150'}</span>
              </div>
              <div className="flex justify-between font-bold text-brown-primary">
                <span>Total</span>
                <span className="text-gold text-lg">{formatPrice(order.total_amount)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Status + Payment */}
        <div className="space-y-6">
          {/* Order Status */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20">
            <h2 className="font-playfair text-lg text-brown-primary font-bold mb-4">Order Status</h2>
            <div className="mb-2">
              <p className="text-sm text-gray-500 mb-2">Current Status</p>
              <StatusBadge status={order.order_status} />
            </div>
            <div className="mt-4">
              <label className="label">Update Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="input-field mb-3"
              >
                {ORDER_STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button
                onClick={updateStatus}
                disabled={updating || selectedStatus === order.order_status}
                className={`btn-primary w-full rounded text-sm py-2.5 ${
                  updating || selectedStatus === order.order_status ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {updating ? 'Updating...' : 'Update Status'}
              </button>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20">
            <h2 className="font-playfair text-lg text-brown-primary font-bold mb-4">Payment Info</h2>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-400">Method</p>
                <p className="font-medium text-brown-primary">{order.payment_method}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Status</p>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  order.payment_status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {order.payment_status}
                </span>
              </div>
              <div>
                <p className="text-xs text-gray-400">Order ID</p>
                <p className="font-mono text-xs text-gray-600 break-all">{order.id}</p>
              </div>
            </div>
          </div>

          {/* Order Timeline */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20">
            <h2 className="font-playfair text-lg text-brown-primary font-bold mb-4">Timeline</h2>
            <div className="space-y-3">
              {ORDER_STATUSES.slice(0, ORDER_STATUSES.indexOf(order.order_status) + 1).map((s, idx) => (
                <div key={s} className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
                    s === order.order_status ? 'bg-gold' : 'bg-green-500'
                  }`} />
                  <span className={`text-sm ${s === order.order_status ? 'font-semibold text-brown-primary' : 'text-gray-500'}`}>
                    {s}
                  </span>
                  {s === 'Pending' && (
                    <span className="text-xs text-gray-400 ml-auto">
                      {new Date(order.created_at).toLocaleDateString('en-IN')}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
