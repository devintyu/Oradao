'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface DailyFortune {
  fortune: string;
  ganzhi: { stem: string; branch: string; element: string };
}

const CELESTIAL_EVENTS = [
  { date: 'Apr 30', event: 'Mercury Direct', impact: 'Communication pathways reopen', element: 'Metal' },
  { date: 'May 7', event: 'Full Moon in Scorpio', impact: 'Deep transformation portal', element: 'Water' },
  { date: 'May 25', event: 'Jupiter enters Gemini', impact: '12-year expansion cycle begins', element: 'Wood' },
  { date: 'Jun 17', event: 'Saturn Retrograde', impact: 'Karmic review period initiates', element: 'Earth' },
];

export default function DashboardPage() {
  const [fortune, setFortune] = useState<DailyFortune | null>(null);
  const [fortuneLoading, setFortuneLoading] = useState(true);
  const [fortuneError, setFortuneError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('oradao_token');
    if (!token) {
      setFortuneLoading(false);
      setFortuneError('Sign in to access your daily fortune.');
      return;
    }

    fetch('/api/destiny/daily', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(r => r.json())
      .then(data => {
        if (data.fortune) setFortune(data);
        else setFortuneError(data.error ?? 'Subscribe to access daily fortune.');
        setFortuneLoading(false);
      })
      .catch(() => {
        setFortuneError('Could not load daily fortune.');
        setFortuneLoading(false);
      });
  }, []);

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-deep text-cream">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(196,152,40,0.1)] bg-[rgba(7,7,12,0.97)] backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="font-noto-sc text-gold text-xl">神諭之道</span>
            <span className="font-cinzel text-cream text-sm hidden sm:block">OraDao</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/reading/oracle" className="text-[rgba(240,232,212,0.7)] hover:text-gold text-sm transition-colors hidden md:block">Oracle Chat</Link>
            <Link href="/compatibility" className="text-[rgba(240,232,212,0.7)] hover:text-gold text-sm transition-colors hidden md:block">Compatibility</Link>
            <Link href="/account" className="oracle-card rounded-sm px-4 py-2 text-gold text-sm hover:border-gold transition-all font-cinzel">
              Account
            </Link>
          </div>
        </div>
      </nav>

      <div className="pt-20 max-w-7xl mx-auto px-6 py-12">
        {/* Welcome */}
        <div className="mb-10">
          <div className="font-noto-sc text-jade text-xl mb-1">儀表板</div>
          <h1 className="font-cinzel text-cream text-3xl mb-2">Your Destiny Dashboard</h1>
          <p className="text-[rgba(240,232,212,0.72)] text-sm">{today}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-8">

            {/* Daily Fortune */}
            <div className="oracle-card rounded-sm p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="font-noto-sc text-gold text-xl mb-1">今日運程</div>
                  <div className="font-cinzel text-cream text-lg">Today's Fortune</div>
                </div>
                {fortune?.ganzhi && (
                  <div className="text-center">
                    <div className="font-noto-sc text-gold text-2xl">{fortune.ganzhi.stem}{fortune.ganzhi.branch}</div>
                    <div className="text-jade text-xs">{fortune.ganzhi.element} Day</div>
                  </div>
                )}
              </div>

              {fortuneLoading && (
                <div className="flex items-center gap-3 text-[rgba(240,232,212,0.72)]">
                  <div className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                  <span className="text-sm italic">The Oracle is reading today's stars...</span>
                </div>
              )}

              {fortuneError && !fortuneLoading && (
                <div>
                  <p className="text-[rgba(240,232,212,0.72)] text-sm mb-4">{fortuneError}</p>
                  <Link href="/pricing" className="inline-block bg-gold text-deep px-6 py-3 font-cinzel text-sm hover:bg-[#d4a830] transition-all">
                    Subscribe for Daily Fortune →
                  </Link>
                </div>
              )}

              {fortune && !fortuneLoading && (
                <div className="text-[rgba(240,232,212,0.85)] text-sm leading-relaxed whitespace-pre-wrap">
                  {fortune.fortune}
                </div>
              )}
            </div>

            {/* Chart Summary */}
            <div className="oracle-card rounded-sm p-8">
              <div className="font-noto-sc text-jade text-lg mb-4">命盤摘要</div>
              <div className="font-cinzel text-cream text-lg mb-6">Your Chart Summary</div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Day Master', value: '—', chinese: '日主', note: 'Complete profile on sign-in' },
                  { label: 'Current Da Yun', value: '—', chinese: '大運', note: 'Ten-year fate cycle' },
                  { label: 'Sun Sign', value: '—', chinese: '太陽宮', note: 'Western solar sign' },
                  { label: 'Rising Sign', value: '—', chinese: '上升宮', note: 'Western ascendant' },
                ].map((item) => (
                  <div key={item.label} className="text-center p-4 bg-[rgba(196,152,40,0.03)] border border-[rgba(196,152,40,0.1)] rounded-sm">
                    <div className="font-noto-sc text-jade text-xs mb-1">{item.chinese}</div>
                    <div className="text-gold text-xl font-semibold mb-1">{item.value}</div>
                    <div className="text-cream text-xs">{item.label}</div>
                    <div className="text-[rgba(240,232,212,0.55)] text-xs mt-1">{item.note}</div>
                  </div>
                ))}
              </div>
              <div className="oracle-card rounded-sm p-4 border-[rgba(61,139,111,0.3)]">
                <div className="text-jade text-sm font-cinzel mb-2">Critical Window</div>
                <p className="text-[rgba(240,232,212,0.6)] text-sm">Sign in and complete your profile to reveal your critical 90-day opportunity window.</p>
              </div>
            </div>

            {/* Upcoming Celestial Events */}
            <div className="oracle-card rounded-sm p-8">
              <div className="font-noto-sc text-gold text-lg mb-4">天象預報</div>
              <div className="font-cinzel text-cream text-lg mb-6">Upcoming Celestial Events</div>
              <div className="space-y-4">
                {CELESTIAL_EVENTS.map((event) => (
                  <div key={event.event} className="flex items-center gap-4 p-4 bg-[rgba(196,152,40,0.03)] border border-[rgba(196,152,40,0.08)] rounded-sm hover:border-[rgba(196,152,40,0.2)] transition-all">
                    <div className="text-gold font-cinzel text-sm w-16 shrink-0">{event.date}</div>
                    <div className="flex-1">
                      <div className="text-cream text-sm font-semibold mb-1">{event.event}</div>
                      <div className="text-[rgba(240,232,212,0.72)] text-xs">{event.impact}</div>
                    </div>
                    <div
                      className="text-xs font-cinzel px-2 py-1 rounded-sm"
                      style={{
                        color: event.element === 'Wood' ? '#3D8B6F' :
                          event.element === 'Fire' ? '#C25A2A' :
                            event.element === 'Earth' ? '#C49828' :
                              event.element === 'Metal' ? '#A8A8B0' : '#2A5A8B',
                        backgroundColor: 'rgba(196,152,40,0.05)',
                        border: '1px solid rgba(196,152,40,0.1)',
                      }}
                    >
                      {event.element}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            {/* Quick Oracle */}
            <div className="oracle-card rounded-sm p-6 border-gold">
              <div className="font-noto-sc text-gold text-xl mb-2 text-center">神諭</div>
              <div className="font-cinzel text-cream text-lg text-center mb-4">Oracle Chat</div>
              <p className="text-[rgba(240,232,212,0.6)] text-sm text-center mb-6 leading-relaxed">
                Ask the Oracle anything. It holds your complete chart in awareness and answers in real time.
              </p>
              <Link
                href="/reading/oracle"
                className="block text-center bg-gold text-deep py-3 font-cinzel text-sm font-bold hover:bg-[#d4a830] transition-all"
              >
                Consult the Oracle →
              </Link>
            </div>

            {/* Report History */}
            <div className="oracle-card rounded-sm p-6">
              <div className="font-cinzel text-cream text-sm mb-4">Report History</div>
              <div className="text-center py-6">
                <div className="text-[rgba(240,232,212,0.55)] text-sm">No reports yet</div>
                <Link href="/reading/free" className="inline-block mt-3 text-gold text-sm hover:underline">
                  Get your free reading →
                </Link>
              </div>
            </div>

            {/* Compatibility */}
            <div className="oracle-card rounded-sm p-6">
              <div className="font-noto-sc text-jade text-lg mb-2 text-center">緣分</div>
              <div className="font-cinzel text-cream text-sm mb-4 text-center">Compatibility Analysis</div>
              <p className="text-[rgba(240,232,212,0.72)] text-xs text-center mb-4 leading-relaxed">
                Compare Day Masters and Zi Wei charts with a partner, friend, or business associate.
              </p>
              <Link
                href="/compatibility"
                className="block text-center border border-[rgba(196,152,40,0.3)] text-gold py-2 text-sm font-cinzel hover:border-gold transition-all"
              >
                Open Compatibility →
              </Link>
            </div>

            {/* Upgrade Banner */}
            <div className="oracle-card rounded-sm p-6 bg-[radial-gradient(ellipse_at_center,rgba(196,152,40,0.07),transparent)]">
              <div className="font-cinzel text-cream text-sm mb-3">Unlock Full Intelligence</div>
              <ul className="space-y-2 text-[rgba(240,232,212,0.6)] text-xs mb-5">
                <li className="flex items-center gap-2"><span className="text-jade">◆</span> Daily Fortune readings</li>
                <li className="flex items-center gap-2"><span className="text-jade">◆</span> Oracle Chat access</li>
                <li className="flex items-center gap-2"><span className="text-jade">◆</span> Complete 12-section report</li>
                <li className="flex items-center gap-2"><span className="text-jade">◆</span> Annual intelligence</li>
              </ul>
              <Link
                href="/pricing"
                className="block text-center bg-gold text-deep py-2.5 text-xs font-cinzel font-bold hover:bg-[#d4a830] transition-all"
              >
                View Membership Plans →
              </Link>
            </div>

            <p className="text-center text-[rgba(240,232,212,0.45)] text-xs">
              For entertainment and personal reflection purposes only
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
