'use client';

import { createContext, useContext, useState } from 'react';
import { createSafeClient } from '@/lib/supabase';
import { SessionContextProvider } from '@supabase/auth-helpers-react';

const SupabaseContext = createContext(null);

const dummyClient = {
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signOut: async () => {},
  },
  from: () => ({
    select: () => ({ eq: () => ({ single: async () => ({ data: null, error: null }) }) }),
  }),
};

export default function SupabaseProvider({ children, session }) {
  const [supabaseClient] = useState(() => createSafeClient() || dummyClient);

  return (
    <SessionContextProvider
      supabaseClient={supabaseClient}
      initialSession={session}
    >
      {children}
    </SessionContextProvider>
  );
}

export function useSupabase() {
  return useContext(SupabaseContext);
}
