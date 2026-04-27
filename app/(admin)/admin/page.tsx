'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

const TIERS = ['free', 'seeker', 'initiate', 'oracle'] as const;
type Tier = typeof TIERS[number];

const TIER_COLORS: Record<Tier, string> = {
  free: 'rgba(240,232,212,0.4)',
  seeker: '#3D8B6F',
  initiate: '#C49828',
  oracle: '#C25A2A',
};

const TIER_LABELS: Record<Tier, string> = {
  free: 'Free',
  seeker: 'Seeker $19',
  initiate: 'Initiate $39',
  oracle: 'Oracle $79',
};

interface UserRow {
  id: string;
  email: string;
  name: string;
  subscription_tier: Tier;
  subscription_status: string;
  report_purchased: boolean;
  oracle_messages_this_month: number;
  created_at: string;
}

interface Lead {
  id: string;
  name: string;
  email: string;
  focus_area: string;
  created_at: string;
}

interface Stats {
  totalUsers: number;
  totalLeads: number;
  totalReadings: number;
  byTier: Record<Tier, number>;
  reportsOwned: number;
}

export default function AdminPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [users, setUsers] = useState<UserRow[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<'users' | 'leads'>('users');
  const [updating, setUpdating] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const fetchData = useCallback(async () => {
    const token = localStorage.getItem('oradao_token');
    if (!token) { setError('Not signed in.'); setLoading(false); return; }

    const res = await fetch('/api/admin/stats', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();

    if (!res.ok) { setError(data.error ?? 'Access denied.'); setLoading(false); return; }

    setStats(data.stats);
    setUsers(data.users);
    setLeads(data.leads);
    setLoading(false);
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const updateUser = async (userId: string, tier: Tier, reportPurchased: boolean) => {
    setUpdating(userId);
    const token = localStorage.getItem('oradao_token');
    const res = await fetch('/api/admin/stats', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ userId, tier, reportPurchased }),
    });
    const data = await res.json();
    if (data.success) {
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, subscription_tier: tier, report_purchased: reportPurchased } : u));
    }
    setUpdating(null);
  };

  const filteredUsers = users.filter(u =>
    u.email?.toLowerCase().includes(search.toLowerCase()) ||
    u.name?.toLowerCase().includes(search.toLowerCase())
  );
  const filteredLeads = leads.filter(l =>
    l.email?.toLowerCase().includes(search.toLowerCase()) ||
    l.name?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return (
    <div className="min-h-screen bg-deep flex items-center justify-center">
      <div className="font-noto-sc text-gold text-4xl animate-pulse">神諭之道</div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-deep flex items-center justify-center text-center px-6">
      <div>
        <div className="font-noto-sc text-gold text-3xl mb-4">神諭之道</div>
        <p className="text-[rgba(240,232,212,0.7)] mb-4">{error}</p>
        <Link href="/" className="text-gold hover:underline text-sm">← Home</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-deep text-cream">
      {/* Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(196,152,40,0.15)] bg-[rgba(7,7,12,0.97)] backdrop-blur-sm px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-noto-sc text-gold text-xl">神諭之道</span>
          <span className="text-[rgba(196,152,40,0.4)]">|</span>
          <span className="font-cinzel text-cream text-sm">Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={fetchData} className="text-jade text-sm hover:text-gold transition-colors font-cinzel">
            ↻ Refresh
          </button>
          <Link href="/dashboard" className="text-[rgba(240,232,212,0.6)] hover:text-gold text-sm transition-colors">
            Dashboard →
          </Link>
        </div>
      </nav>

      <div className="pt-20 max-w-7xl mx-auto px-6 py-10">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">
          {[
            { label: 'Total Users', value: stats?.totalUsers ?? 0, color: '#C49828' },
            { label: 'Free', value: stats?.byTier.free ?? 0, color: 'rgba(240,232,212,0.5)' },
            { label: 'Seeker', value: stats?.byTier.seeker ?? 0, color: '#3D8B6F' },
            { label: 'Initiate', value: stats?.byTier.initiate ?? 0, color: '#C49828' },
            { label: 'Oracle', value: stats?.byTier.oracle ?? 0, color: '#C25A2A' },
          ].map(s => (
            <div key={s.label} className="oracle-card rounded-sm p-5 text-center">
              <div className="text-3xl font-bold mb-1" style={{ color: s.color }}>{s.value}</div>
              <div className="text-[rgba(240,232,212,0.6)] text-xs font-cinzel">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {[
            { label: 'Total Leads', value: stats?.totalLeads ?? 0, sub: 'Free reading signups' },
            { label: 'Reports Owned', value: stats?.reportsOwned ?? 0, sub: 'One-time purchases' },
            { label: 'Total Readings', value: stats?.totalReadings ?? 0, sub: 'Full reports generated' },
          ].map(s => (
            <div key={s.label} className="oracle-card rounded-sm p-5 flex items-center gap-4">
              <div className="text-4xl font-bold text-gold">{s.value}</div>
              <div>
                <div className="text-cream font-cinzel text-sm">{s.label}</div>
                <div className="text-[rgba(240,232,212,0.55)] text-xs">{s.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Search + Tabs */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
          <div className="flex gap-1">
            {(['users', 'leads'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-5 py-2 font-cinzel text-sm transition-all rounded-sm ${
                  tab === t ? 'bg-gold text-deep' : 'border border-[rgba(196,152,40,0.3)] text-gold hover:border-gold'
                }`}
              >
                {t === 'users' ? `Members (${users.length})` : `Leads (${leads.length})`}
              </button>
            ))}
          </div>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-[rgba(196,152,40,0.05)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-2 text-cream placeholder-[rgba(240,232,212,0.4)] focus:outline-none focus:border-gold text-sm w-full sm:w-64"
          />
        </div>

        {/* Members Table */}
        {tab === 'users' && (
          <div className="oracle-card rounded-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(196,152,40,0.15)]">
                  {['Name', 'Email', 'Tier', 'Report', 'Oracle Msgs', 'Joined', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-[rgba(240,232,212,0.55)] font-cinzel text-xs">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u, i) => (
                  <tr key={u.id} className={`border-b border-[rgba(196,152,40,0.08)] hover:bg-[rgba(196,152,40,0.03)] transition-colors ${i % 2 === 0 ? '' : 'bg-[rgba(196,152,40,0.02)]'}`}>
                    <td className="px-4 py-3 text-cream font-medium">{u.name || '—'}</td>
                    <td className="px-4 py-3 text-[rgba(240,232,212,0.75)]">{u.email}</td>
                    <td className="px-4 py-3">
                      <span
                        className="px-2 py-0.5 rounded-sm text-xs font-cinzel font-bold"
                        style={{
                          color: TIER_COLORS[u.subscription_tier] || '#C49828',
                          border: `1px solid ${TIER_COLORS[u.subscription_tier] || '#C49828'}`,
                          opacity: 0.9,
                        }}
                      >
                        {u.subscription_tier?.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={u.report_purchased ? 'text-jade' : 'text-[rgba(240,232,212,0.4)]'}>
                        {u.report_purchased ? '✓ Yes' : '—'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[rgba(240,232,212,0.6)]">{u.oracle_messages_this_month ?? 0}</td>
                    <td className="px-4 py-3 text-[rgba(240,232,212,0.55)]">{u.created_at?.slice(0, 10)}</td>
                    <td className="px-4 py-3">
                      <select
                        disabled={updating === u.id}
                        value={u.subscription_tier}
                        onChange={e => updateUser(u.id, e.target.value as Tier, u.report_purchased)}
                        className="bg-[rgba(196,152,40,0.08)] border border-[rgba(196,152,40,0.25)] text-gold text-xs px-2 py-1 rounded-sm focus:outline-none focus:border-gold cursor-pointer disabled:opacity-50"
                      >
                        {TIERS.map(t => (
                          <option key={t} value={t} className="bg-[#07070C]">{TIER_LABELS[t]}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
                {filteredUsers.length === 0 && (
                  <tr><td colSpan={7} className="px-4 py-8 text-center text-[rgba(240,232,212,0.4)]">No users found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Leads Table */}
        {tab === 'leads' && (
          <div className="oracle-card rounded-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(196,152,40,0.15)]">
                  {['Name', 'Email', 'Focus Area', 'Date'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-[rgba(240,232,212,0.55)] font-cinzel text-xs">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((l, i) => (
                  <tr key={l.id} className={`border-b border-[rgba(196,152,40,0.08)] hover:bg-[rgba(196,152,40,0.03)] transition-colors ${i % 2 === 0 ? '' : 'bg-[rgba(196,152,40,0.02)]'}`}>
                    <td className="px-4 py-3 text-cream font-medium">{l.name || '—'}</td>
                    <td className="px-4 py-3 text-[rgba(240,232,212,0.75)]">{l.email}</td>
                    <td className="px-4 py-3">
                      <span className="text-jade text-xs font-cinzel">{l.focus_area || '—'}</span>
                    </td>
                    <td className="px-4 py-3 text-[rgba(240,232,212,0.55)]">{l.created_at?.slice(0, 10)}</td>
                  </tr>
                ))}
                {filteredLeads.length === 0 && (
                  <tr><td colSpan={4} className="px-4 py-8 text-center text-[rgba(240,232,212,0.4)]">No leads found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        <p className="text-center text-[rgba(240,232,212,0.3)] text-xs mt-8">
          Admin access restricted to authorized users only
        </p>
      </div>
    </div>
  );
}
