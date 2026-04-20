'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useToast } from '@/components/ui/Toast';

function ContactModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="font-playfair text-xl font-bold text-brown-primary mb-5">Contact Information</h2>

        {/* Developer Card */}
        <div className="bg-gold/10 border border-gold/30 rounded-xl p-4 mb-4">
          <p className="text-xs font-semibold text-gold uppercase tracking-wider mb-2">Developer</p>
          <p className="font-playfair text-brown-primary font-bold text-base mb-3">Sharif Jeelani</p>
          <div className="space-y-2">
            <a
              href="https://wa.me/919622773640"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-green-600 transition-colors"
            >
              <span className="text-base">📱</span>
              <span>+91 9622773640 (Phone / WhatsApp)</span>
            </a>
            <a
              href="mailto:akhoonsharif@gmail.com"
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-gold transition-colors"
            >
              <span className="text-base">✉️</span>
              <span>akhoonsharif@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Business Card */}
        <div className="bg-brown-primary/5 border border-brown-primary/20 rounded-xl p-4">
          <p className="text-xs font-semibold text-brown-primary uppercase tracking-wider mb-2">Kashmir Royal Traders</p>
          <div className="space-y-2">
            <a
              href="tel:8825030410"
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-gold transition-colors"
            >
              <span className="text-base">📞</span>
              <span>8825030410</span>
            </a>
            <a
              href="mailto:imtiyazbhat1406@gmail.com"
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-gold transition-colors"
            >
              <span className="text-base">✉️</span>
              <span>imtiyazbhat1406@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState('');
  const [settings, setSettings] = useState({});
  const [showContactModal, setShowContactModal] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch('/api/settings');
        const data = await res.json();
        setSettings(data);
      } catch {
        // use defaults
      }
    };
    fetchSettings();
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    showToast('Thank you for subscribing!', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-brown-secondary border-t-2 border-gold text-cream py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Contact */}
          <div>
            <h3 className="font-playfair text-gold text-lg font-bold mb-4">Contact Us</h3>
            <p className="font-playfair text-gold text-base font-semibold mb-3">
              {settings.site_name || 'Kashmir Royal Traders'}
            </p>
            <p className="text-gold-light text-sm mb-2">
              <span className="mr-2">✉</span>
              {settings.contact_email || 'info@kashmiroyaltraders.com'}
            </p>
            <p className="text-gold-light text-sm">
              <span className="mr-2">📞</span>
              {settings.contact_phone || '+91 98775123810'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-gold text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Shipping Info', href: '/shipping' },
                { label: 'FAQs', href: '/faqs' },
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms of Service', href: '/terms' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/80 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-playfair text-gold text-lg font-bold mb-4">Follow Us</h3>
            <div className="flex gap-3">
              <a
                href={settings.facebook_url || 'https://facebook.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                href={settings.instagram_url || 'https://instagram.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-pink-600 flex items-center justify-center text-white hover:bg-pink-700 transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="17.5" cy="6.5" r="1.5"/>
                </svg>
              </a>
              <a
                href={settings.twitter_url || 'https://twitter.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center text-white hover:bg-sky-600 transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </a>
            </div>
            <div className="mt-4">
              <p className="text-cream/70 text-sm">
                {settings.about_text || 'Authentic Kashmiri handicrafts since generations'}
              </p>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-playfair text-gold text-lg font-bold mb-4">Join Our Newsletter</h3>
            <p className="text-gold-light text-sm mb-3">Get updates on new collections and exclusive offers</p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-transparent border border-cream/40 focus:border-gold rounded px-3 py-2 text-cream placeholder-cream/40 text-sm focus:outline-none transition-colors"
                required
              />
              <button type="submit" className="btn-primary rounded text-sm py-2">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gold/20 mt-8 pt-6 text-center space-y-1">
          <p className="text-gold-light/60 text-sm">
            © {new Date().getFullYear()} Kashmir Royal Traders. All Rights Reserved. | Crafted with ❤️ in Kashmir
          </p>
          <p className="text-gold-light/50 text-xs">
            Designed and Developed by{' '}
            <button
              onClick={() => setShowContactModal(true)}
              className="text-gold hover:text-gold-light underline underline-offset-2 transition-colors font-medium"
            >
              Sharif Jeelani
            </button>
          </p>
        </div>
      </div>

      {showContactModal && <ContactModal onClose={() => setShowContactModal(false)} />}
    </footer>
  );
}
