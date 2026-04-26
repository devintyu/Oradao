'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { getSupabaseBrowser, setAuthCookie } from '@/lib/supabase/client';
import { Suspense } from 'react';

function SignInForm() {
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') ?? '/dashboard';

  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [magicLoading, setMagicLoading] = useState(false);
  const [error, setError] = useState('');
  const [magicSent, setMagicSent] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const supabase = getSupabaseBrowser();
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });

    if (signInError) {
      setError(signInError.message === 'Invalid login credentials'
        ? 'Incorrect email or password. Try again or use a magic link.'
        : signInError.message);
      setLoading(false);
      return;
    }

    if (data.session) {
      setAuthCookie(data.session.access_token);
      window.location.href = redirect;
    }

    setLoading(false);
  };

  const handleMagicLink = async () => {
    if (!form.email) {
      setError('Enter your email first.');
      return;
    }
    setMagicLoading(true);
    setError('');

    const supabase = getSupabaseBrowser();
    const { error: magicError } = await supabase.auth.signInWithOtp({
      email: form.email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback?redirect=${redirect}` },
    });

    if (magicError) {
      setError(magicError.message);
    } else {
      setMagicSent(true);
    }
    setMagicLoading(false);
  };

  if (magicSent) {
    return (
      <div className="w-full max-w-md text-center">
        <div className="oracle-card rounded-sm p-10">
          <div className="text-jade text-4xl mb-6">✉</div>
          <h2 className="font-cinzel text-cream text-xl mb-4">Magic Link Sent</h2>
          <p className="text-[rgba(240,232,212,0.7)] leading-relaxed mb-6">
            The Oracle has sent a sign-in link to <span className="text-gold">{form.email}</span>.
            Click it to enter your sacred space — no password needed.
          </p>
          <button
            onClick={() => { setMagicSent(false); setError(''); }}
            className="text-[rgba(240,232,212,0.65)] hover:text-gold text-sm transition-colors"
          >
            Try a different email
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-10">
        <div className="font-noto-sc text-jade text-2xl mb-3">歡迎回來</div>
        <h1 className="font-cinzel text-cream text-2xl mb-2">Welcome Back</h1>
        <p className="text-[rgba(240,232,212,0.72)] text-sm">
          New here?{' '}
          <Link href="/sign-up" className="text-gold hover:underline">Create an account</Link>
        </p>
      </div>

      <div className="oracle-card rounded-sm p-8">
        {error && (
          <div className="bg-[rgba(194,90,42,0.1)] border border-[rgba(194,90,42,0.3)] rounded-sm p-4 mb-6 text-[#C25A2A] text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSignIn} className="space-y-5">
          <div>
            <label className="block text-[rgba(240,232,212,0.6)] text-xs font-cinzel mb-2 tracking-wider">
              EMAIL
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              placeholder="your@email.com"
              className="w-full bg-[rgba(196,152,40,0.04)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.72)] focus:outline-none focus:border-gold transition-colors text-sm"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-[rgba(240,232,212,0.6)] text-xs font-cinzel tracking-wider">
                PASSWORD
              </label>
              <Link href="/forgot-password" className="text-[rgba(196,152,40,0.6)] hover:text-gold text-xs transition-colors">
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              required
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              placeholder="Your password"
              className="w-full bg-[rgba(196,152,40,0.04)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.72)] focus:outline-none focus:border-gold transition-colors text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gold text-deep py-4 font-cinzel font-bold hover:bg-[#d4a830] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-deep border-t-transparent rounded-full animate-spin" />
                Entering...
              </span>
            ) : (
              'Enter Your Sacred Space →'
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-[rgba(196,152,40,0.15)]" />
          <span className="text-[rgba(240,232,212,0.55)] text-xs">or</span>
          <div className="flex-1 h-px bg-[rgba(196,152,40,0.15)]" />
        </div>

        {/* Magic Link */}
        <button
          onClick={handleMagicLink}
          disabled={magicLoading}
          className="w-full border border-[rgba(196,152,40,0.3)] text-gold py-3 font-cinzel text-sm hover:border-gold hover:bg-[rgba(196,152,40,0.04)] transition-all disabled:opacity-50"
        >
          {magicLoading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-3 h-3 border-2 border-gold border-t-transparent rounded-full animate-spin" />
              Sending...
            </span>
          ) : (
            '✉ Send Magic Link Instead'
          )}
        </button>

        <p className="text-center text-[rgba(240,232,212,0.72)] text-xs mt-5">
          No password needed with a magic link — just click the email we send.
        </p>
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={
      <div className="w-full max-w-md text-center">
        <div className="font-noto-sc text-gold text-4xl animate-pulse">神諭之道</div>
      </div>
    }>
      <SignInForm />
    </Suspense>
  );
}
