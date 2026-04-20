import './globals.css';
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ToastProvider } from '@/components/ui/Toast';
import SupabaseProvider from './supabase-provider';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Kashmir Royal Traders',
  description: 'Authentic Kashmiri Handcrafted Luxury - Furniture, Carpets, Paper Mache, and Decor direct from the Valley of Kashmir',
  keywords: 'Kashmir, handicrafts, carpets, furniture, paper mache, handmade, luxury',
};

export default async function RootLayout({ children }) {
  let session = null;
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl && supabaseUrl !== 'your_supabase_project_url') {
      const supabase = createServerComponentClient({ cookies });
      const { data } = await supabase.auth.getSession();
      session = data.session;
    }
  } catch {
    // Supabase not configured yet
  }

  return (
    <html lang="en">
      <body className="font-lato bg-cream min-h-screen">
        <SupabaseProvider session={session}>
          <ToastProvider>
            <Navbar />
            <main className="pt-16 min-h-screen">
              {children}
            </main>
            <Footer />
          </ToastProvider>
        </SupabaseProvider>
      </body>
    </html>
  );
}
