'use client';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

export function createSafeClient() {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!url || url === 'your_supabase_project_url' || !url.startsWith('http')) return null;
    return createClientComponentClient();
  } catch {
    return null;
  }
}

export const supabase = createSafeClient();

export default supabase;
