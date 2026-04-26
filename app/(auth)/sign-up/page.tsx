'use client';

import { useState } from 'react';
import Link from 'next/link';
import { getSupabaseBrowser, setAuthCookie } from '@/lib/supabase/client';

export default function SignUpPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.');
      setLoading(false);
      return;
    }

    const supabase = getSupabaseBrowser();

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: { name: form.name },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    // If email confirmation is required, show success message
    if (data.user && !data.session) {
      setSuccess(true);
      setLoading(false);
      return;
    }

    // If auto-confirmed (e.g. email confirmation disabled in Supabase)
    if (data.session) {
      // Save name to profile
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (supabase as any).from('profiles').update({ name: form.name }).eq('id', data.user!.id);
      setAuthCookie(data.session.access_token);
      window.location.href = '/dashboard';
    }

    setLoading(false);
  };

  if (success) {
    return (
      <div className="w-full max-w-md text-center">
        <div className="font-noto-sc text-gold text-4xl mb-6">神諭之道</div>
        <div className="oracle-card rounded-sm p-10">
          <div className="text-jade text-4xl mb-6">✓</div>
          <h2 className="font-cinzel text-cream text-xl mb-4">Check Your Email</h2>
          <p className="text-[rgba(240,232,212,0.7)] leading-relaxed mb-6">
            The Oracle has sent a confirmation link to <span className="text-gold">{form.email}</span>.
            Click the link to activate your account and begin your destiny journey.
          </p>
          <Link href="/sign-in" className="text-gold hover:underline text-sm">
            Already confirmed? Sign in →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-10">
        <div className="font-noto-sc text-jade text-2xl mb-3">開始旅程</div>
        <h1 className="font-cinzel text-cream text-2xl mb-2">Begin Your Journey</h1>
        <p className="text-[rgba(240,232,212,0.72)] text-sm">
          Already have an account?{' '}
          <Link href="/sign-in" className="text-gold hover:underline">Sign in</Link>
        </p>
      </div>

      <div className="oracle-card rounded-sm p-8">
        {error && (
          <div className="bg-[rgba(194,90,42,0.1)] border border-[rgba(194,90,42,0.3)] rounded-sm p-4 mb-6 text-[#C25A2A] text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[rgba(240,232,212,0.6)] text-xs font-cinzel mb-2 tracking-wider">
              YOUR NAME
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder="As the Oracle will address you"
              className="w-full bg-[rgba(196,152,40,0.04)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.72)] focus:outline-none focus:border-gold transition-colors text-sm"
            />
          </div>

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
            <label className="block text-[rgba(240,232,212,0.6)] text-xs font-cinzel mb-2 tracking-wider">
              PASSWORD
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              placeholder="Minimum 8 characters"
              className="w-full bg-[rgba(196,152,40,0.04)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.72)] focus:outline-none focus:border-gold transition-colors text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gold text-deep py-4 font-cinzel font-bold hover:bg-[#d4a830] transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-deep border-t-transparent rounded-full animate-spin" />
                Creating your path...
              </span>
            ) : (
              'Create Account →'
            )}
          </button>
        </form>

        <p className="text-center text-[rgba(240,232,212,0.55)] text-xs mt-6 leading-relaxed">
          By creating an account you agree to receive Oracle readings for entertainment purposes only.
        </p>
      </div>
    </div>
  );
}
