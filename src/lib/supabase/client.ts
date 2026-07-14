'use client';

// Browser-side Supabase client. Safe to use in Client Components.
// Uses the public anon key — Row-Level Security policies (see supabase/schema.sql)
// are what actually keep writes locked down to authenticated admins.
import { createBrowserClient } from '@supabase/ssr';
import type { Database } from '@/lib/types';

export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );
}
