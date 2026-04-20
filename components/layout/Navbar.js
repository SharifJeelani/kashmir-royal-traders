'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createSafeClient } from '@/lib/supabase';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Furniture', href: '/shop?category=Furniture' },
  { label: 'Carpets', href: '/shop?category=Carpets' },
  { label: 'Paper Mache', href: '/shop?category=Paper+Mache' },
  { label: 'Decor', href: '/shop?category=Decor' },
  { label: 'About Kashmir', href: '/about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);
  const [wishlistCount, setWishlistCount] = useState(0);
  const router = useRouter();
  const supabase = createSafeClient();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateCounts = () => {
      try {
        const cart = JSON.parse(localStorage.getItem('cartItems') || '[]');
        const totalQty = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        setCartCount(totalQty);

        const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        setWishlistCount(wishlist.length);
      } catch {
        setCartCount(0);
      }
    };

    updateCounts();
    window.addEventListener('cartUpdated', updateCounts);
    window.addEventListener('storage', updateCounts);
    return () => {
      window.removeEventListener('cartUpdated', updateCounts);
      window.removeEventListener('storage', updateCounts);
    };
  }, []);

  useEffect(() => {
    if (!supabase) return;

    const getUser = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user || null);
      } catch { setUser(null); }
    };
    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-brown-secondary shadow-xl' : 'bg-brown-primary'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <span className="text-gold text-xl">✦</span>
          <span className="font-playfair text-gold text-lg font-bold leading-tight hidden sm:block">
            Kashmir Royal Traders
          </span>
          <span className="font-playfair text-gold text-base font-bold leading-tight sm:hidden">
            KRT
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gold-light hover:text-gold hover:underline underline-offset-4 transition-colors text-sm font-medium"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <Link href="/shop" className="text-gold hover:text-gold-light transition-colors p-2" aria-label="Search">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </Link>

          {/* Wishlist */}
          <Link href="/wishlist" className="text-gold hover:text-gold-light transition-colors p-2 relative" aria-label="Wishlist">
            <svg className="w-5 h-5" fill={wishlistCount > 0 ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link href="/cart" className="text-gold hover:text-gold-light transition-colors p-2 relative" aria-label="Cart">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </Link>

          {/* User */}
          {user ? (
            <div className="relative group">
              <button className="text-gold hover:text-gold-light transition-colors p-2 flex items-center gap-1">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
              <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gold/20 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <Link href="/my-orders" className="block px-4 py-3 text-brown-primary hover:bg-cream text-sm border-b border-gray-100">
                  My Orders
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 text-sm rounded-b-lg"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Link href="/login" className="text-gold-light hover:text-gold transition-colors text-sm font-medium hidden sm:block">
              Login
            </Link>
          )}

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-gold p-2 ml-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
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
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-brown-secondary border-t border-gold/20 px-4 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-3 text-gold-light hover:text-gold border-b border-gold/10 text-sm font-medium"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link href="/my-orders" className="block py-3 text-gold-light hover:text-gold border-b border-gold/10 text-sm" onClick={() => setMobileOpen(false)}>
                My Orders
              </Link>
              <button onClick={() => { handleLogout(); setMobileOpen(false); }} className="block py-3 text-red-400 text-sm w-full text-left">
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" className="block py-3 text-gold-light hover:text-gold text-sm font-medium" onClick={() => setMobileOpen(false)}>
              Login / Register
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
