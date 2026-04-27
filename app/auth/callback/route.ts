import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const type = searchParams.get('type');
  const redirect = searchParams.get('redirect') ?? '/dashboard';

  if (!code) {
    return NextResponse.redirect(`${origin}/sign-in?error=missing_code`);
  }

  // For password recovery, pass the code to the client-side reset page.
  // The browser Supabase SDK must exchange it so the session is established
  // in the browser — server-side exchange does not sync to the browser client.
  if (type === 'recovery') {
    return NextResponse.redirect(
      `${origin}/reset-password?code=${encodeURIComponent(code)}`
    );
  }

  // For all other flows (signup confirmation, magic link) exchange server-side
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );

  const { data, error } = await supabase.auth.exchangeCodeForSession(code);

  if (error || !data.session) {
    return NextResponse.redirect(`${origin}/sign-in?error=auth_callback_failed`);
  }

  const response = NextResponse.redirect(`${origin}${redirect}`);
  response.cookies.set('oradao_auth', data.session.access_token.slice(0, 32), {
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
    httpOnly: false,
    sameSite: 'lax',
  });
  return response;
}
