'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useToast } from '@/components/ui/Toast';

export default function AdminProductActions({ productId }) {
  const router = useRouter();
  const { showToast } = useToast();

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this product? This action cannot be undone.')) return;

    try {
      const res = await fetch(`/api/products/${productId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete product');
      showToast('Product deleted successfully', 'success');
      router.refresh();
    } catch {
      showToast('Failed to delete product', 'error');
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Link
        href={`/admin/products/${productId}`}
        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
      >
        Edit
      </Link>
      <button
        onClick={handleDelete}
        className="text-red-500 hover:text-red-700 text-sm font-medium"
      >
        Delete
      </button>
    </div>
  );
}
