'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import ImageUpload from '@/components/admin/ImageUpload';
import { useToast } from '@/components/ui/Toast';

const categories = ['Furniture', 'Carpets', 'Paper Mache', 'Decor'];

export default function AddProductPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: '',
    category: '',
    price: '',
    original_price: '',
    stock: '',
    short_description: '',
    full_description: '',
    tags: '',
    featured: false,
    active: true,
  });

  const [images, setImages] = useState([]);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Product name is required';
    if (!form.category) e.category = 'Category is required';
    if (!form.price || parseFloat(form.price) <= 0) e.price = 'Valid price is required';
    if (!form.stock || parseInt(form.stock) < 0) e.stock = 'Valid stock quantity is required';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('Please fix the errors', 'error');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: form.name.trim(),
        category: form.category,
        price: parseFloat(form.price),
        original_price: form.original_price ? parseFloat(form.original_price) : null,
        stock: parseInt(form.stock),
        short_description: form.short_description.trim() || null,
        full_description: form.full_description.trim() || null,
        tags: form.tags ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
        images,
        featured: form.featured,
        active: form.active,
      };

      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to add product');
      }

      showToast('Product added successfully!', 'success');
      router.push('/admin/products');
    } catch (err) {
      showToast(err.message || 'Failed to add product', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleImagesUploaded = (urls) => {
    setImages((prev) => [...prev, ...urls]);
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => { const e = {...prev}; delete e[field]; return e; });
  };

  return (
    <div className="p-6 max-w-4xl">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => router.back()} className="text-gray-400 hover:text-gray-600">
          ← Back
        </button>
        <h1 className="font-playfair text-2xl text-brown-primary font-bold">Add New Product</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20">
          <h2 className="font-playfair text-lg text-brown-primary font-bold mb-5">Basic Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label className="label">Product Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="e.g. Hand-carved Walnut Coffee Table"
                className={`input-field ${errors.name ? 'border-red-400' : ''}`}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="label">Category <span className="text-red-500">*</span></label>
              <select
                value={form.category}
                onChange={(e) => updateField('category', e.target.value)}
                className={`input-field ${errors.category ? 'border-red-400' : ''}`}
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
            </div>

            <div>
              <label className="label">Stock Quantity <span className="text-red-500">*</span></label>
              <input
                type="number"
                value={form.stock}
                onChange={(e) => updateField('stock', e.target.value)}
                min="0"
                placeholder="0"
                className={`input-field ${errors.stock ? 'border-red-400' : ''}`}
              />
              {errors.stock && <p className="text-red-500 text-xs mt-1">{errors.stock}</p>}
            </div>

            <div>
              <label className="label">Selling Price (₹) <span className="text-red-500">*</span></label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => updateField('price', e.target.value)}
                min="0"
                step="0.01"
                placeholder="0.00"
                className={`input-field ${errors.price ? 'border-red-400' : ''}`}
              />
              {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
            </div>

            <div>
              <label className="label">Original Price (₹) <span className="text-gray-400 font-normal">(optional — for discount)</span></label>
              <input
                type="number"
                value={form.original_price}
                onChange={(e) => updateField('original_price', e.target.value)}
                min="0"
                step="0.01"
                placeholder="0.00"
                className="input-field"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="label">Short Description <span className="text-gray-400 font-normal">(max 150 chars)</span></label>
              <textarea
                value={form.short_description}
                onChange={(e) => updateField('short_description', e.target.value)}
                maxLength={150}
                rows={2}
                placeholder="Brief product summary shown in cards..."
                className="input-field resize-none"
              />
              <p className="text-xs text-gray-400 mt-1">{form.short_description.length}/150</p>
            </div>

            <div className="sm:col-span-2">
              <label className="label">Full Description</label>
              <textarea
                value={form.full_description}
                onChange={(e) => updateField('full_description', e.target.value)}
                rows={6}
                placeholder="Detailed product description, materials, dimensions, care instructions..."
                className="input-field resize-y"
              />
            </div>

            <div>
              <label className="label">Tags <span className="text-gray-400 font-normal">(comma separated)</span></label>
              <input
                type="text"
                value={form.tags}
                onChange={(e) => updateField('tags', e.target.value)}
                placeholder="handmade, walnut, traditional, luxury"
                className="input-field"
              />
            </div>

            <div className="flex flex-col gap-3 justify-end">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => updateField('featured', e.target.checked)}
                  className="w-4 h-4 accent-gold rounded"
                />
                <span className="text-sm font-medium text-brown-primary">⭐ Featured Product (shown on homepage)</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(e) => updateField('active', e.target.checked)}
                  className="w-4 h-4 accent-gold rounded"
                />
                <span className="text-sm font-medium text-brown-primary">✅ Active (visible in shop)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gold/20">
          <h2 className="font-playfair text-lg text-brown-primary font-bold mb-2">Product Images</h2>
          <p className="text-gray-500 text-sm mb-4">First image will be the main display image</p>

          {images.length > 0 && (
            <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mb-4">
              {images.map((url, idx) => (
                <div key={idx} className="relative group">
                  <div className="relative h-24 rounded-lg overflow-hidden border-2 border-gold/30">
                    <Image src={url} alt={`Product ${idx + 1}`} fill className="object-cover" sizes="100px" />
                  </div>
                  {idx === 0 && (
                    <span className="absolute top-1 left-1 bg-gold text-white text-xs px-1.5 py-0.5 rounded font-medium">
                      Main
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute top-1 right-1 bg-red-500 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          <ImageUpload
            bucket="products"
            onUpload={handleImagesUploaded}
            multiple={true}
          />
        </div>

        {/* Submit */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className={`btn-primary rounded py-3 px-8 text-base ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Adding Product...' : 'Add Product'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="border-2 border-gray-300 text-gray-600 hover:border-gray-400 rounded py-3 px-8 text-base transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
