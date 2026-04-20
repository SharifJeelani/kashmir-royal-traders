'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/Toast';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const { showToast } = useToast();

  const [form, setForm] = useState({ customer_name: '', review: '', rating: 5 });
  const [editForm, setEditForm] = useState({});

  const fetchTestimonials = async () => {
    try {
      const res = await fetch('/api/testimonials?all=true');
      const data = await res.json();
      setTestimonials(data || []);
    } catch {
      showToast('Failed to load testimonials', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTestimonials(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.customer_name.trim() || !form.review.trim()) {
      showToast('Name and review are required', 'error');
      return;
    }
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, active: true }),
      });
      if (!res.ok) throw new Error('Failed to add');
      showToast('Testimonial added!', 'success');
      setForm({ customer_name: '', review: '', rating: 5 });
      fetchTestimonials();
    } catch {
      showToast('Failed to add testimonial', 'error');
    }
  };

  const handleSaveEdit = async (id) => {
    try {
      const res = await fetch(`/api/testimonials/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });
      if (!res.ok) throw new Error('Failed to update');
      showToast('Testimonial updated!', 'success');
      setEditingId(null);
      fetchTestimonials();
    } catch {
      showToast('Failed to update', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this testimonial?')) return;
    try {
      const res = await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      showToast('Testimonial deleted', 'success');
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
    } catch {
      showToast('Failed to delete', 'error');
    }
  };

  const toggleActive = async (t) => {
    try {
      const res = await fetch(`/api/testimonials/${t.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active: !t.active }),
      });
      if (!res.ok) throw new Error();
      setTestimonials((prev) => prev.map((item) => item.id === t.id ? { ...item, active: !item.active } : item));
    } catch {
      showToast('Failed to toggle status', 'error');
    }
  };

  if (loading) return <div className="p-6 flex items-center justify-center h-96"><LoadingSpinner size="large" /></div>;

  return (
    <div className="p-6">
      <h1 className="font-playfair text-2xl text-brown-primary font-bold mb-6">Testimonials</h1>

      {/* Add Form */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20 mb-8">
        <h2 className="font-playfair text-lg text-brown-primary font-bold mb-4">Add New Testimonial</h2>
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Customer Name</label>
              <input type="text" value={form.customer_name} onChange={(e) => setForm((p) => ({ ...p, customer_name: e.target.value }))} placeholder="e.g. Anjali S." className="input-field" />
            </div>
            <div>
              <label className="label">Rating</label>
              <select value={form.rating} onChange={(e) => setForm((p) => ({ ...p, rating: parseInt(e.target.value) }))} className="input-field">
                {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} ★</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Review</label>
            <textarea value={form.review} onChange={(e) => setForm((p) => ({ ...p, review: e.target.value }))} rows={3} placeholder="Customer review..." className="input-field resize-none" />
          </div>
          <button type="submit" className="btn-primary rounded py-2.5 px-6">Add Testimonial</button>
        </form>
      </div>

      {/* List */}
      <div className="bg-white rounded-xl shadow-sm border border-gold/20 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-playfair text-lg text-brown-primary font-bold">All Testimonials ({testimonials.length})</h2>
        </div>
        {testimonials.length === 0 ? (
          <div className="p-8 text-center text-gray-400">No testimonials yet</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {testimonials.map((t) => (
              <div key={t.id} className="p-4">
                {editingId === t.id ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input type="text" value={editForm.customer_name || ''} onChange={(e) => setEditForm((p) => ({ ...p, customer_name: e.target.value }))} className="input-field text-sm" placeholder="Customer name" />
                      <select value={editForm.rating || 5} onChange={(e) => setEditForm((p) => ({ ...p, rating: parseInt(e.target.value) }))} className="input-field text-sm">
                        {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} ★</option>)}
                      </select>
                    </div>
                    <textarea value={editForm.review || ''} onChange={(e) => setEditForm((p) => ({ ...p, review: e.target.value }))} rows={3} className="input-field text-sm resize-none" />
                    <div className="flex gap-2">
                      <button onClick={() => handleSaveEdit(t.id)} className="btn-primary rounded py-2 px-4 text-sm">Save</button>
                      <button onClick={() => setEditingId(null)} className="border border-gray-300 rounded py-2 px-4 text-sm text-gray-600">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="font-semibold text-brown-primary">{t.customer_name}</p>
                        <span className="text-gold text-sm">{'★'.repeat(t.rating || 5)}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${t.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                          {t.active ? 'Active' : 'Hidden'}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-2">{t.review}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button onClick={() => toggleActive(t)} className="text-xs text-gray-500 hover:text-gray-700 border border-gray-200 rounded px-2 py-1">
                        {t.active ? 'Hide' : 'Show'}
                      </button>
                      <button onClick={() => { setEditingId(t.id); setEditForm({ customer_name: t.customer_name, review: t.review, rating: t.rating }); }} className="text-blue-500 hover:text-blue-700 text-sm font-medium">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(t.id)} className="text-red-400 hover:text-red-600 text-sm font-medium">
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
