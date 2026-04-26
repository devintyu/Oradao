'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getSupabaseBrowser, signOut } from '@/lib/supabase/client';
import { db } from '@/lib/supabase/types';

export default function AccountPage() {
  const [portalLoading, setPortalLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');
  const [profile, setProfile] = useState({
    name: '', email: '', birthDate: '', birthTime: '', birthCity: '',
    subscriptionTier: 'free',
  });

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) return;
      setProfile(p => ({ ...p, email: user.email ?? '' }));
      db(supabase)
        .from('profiles')
        .select('name, birth_date, birth_time, birth_city, subscription_tier')
        .eq('id', user.id)
        .single()
        .then(({ data }: { data: Record<string,string>|null }) => {
          if (data) {
            setProfile(p => ({
              ...p,
              name: data.name ?? '',
              birthDate: data.birth_date ?? '',
              birthTime: data.birth_time ?? '',
              birthCity: data.birth_city ?? '',
              subscriptionTier: data.subscription_tier ?? 'free',
            }));
          }
        });
    });
  }, []);

  const handleSaveProfile = async () => {
    setSaving(true);
    setSaveMsg('');
    const supabase = getSupabaseBrowser();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await db(supabase).from('profiles').update({ name: profile.name }).eq('id', user.id);
    setSaveMsg('Saved ✓');
    setSaving(false);
    setTimeout(() => setSaveMsg(''), 3000);
  };

  const handleSaveBirthData = async () => {
    setSaving(true);
    setSaveMsg('');
    const supabase = getSupabaseBrowser();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await db(supabase).from('profiles').update({
      birth_date: profile.birthDate || null,
      birth_time: profile.birthTime || null,
      birth_city: profile.birthCity || null,
    }).eq('id', user.id);
    setSaveMsg('Saved ✓');
    setSaving(false);
    setTimeout(() => setSaveMsg(''), 3000);
  };

  const openBillingPortal = async () => {
    setPortalLoading(true);
    const token = localStorage.getItem('oradao_token');
    if (!token) { setPortalLoading(false); return; }

    const res = await fetch('/api/stripe/portal', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    setPortalLoading(false);
  };

  return (
    <div className="min-h-screen bg-deep text-cream">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(196,152,40,0.1)] bg-[rgba(7,7,12,0.95)] backdrop-blur-sm px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="font-noto-sc text-gold text-xl">神諭之道</span>
        </Link>
        <Link href="/dashboard" className="text-[rgba(240,232,212,0.6)] hover:text-gold text-sm transition-colors">← Dashboard</Link>
      </nav>

      <div className="pt-20 max-w-2xl mx-auto px-6 py-16">
        <div className="mb-10">
          <div className="font-noto-sc text-jade text-xl mb-1">帳戶設定</div>
          <h1 className="font-cinzel text-cream text-2xl">Account Settings</h1>
        </div>

        <div className="space-y-6">
          {saveMsg && (
            <div className="border border-[rgba(61,139,111,0.4)] bg-[rgba(61,139,111,0.08)] rounded-sm p-3 text-jade text-sm text-center">
              {saveMsg}
            </div>
          )}

          <div className="oracle-card rounded-sm p-6">
            <div className="font-cinzel text-cream text-sm mb-1">Profile</div>
            <div className="text-jade text-xs mb-4 font-cinzel">
              {profile.subscriptionTier !== 'free' ? `${profile.subscriptionTier.charAt(0).toUpperCase() + profile.subscriptionTier.slice(1)} Member` : 'Free Account'}
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-[rgba(240,232,212,0.72)] text-xs mb-1 font-cinzel">NAME</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full bg-[rgba(196,152,40,0.05)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.55)] focus:outline-none focus:border-gold text-sm"
                />
              </div>
              <div>
                <label className="block text-[rgba(240,232,212,0.72)] text-xs mb-1 font-cinzel">EMAIL</label>
                <input
                  type="email"
                  value={profile.email}
                  disabled
                  className="w-full bg-[rgba(196,152,40,0.02)] border border-[rgba(196,152,40,0.1)] rounded-sm px-4 py-3 text-[rgba(240,232,212,0.65)] text-sm cursor-not-allowed"
                />
              </div>
              <button
                onClick={handleSaveProfile}
                disabled={saving}
                className="bg-gold text-deep px-6 py-2.5 font-cinzel text-sm hover:bg-[#d4a830] transition-all disabled:opacity-50"
              >
                Save Profile
              </button>
            </div>
          </div>

          <div className="oracle-card rounded-sm p-6">
            <div className="font-cinzel text-cream text-sm mb-2">Birth Data</div>
            <p className="text-[rgba(240,232,212,0.65)] text-xs mb-4">Used to calculate your Four Pillars and Western charts.</p>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-[rgba(240,232,212,0.72)] text-xs mb-1 font-cinzel">BIRTH DATE</label>
                <input
                  type="date"
                  value={profile.birthDate}
                  onChange={e => setProfile(p => ({ ...p, birthDate: e.target.value }))}
                  className="w-full bg-[rgba(196,152,40,0.05)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream focus:outline-none focus:border-gold text-sm [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="block text-[rgba(240,232,212,0.72)] text-xs mb-1 font-cinzel">BIRTH TIME</label>
                <input
                  type="time"
                  value={profile.birthTime}
                  onChange={e => setProfile(p => ({ ...p, birthTime: e.target.value }))}
                  className="w-full bg-[rgba(196,152,40,0.05)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream focus:outline-none focus:border-gold text-sm [color-scheme:dark]"
                />
              </div>
            </div>
            <input
              type="text"
              value={profile.birthCity}
              onChange={e => setProfile(p => ({ ...p, birthCity: e.target.value }))}
              placeholder="Birth city (e.g. New York, Singapore)"
              className="w-full bg-[rgba(196,152,40,0.05)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.55)] focus:outline-none focus:border-gold text-sm mb-4"
            />
            <button
              onClick={handleSaveBirthData}
              disabled={saving}
              className="bg-gold text-deep px-6 py-2.5 font-cinzel text-sm hover:bg-[#d4a830] transition-all disabled:opacity-50"
            >
              Update Birth Data
            </button>
          </div>

          <div className="oracle-card rounded-sm p-6">
            <div className="font-cinzel text-cream text-sm mb-2">Subscription</div>
            <div className="text-[rgba(240,232,212,0.72)] text-sm mb-4">Manage your subscription, update payment method, or cancel.</div>
            <button
              onClick={openBillingPortal}
              disabled={portalLoading}
              className="border border-[rgba(196,152,40,0.4)] text-gold px-6 py-2.5 font-cinzel text-sm hover:border-gold transition-all disabled:opacity-50"
            >
              {portalLoading ? 'Opening portal...' : 'Manage Billing →'}
            </button>
          </div>

          <div className="oracle-card rounded-sm p-6">
            <div className="font-cinzel text-cream text-sm mb-2">Sign Out</div>
            <button
              onClick={signOut}
              className="text-[rgba(240,232,212,0.72)] text-sm hover:text-cream transition-colors"
            >
              Sign out of OraDao
            </button>
          </div>
        </div>

        <p className="text-center text-[rgba(240,232,212,0.45)] text-xs mt-10">
          For entertainment and personal reflection purposes only
        </p>
      </div>
    </div>
  );
}
