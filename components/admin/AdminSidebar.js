'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { createSafeClient } from '@/lib/supabase';

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: '📊', exact: true },
  { label: 'Products', href: '/admin/products', icon: '🏺' },
  { label: 'Orders', href: '/admin/orders', icon: '📦' },
  { label: 'Hero Slides', href: '/admin/hero-slides', icon: '🖼️' },
  { label: 'Gallery', href: '/admin/gallery', icon: '🎨' },
  { label: 'Testimonials', href: '/admin/testimonials', icon: '💬' },
  { label: 'Settings', href: '/admin/settings', icon: '⚙️' },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createSafeClient();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href, exact = false) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  const sidebar = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gold/20">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-gold text-lg">✦</span>
          <div>
            <p className="font-playfair text-gold text-sm font-bold leading-tight">Kashmir Royal</p>
            <p className="font-playfair text-gold-light text-xs">Admin Panel</p>
          </div>
        </Link>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-3 px-6 py-3 text-sm font-medium transition-all ${
              isActive(item.href, item.exact)
                ? 'bg-gold text-white'
                : 'text-gold-light hover:bg-brown-light hover:text-gold'
            }`}
          >
            <span className="text-base">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-gold/20 p-4 space-y-2">
        <Link
          href="/"
          className="flex items-center gap-2 text-gold-light hover:text-gold text-sm py-2 px-2 rounded transition-colors"
        >
          <span>🌐</span> View Site
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm py-2 px-2 rounded transition-colors w-full"
        >
          <span>🚪</span> Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex flex-col w-64 bg-brown-primary min-h-screen flex-shrink-0 border-r border-gold/20">
        {sidebar}
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-brown-primary h-14 flex items-center px-4 border-b border-gold/20">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-gold p-2 mr-3"
        >
          {mobileOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
        <span className="font-playfair text-gold font-bold">Admin Panel</span>
      </div>

      {/* Mobile Sidebar Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-brown-primary border-r border-gold/20">
            {sidebar}
          </div>
        </div>
      )}
    </>
  );
}
