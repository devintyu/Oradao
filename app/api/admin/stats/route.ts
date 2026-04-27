import { NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const ADMIN_EMAILS = ['devintyu@gmail.com', 'devintyu@oradao.com'];

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );
}

export async function GET(request: NextRequest) {
  try {
    const supabase = getSupabase();

    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');
    if (!token) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user || !ADMIN_EMAILS.includes(user.email ?? '')) {
      return Response.json({ error: 'Admin access only.' }, { status: 403 });
    }

    // Fetch all users with profiles
    const { data: profiles } = await supabase
      .from('profiles')
      .select('id, email, name, subscription_tier, subscription_status, report_purchased, oracle_messages_this_month, created_at')
      .order('created_at', { ascending: false });

    // Fetch leads
    const { data: leads } = await supabase
      .from('leads')
      .select('id, name, email, focus_area, created_at')
      .order('created_at', { ascending: false });

    // Fetch readings count
    const { count: readingsCount } = await supabase
      .from('readings')
      .select('*', { count: 'exact', head: true });

    // Summary stats
    const users = profiles ?? [];
    const stats = {
      totalUsers: users.length,
      totalLeads: (leads ?? []).length,
      totalReadings: readingsCount ?? 0,
      byTier: {
        free: users.filter(u => u.subscription_tier === 'free').length,
        seeker: users.filter(u => u.subscription_tier === 'seeker').length,
        initiate: users.filter(u => u.subscription_tier === 'initiate').length,
        oracle: users.filter(u => u.subscription_tier === 'oracle').length,
      },
      reportsOwned: users.filter(u => u.report_purchased).length,
    };

    return Response.json({ stats, users, leads: leads ?? [] });
  } catch (error) {
    console.error('Admin stats error:', error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const supabase = getSupabase();

    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');
    if (!token) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user || !ADMIN_EMAILS.includes(user.email ?? '')) {
      return Response.json({ error: 'Admin access only.' }, { status: 403 });
    }

    const { userId, tier, reportPurchased } = await request.json();

    const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (tier) {
      updates.subscription_tier = tier;
      updates.subscription_status = tier === 'free' ? 'inactive' : 'active';
    }
    if (typeof reportPurchased === 'boolean') updates.report_purchased = reportPurchased;

    const { data, error: updateError } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select('id, email, subscription_tier, report_purchased')
      .single();

    if (updateError) return Response.json({ error: updateError.message }, { status: 400 });

    return Response.json({ success: true, user: data });
  } catch (error) {
    console.error('Admin update error:', error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}
