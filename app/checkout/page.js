'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { formatPrice } from '@/lib/helpers';
import { useToast } from '@/components/ui/Toast';
import { createSafeClient } from '@/lib/supabase';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Jammu and Kashmir', 'Ladakh', 'Delhi', 'Puducherry', 'Chandigarh',
];

export default function CheckoutPage() {
  const router = useRouter();
  const supabase = createSafeClient();
  const { showToast } = useToast();

  const [cart, setCart] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [user, setUser] = useState(null);

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
    payment_method: 'COD',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('cartItems') || '[]');
      setCart(stored);
    } catch {
      setCart([]);
    }

    const getUser = async () => {
      if (!supabase) return;
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUser(session.user);
        setForm((prev) => ({
          ...prev,
          email: session.user.email || '',
        }));

        const { data: profile } = await supabase
          .from('profiles')
          .select('name')
          .eq('id', session.user.id)
          .single();

        if (profile?.name) {
          setForm((prev) => ({ ...prev, full_name: profile.name }));
        }
      }
    };
    getUser();
  }, [supabase]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  const shipping = subtotal > 1000 ? 0 : 150;
  const total = subtotal + shipping;

  const validate = () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = 'Full name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Valid 10-digit phone number required';
    if (!form.address_line1.trim()) e.address_line1 = 'Address is required';
    if (!form.city.trim()) e.city = 'City is required';
    if (!form.state) e.state = 'State is required';
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode)) e.pincode = 'Valid 6-digit pincode required';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      showToast('Your cart is empty', 'error');
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('Please fix the errors below', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const orderData = {
        customer_name: form.full_name,
        customer_email: form.email,
        customer_phone: form.phone,
        address_line1: form.address_line1,
        address_line2: form.address_line2,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
        country: form.country,
        items: cart,
        total_amount: total,
        payment_method: form.payment_method,
        user_id: user?.id || null,
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to place order');
      }

      const { order } = await res.json();

      localStorage.setItem('cartItems', '[]');
      window.dispatchEvent(new Event('cartUpdated'));

      router.push(`/order-confirm/${order.id}`);
    } catch (err) {
      showToast(err.message || 'Failed to place order', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const updateForm = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => { const e = {...prev}; delete e[field]; return e; });
  };

  const InputField = ({ name, label, required, type = 'text', placeholder }) => (
    <div>
      <label className="label">{label}{required && <span className="text-red-500 ml-1">*</span>}</label>
      <input
        type={type}
        value={form[name]}
        onChange={(e) => updateForm(name, e.target.value)}
        placeholder={placeholder}
        className={`input-field ${errors[name] ? 'border-red-400 bg-red-50' : ''}`}
      />
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-cream py-10">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="font-playfair text-3xl text-brown-primary font-bold mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Form */}
            <div className="md:col-span-2 space-y-6">
              {/* Shipping Info */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20">
                <h2 className="font-playfair text-xl text-brown-primary font-bold mb-5">
                  Shipping Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <InputField name="full_name" label="Full Name" required placeholder="Enter your full name" />
                  </div>
                  <InputField name="email" label="Email Address" required type="email" placeholder="email@example.com" />
                  <InputField name="phone" label="Phone Number" required type="tel" placeholder="10-digit mobile number" />
                  <div className="sm:col-span-2">
                    <InputField name="address_line1" label="Address Line 1" required placeholder="House/Flat No., Street, Area" />
                  </div>
                  <div className="sm:col-span-2">
                    <InputField name="address_line2" label="Address Line 2" placeholder="Landmark, Colony (optional)" />
                  </div>
                  <InputField name="city" label="City" required placeholder="Your city" />
                  <div>
                    <label className="label">State <span className="text-red-500">*</span></label>
                    <select
                      value={form.state}
                      onChange={(e) => updateForm('state', e.target.value)}
                      className={`input-field ${errors.state ? 'border-red-400 bg-red-50' : ''}`}
                    >
                      <option value="">Select State</option>
                      {indianStates.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                  </div>
                  <InputField name="pincode" label="Pincode" required placeholder="6-digit pincode" />
                  <div>
                    <label className="label">Country</label>
                    <input type="text" value="India" disabled className="input-field bg-gray-50 cursor-not-allowed" />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20">
                <h2 className="font-playfair text-xl text-brown-primary font-bold mb-5">
                  Payment Method
                </h2>
                <div className="space-y-3">
                  <label className="flex items-center gap-4 p-4 border-2 border-gold rounded-lg cursor-pointer bg-gold/5">
                    <input
                      type="radio"
                      name="payment_method"
                      value="COD"
                      checked={form.payment_method === 'COD'}
                      onChange={() => updateForm('payment_method', 'COD')}
                      className="w-4 h-4 accent-gold"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-brown-primary">Cash on Delivery</p>
                      <p className="text-gray-500 text-sm">Pay when your order arrives</p>
                    </div>
                    <span className="text-2xl">💵</span>
                  </label>

                  <div className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg opacity-50 cursor-not-allowed">
                    <input type="radio" disabled className="w-4 h-4" />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-500">Razorpay - UPI / Card / Net Banking</p>
                      <p className="text-gray-400 text-sm">Secure online payment</p>
                    </div>
                    <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full font-semibold">
                      Coming Soon
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20 sticky top-24">
                <h2 className="font-playfair text-xl text-brown-primary font-bold mb-5 pb-3 border-b border-gold/20">
                  Order Summary
                </h2>

                <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3 items-center">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-gold/20">
                        {item.image ? (
                          <Image src={item.image} alt={item.name} fill className="object-cover" sizes="48px" />
                        ) : (
                          <div className="w-full h-full bg-cream flex items-center justify-center text-lg">🏺</div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-brown-primary truncate">{item.name}</p>
                        <p className="text-xs text-gray-400">Qty: {item.quantity || 1}</p>
                      </div>
                      <p className="text-sm font-bold text-gold flex-shrink-0">
                        {formatPrice(item.price * (item.quantity || 1))}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-2">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                      {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                    </span>
                  </div>
                </div>

                <div className="border-t-2 border-gold/30 mt-4 pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-brown-primary">Total</span>
                    <span className="font-bold text-gold text-xl">{formatPrice(total)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting || cart.length === 0}
                  className={`btn-primary w-full rounded text-base py-4 ${submitting || cart.length === 0 ? 'opacity-60 cursor-not-allowed' : ''}`}
                >
                  {submitting ? 'Placing Order...' : 'Place Order'}
                </button>

                <p className="text-center text-xs text-gray-400 mt-3">
                  🔒 Your information is secure and encrypted
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
