'use client';

import { useState } from 'react';
import Link from 'next/link';
export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Call our own API which uses Resend — bypasses Supabase email rate limits
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Something went wrong. Please try again.');
      } else {
        setSent(true);
      }
    } catch {
      setError('Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  if (sent) {
    return (
      <div className="w-full max-w-md text-center">
        <div className="oracle-card rounded-sm p-10">
          <div className="text-jade text-4xl mb-6">✓</div>
          <h2 className="font-cinzel text-cream text-xl mb-4">Reset Link Sent</h2>
          <p className="text-[rgba(240,232,212,0.7)] leading-relaxed mb-6">
            A password reset link has been sent to <span className="text-gold">{email}</span>.
            Click it to set a new password.
          </p>
          <Link href="/sign-in" className="text-gold hover:underline text-sm">
            Return to sign in →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-10">
        <div className="font-noto-sc text-jade text-2xl mb-3">重置密碼</div>
        <h1 className="font-cinzel text-cream text-2xl mb-2">Reset Password</h1>
        <p className="text-[rgba(240,232,212,0.72)] text-sm">
          <Link href="/sign-in" className="text-gold hover:underline">← Back to sign in</Link>
        </p>
      </div>

      <div className="oracle-card rounded-sm p-8">
        {error && (
          <div className="bg-[rgba(194,90,42,0.1)] border border-[rgba(194,90,42,0.3)] rounded-sm p-4 mb-6 text-[#C25A2A] text-sm text-center">
            {error}
          </div>
        )}

        <p className="text-[rgba(240,232,212,0.6)] text-sm mb-6 leading-relaxed">
          Enter your email and the Oracle will send you a link to reset your password.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[rgba(240,232,212,0.6)] text-xs font-cinzel mb-2 tracking-wider">
              EMAIL
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full bg-[rgba(196,152,40,0.04)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.72)] focus:outline-none focus:border-gold transition-colors text-sm"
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
                Sending...
              </span>
            ) : (
              'Send Reset Link →'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
