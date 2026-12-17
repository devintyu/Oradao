'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { getSupabaseBrowser, setAuthCookie } from '@/lib/supabase/client';

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPublicReading = pathname === '/reading/free';
  const [checking, setChecking] = useState(!isPublicReading);

  useEffect(() => {
    // The free reading is the public acquisition experience. Visitors should be
    // able to submit their birth details and see the result before creating an
    // account; the premium Oracle routes remain protected by the proxy below.
    if (isPublicReading) {
      return;
    }

    const supabase = getSupabaseBrowser();

    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        window.location.href = `/sign-in?redirect=${encodeURIComponent(pathname)}`;
        return;
      }
      // Keep auth cookie fresh for middleware
      setAuthCookie(session.access_token);
      // Store access token for API calls
      localStorage.setItem('oradao_token', session.access_token);
      setChecking(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || !session) {
        document.cookie = 'oradao_auth=; path=/; max-age=0';
        localStorage.removeItem('oradao_token');
        window.location.href = '/sign-in';
      } else if (session) {
        setAuthCookie(session.access_token);
        localStorage.setItem('oradao_token', session.access_token);
      }
    });

    return () => subscription.unsubscribe();
  }, [isPublicReading, pathname]);

  if (checking) {
    return (
      <div className="min-h-screen bg-deep flex items-center justify-center">
        <div className="text-center">
          <div className="font-noto-sc text-gold text-4xl mb-4 animate-pulse">神諭之道</div>
          <div className="flex gap-1 justify-center">
            {[0, 1, 2].map(i => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-gold animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
