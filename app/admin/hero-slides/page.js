'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import ImageUpload from '@/components/admin/ImageUpload';
import { useToast } from '@/components/ui/Toast';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function AdminHeroSlidesPage() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const [newSlide, setNewSlide] = useState({ image_url: '', title: '', subtitle: '', sort_order: 0 });

  const fetchSlides = async () => {
    try {
      const res = await fetch('/api/hero-slides?all=true');
      const data = await res.json();
      setSlides(data || []);
    } catch {
      showToast('Failed to load slides', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSlides(); }, []);

  const handleImageUploaded = (urls) => {
    if (urls[0]) setNewSlide((prev) => ({ ...prev, image_url: urls[0] }));
  };

  const handleAddSlide = async (e) => {
    e.preventDefault();
    if (!newSlide.image_url) {
      showToast('Please upload an image first', 'error');
      return;
    }
    try {
      const res = await fetch('/api/hero-slides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSlide),
      });
      if (!res.ok) throw new Error('Failed to add slide');
      showToast('Slide added!', 'success');
      setNewSlide({ image_url: '', title: '', subtitle: '', sort_order: 0 });
      fetchSlides();
    } catch {
      showToast('Failed to add slide', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this slide?')) return;
    try {
      const res = await fetch(`/api/hero-slides/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      showToast('Slide deleted', 'success');
      setSlides((prev) => prev.filter((s) => s.id !== id));
    } catch {
      showToast('Failed to delete slide', 'error');
    }
  };

  if (loading) return <div className="p-6 flex items-center justify-center h-96"><LoadingSpinner size="large" /></div>;

  return (
    <div className="p-6">
      <h1 className="font-playfair text-2xl text-brown-primary font-bold mb-6">Hero Slides</h1>

      {/* Add New Slide */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20 mb-8">
        <h2 className="font-playfair text-lg text-brown-primary font-bold mb-4">Add New Slide</h2>
        <form onSubmit={handleAddSlide} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Title</label>
              <input type="text" value={newSlide.title} onChange={(e) => setNewSlide((p) => ({ ...p, title: e.target.value }))} placeholder="e.g. Handcrafted Luxury" className="input-field" />
            </div>
            <div>
              <label className="label">Subtitle</label>
              <input type="text" value={newSlide.subtitle} onChange={(e) => setNewSlide((p) => ({ ...p, subtitle: e.target.value }))} placeholder="e.g. for Your Home" className="input-field" />
            </div>
            <div>
              <label className="label">Sort Order</label>
              <input type="number" value={newSlide.sort_order} onChange={(e) => setNewSlide((p) => ({ ...p, sort_order: parseInt(e.target.value) }))} min="0" className="input-field" />
            </div>
          </div>

          {newSlide.image_url && (
            <div className="relative w-full h-48 rounded-lg overflow-hidden border border-gold/30">
              <Image src={newSlide.image_url} alt="Preview" fill className="object-cover" sizes="400px" />
              <button type="button" onClick={() => setNewSlide((p) => ({ ...p, image_url: '' }))} className="absolute top-2 right-2 bg-red-500 text-white w-6 h-6 rounded-full text-sm flex items-center justify-center">×</button>
            </div>
          )}

          {!newSlide.image_url && (
            <ImageUpload bucket="hero-slides" onUpload={handleImageUploaded} multiple={false} />
          )}

          <button type="submit" className="btn-primary rounded py-2.5 px-6">
            Add Slide
          </button>
        </form>
      </div>

      {/* Slides List */}
      <div className="bg-white rounded-xl shadow-sm border border-gold/20 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-playfair text-lg text-brown-primary font-bold">Current Slides ({slides.length})</h2>
        </div>
        {slides.length === 0 ? (
          <div className="p-8 text-center text-gray-400">No slides yet. Add your first slide above.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {slides.map((slide) => (
              <div key={slide.id} className="flex items-center gap-4 p-4">
                <div className="relative w-32 h-20 rounded-lg overflow-hidden flex-shrink-0 border border-gold/20">
                  <Image src={slide.image_url} alt={slide.title || 'Slide'} fill className="object-cover" sizes="128px" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-brown-primary">{slide.title || 'No title'}</p>
                  <p className="text-sm text-gray-400">{slide.subtitle || 'No subtitle'}</p>
                  <p className="text-xs text-gray-400 mt-1">Sort order: {slide.sort_order} · {slide.active ? '✅ Active' : '❌ Inactive'}</p>
                </div>
                <button onClick={() => handleDelete(slide.id)} className="text-red-400 hover:text-red-600 transition-colors text-sm font-medium flex-shrink-0">
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
