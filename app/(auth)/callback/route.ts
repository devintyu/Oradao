import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const type = searchParams.get('type');
  const redirect = searchParams.get('redirect') ?? '/dashboard';

  if (code) {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    );

    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.session) {
      // For password recovery, redirect to reset password page
      if (type === 'recovery') {
        const response = NextResponse.redirect(`${origin}/auth/reset-password`);
        // Set a short-lived cookie with the access token for the reset page
        response.cookies.set('oradao_reset_token', data.session.access_token, {
          maxAge: 60 * 15, // 15 minutes
          path: '/',
          httpOnly: false,
          sameSite: 'lax',
        });
        return response;
      }

      // Normal sign-in — set auth cookie and redirect
      const response = NextResponse.redirect(`${origin}${redirect}`);
      // Set lightweight auth marker cookie for middleware
      response.cookies.set('oradao_auth', data.session.access_token.slice(0, 32), {
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
        httpOnly: false,
        sameSite: 'lax',
      });
      return response;
    }
  }

  // On error or missing code, redirect to sign-in
  return NextResponse.redirect(`${origin}/sign-in?error=auth_callback_failed`);
}
