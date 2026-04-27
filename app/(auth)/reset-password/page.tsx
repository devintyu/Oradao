'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { getSupabaseBrowser, setAuthCookie } from '@/lib/supabase/client';

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  // OTP flow: ?token=xxx&email=xxx (our custom flow — no Supabase redirect involved)
  // Code flow: ?code=xxx (fallback for any Supabase-native links)
  const token = searchParams.get('token');
  const email = searchParams.get('email');
  const code = searchParams.get('code');

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(true);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseBrowser();

    if (token && email) {
      // OTP verification — completely bypasses Supabase redirect URL validation
      supabase.auth.verifyOtp({
        email: decodeURIComponent(email),
        token,
        type: 'recovery',
      }).then(({ data, error: err }) => {
        if (err || !data.session) {
          setError('Reset link has expired or already been used. Please request a new one.');
        } else {
          setAuthCookie(data.session.access_token);
        }
        setVerifying(false);
      });
    } else if (code) {
      // Fallback: PKCE code exchange (Supabase-native links)
      supabase.auth.exchangeCodeForSession(code).then(({ data, error: err }) => {
        if (err || !data.session) {
          setError('Reset link has expired or already been used. Please request a new one.');
        } else {
          setAuthCookie(data.session.access_token);
        }
        setVerifying(false);
      });
    } else {
      setError('Invalid reset link. Please request a new one.');
      setVerifying(false);
    }
  }, [token, email, code]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) { setError('Passwords do not match.'); return; }
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return; }

    setLoading(true);
    setError('');

    const supabase = getSupabaseBrowser();
    const { data, error: updateError } = await supabase.auth.updateUser({ password });

    if (updateError) {
      setError(updateError.message);
      setLoading(false);
      return;
    }

    if (data.user) {
      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData.session) setAuthCookie(sessionData.session.access_token);
      setDone(true);
    }
    setLoading(false);
  };

  if (done) {
    return (
      <div className="w-full max-w-md text-center">
        <div className="oracle-card rounded-sm p-10">
          <div className="text-jade text-5xl mb-6">✓</div>
          <h2 className="font-cinzel text-cream text-xl mb-4">Password Updated</h2>
          <p className="text-[rgba(240,232,212,0.72)] mb-6 leading-relaxed">
            Your new password has been set. The Oracle welcomes you back.
          </p>
          <button
            onClick={() => { window.location.href = '/dashboard'; }}
            className="bg-gold text-deep px-8 py-3 font-cinzel text-sm font-bold hover:bg-[#d4a830] transition-all"
          >
            Enter Dashboard →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-10">
        <div className="font-noto-sc text-jade text-2xl mb-3">設定新密碼</div>
        <h1 className="font-cinzel text-cream text-2xl">Set New Password</h1>
      </div>

      <div className="oracle-card rounded-sm p-8">
        {verifying && (
          <div className="flex items-center justify-center gap-3 py-8">
            <div className="w-5 h-5 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            <span className="text-[rgba(240,232,212,0.72)] text-sm italic">Verifying your reset link...</span>
          </div>
        )}

        {!verifying && error && (
          <div>
            <div className="bg-[rgba(194,90,42,0.1)] border border-[rgba(194,90,42,0.3)] rounded-sm p-4 mb-6 text-[#C25A2A] text-sm text-center leading-relaxed">
              {error}
            </div>
            <Link
              href="/forgot-password"
              className="block text-center bg-gold text-deep py-3 font-cinzel text-sm font-bold hover:bg-[#d4a830] transition-all"
            >
              Request New Reset Link →
            </Link>
          </div>
        )}

        {!verifying && !error && (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[rgba(240,232,212,0.7)] text-xs font-cinzel mb-2 tracking-wider">
                NEW PASSWORD
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="w-full bg-[rgba(196,152,40,0.04)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.55)] focus:outline-none focus:border-gold transition-colors text-sm"
              />
            </div>
            <div>
              <label className="block text-[rgba(240,232,212,0.7)] text-xs font-cinzel mb-2 tracking-wider">
                CONFIRM PASSWORD
              </label>
              <input
                type="password"
                required
                value={confirm}
                onChange={e => setConfirm(e.target.value)}
                placeholder="Repeat your new password"
                className="w-full bg-[rgba(196,152,40,0.04)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.55)] focus:outline-none focus:border-gold transition-colors text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold text-deep py-4 font-cinzel font-bold hover:bg-[#d4a830] transition-all disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-deep border-t-transparent rounded-full animate-spin" />
                  Updating...
                </span>
              ) : (
                'Set New Password →'
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={
      <div className="w-full max-w-md text-center">
        <div className="font-noto-sc text-gold text-4xl animate-pulse">神諭之道</div>
      </div>
    }>
      <ResetPasswordForm />
    </Suspense>
  );
}
