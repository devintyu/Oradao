// Lightweight type helper for Supabase client used without generated DB types.
// Use `db(supabase).from(...)` instead of `supabase.from(...)` in client code.
import type { SupabaseClient } from '@supabase/supabase-js';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function db(client: SupabaseClient): any {
  return client;
}
