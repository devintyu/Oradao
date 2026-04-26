import { createClient } from '@supabase/supabase-js';

let client: ReturnType<typeof createClient> | null = null;

export function getSupabaseBrowser() {
  if (client) return client;
  client = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storageKey: 'oradao_session',
      },
    },
  );
  return client;
}

export async function getSession() {
  const supabase = getSupabaseBrowser();
  const { data: { session } } = await supabase.auth.getSession();
  return session;
}

export async function getAccessToken(): Promise<string | null> {
  const session = await getSession();
  return session?.access_token ?? null;
}

export async function signOut() {
  const supabase = getSupabaseBrowser();
  await supabase.auth.signOut();
  // Clear the session cookie used by middleware
  document.cookie = 'oradao_auth=; path=/; max-age=0';
  window.location.href = '/';
}

// Sets a lightweight cookie so middleware can gate routes server-side
export function setAuthCookie(token: string) {
  const maxAge = 60 * 60 * 24 * 7; // 7 days
  document.cookie = `oradao_auth=${token.slice(0, 32)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}
