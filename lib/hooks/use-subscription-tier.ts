'use client';

import { useState, useEffect } from 'react';
import { getSupabaseBrowser } from '@/lib/supabase/client';
import { db } from '@/lib/supabase/types';
import type { Tier } from '@/lib/academy/access';

export function useSubscriptionTier() {
  const [tier, setTier] = useState<Tier>('free');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) { setLoading(false); return; }
      db(supabase)
        .from('profiles')
        .select('subscription_tier')
        .eq('id', user.id)
        .single()
        .then(({ data }: { data: { subscription_tier: string } | null }) => {
          if (data?.subscription_tier) setTier(data.subscription_tier as Tier);
          setLoading(false);
        });
    });
  }, []);

  return { tier, loading };
}
