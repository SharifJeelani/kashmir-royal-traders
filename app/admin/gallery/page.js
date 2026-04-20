'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import ImageUpload from '@/components/admin/ImageUpload';
import { useToast } from '@/components/ui/Toast';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function AdminGalleryPage() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const fetchImages = async () => {
    try {
      const res = await fetch('/api/gallery');
      const data = await res.json();
      setImages(data || []);
    } catch {
      showToast('Failed to load gallery', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchImages(); }, []);

  const handleUpload = async (urls) => {
    try {
      for (const url of urls) {
        const res = await fetch('/api/gallery', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image_url: url, sort_order: images.length }),
        });
        if (!res.ok) throw new Error('Failed to add image');
      }
      showToast(`${urls.length} image(s) added to gallery!`, 'success');
      fetchImages();
    } catch {
      showToast('Failed to add images', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Remove this image from gallery?')) return;
    try {
      const res = await fetch(`/api/gallery/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      showToast('Image removed', 'success');
      setImages((prev) => prev.filter((img) => img.id !== id));
    } catch {
      showToast('Failed to remove image', 'error');
    }
  };

  if (loading) return <div className="p-6 flex items-center justify-center h-96"><LoadingSpinner size="large" /></div>;

  return (
    <div className="p-6">
      <h1 className="font-playfair text-2xl text-brown-primary font-bold mb-6">Gallery</h1>

      {/* Upload */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20 mb-8">
        <h2 className="font-playfair text-lg text-brown-primary font-bold mb-4">Upload Images</h2>
        <ImageUpload bucket="gallery" onUpload={handleUpload} multiple />
      </div>

      {/* Gallery Grid */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-playfair text-lg text-brown-primary font-bold">
            Gallery Images ({images.length})
          </h2>
        </div>

        {images.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <span className="text-5xl block mb-3">🖼️</span>
            <p>No images yet. Upload some above.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {images.map((img) => (
              <div key={img.id} className="relative group">
                <div className="relative h-36 rounded-xl overflow-hidden border-2 border-gray-200 group-hover:border-red-300 transition-colors">
                  <Image
                    src={img.image_url}
                    alt="Gallery"
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <button
                      onClick={() => handleDelete(img.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity bg-red-500 text-white rounded-full w-9 h-9 flex items-center justify-center font-bold text-lg"
                      aria-label="Delete"
                    >
                      ×
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
