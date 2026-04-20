'use client';

import AdminSidebar from '@/components/admin/AdminSidebar';

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-gray-50">
      <AdminSidebar />
      <main className="flex-1 min-w-0 lg:ml-0 mt-14 lg:mt-0 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}
