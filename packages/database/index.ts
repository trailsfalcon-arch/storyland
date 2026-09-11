import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = () =>
  process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL || '';

const anonKey = () =>
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

export function createAnonClient(): SupabaseClient | null {
  const supabaseUrl = url();
  const key = anonKey();
  if (!supabaseUrl || !key) return null;
  return createClient(supabaseUrl, key);
}

export function createServiceClient(): SupabaseClient | null {
  const supabaseUrl = url();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  if (!supabaseUrl || !key) return null;
  return createClient(supabaseUrl, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export const supabase = createAnonClient();
