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

            {/* Life Phase Map */}
            <div className="oracle-card rounded-sm p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="font-noto-sc text-jade text-lg mb-1">大運時間軸</div>
                  <div className="font-cinzel text-cream text-lg">Life Phase Map</div>
                </div>
                <div className="text-[rgba(240,232,212,0.5)] text-xs font-cinzel">10-Year Cycles</div>
              </div>
              <div className="relative">
                <div className="flex items-center gap-1 mb-4 overflow-x-auto pb-2">
                  {[
                    { age: '0-9', element: 'Wood', label: '甲寅', active: false },
                    { age: '10-19', element: 'Fire', label: '丙辰', active: false },
                    { age: '20-29', element: 'Earth', label: '戊午', active: false },
                    { age: '30-39', element: 'Metal', label: '庚申', active: true },
                    { age: '40-49', element: 'Water', label: '壬戌', active: false },
                    { age: '50-59', element: 'Wood', label: '甲子', active: false },
                  ].map((phase) => (
                    <div
                      key={phase.age}
                      className={`flex-1 min-w-[70px] p-3 rounded-sm text-center transition-all ${
                        phase.active
                          ? 'border-2 border-gold bg-[rgba(196,152,40,0.1)] shadow-[0_0_15px_rgba(196,152,40,0.15)]'
                          : 'border border-[rgba(196,152,40,0.1)] bg-[rgba(196,152,40,0.02)]'
                      }`}
                    >
                      <div className={`font-noto-sc text-sm mb-1 ${phase.active ? 'text-gold' : 'text-[rgba(240,232,212,0.5)]'}`}>
                        {phase.label}
                      </div>
                      <div className={`text-xs ${phase.active ? 'text-cream' : 'text-[rgba(240,232,212,0.4)]'}`}>
                        {phase.age}
                      </div>
                      <div className={`text-xs mt-1 ${phase.active ? 'text-jade' : 'text-[rgba(240,232,212,0.3)]'}`}>
                        {phase.element}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[rgba(240,232,212,0.5)] text-xs italic">
                  Sign in with your birth data to reveal your actual Da Yun timeline and current phase.
                </p>
              </div>
            </div>

            {/* Timing Indicator */}
            <div className="oracle-card rounded-sm p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="font-noto-sc text-gold text-lg mb-1">時機指標</div>
                  <div className="font-cinzel text-cream text-lg">Current Timing</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-jade animate-pulse" />
                  <span className="text-jade text-xs font-cinzel">ACTIVE</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-[rgba(61,139,111,0.06)] border border-[rgba(61,139,111,0.15)] rounded-sm text-center">
                  <div className="text-jade text-xs uppercase tracking-wider mb-2">Today</div>
                  <div className="font-noto-sc text-cream text-lg mb-1">木</div>
                  <div className="text-[rgba(240,232,212,0.6)] text-xs">Wood Energy</div>
                  <div className="text-jade text-xs mt-2">Growth & Initiation</div>
                </div>
                <div className="p-4 bg-[rgba(196,152,40,0.04)] border border-[rgba(196,152,40,0.12)] rounded-sm text-center">
                  <div className="text-gold text-xs uppercase tracking-wider mb-2">This Month</div>
                  <div className="font-noto-sc text-cream text-lg mb-1">火</div>
                  <div className="text-[rgba(240,232,212,0.6)] text-xs">Fire Energy</div>
                  <div className="text-gold text-xs mt-2">Visibility & Action</div>
                </div>
                <div className="p-4 bg-[rgba(196,152,40,0.03)] border border-[rgba(196,152,40,0.08)] rounded-sm text-center">
                  <div className="text-[rgba(240,232,212,0.5)] text-xs uppercase tracking-wider mb-2">This Year</div>
                  <div className="font-noto-sc text-cream text-lg mb-1">土</div>
                  <div className="text-[rgba(240,232,212,0.6)] text-xs">Earth Energy</div>
                  <div className="text-[rgba(240,232,212,0.5)] text-xs mt-2">Foundation & Stability</div>
                </div>
              </div>
              <div className="bg-[rgba(196,152,40,0.04)] border border-[rgba(196,152,40,0.1)] rounded-sm p-4">
                <div className="text-gold text-xs font-cinzel mb-2">Today&apos;s Guidance</div>
                <p className="text-[rgba(240,232,212,0.7)] text-sm leading-relaxed">
                  Wood energy supports new beginnings and forward movement. If your Day Master is Fire — this energy feeds you directly. Ideal for launching, pitching, or starting fresh conversations.
                </p>
              </div>
            </div>

            {/* Pattern Intelligence */}
            <div className="oracle-card rounded-sm p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="font-noto-sc text-jade text-lg mb-1">模式智慧</div>
                  <div className="font-cinzel text-cream text-lg">Pattern Intelligence</div>
                </div>
                <Link href="/pattern-destiny" className="text-gold text-xs hover:underline font-cinzel">
                  Learn More →
                </Link>
              </div>
              <div className="space-y-4">
                {[
                  { pattern: 'Shadow Pattern', element: 'Water', desc: 'Dissolution tendency — escapism or avoidance during stress', status: 'Active this month', statusColor: 'text-gold' },
                  { pattern: 'Manifestation Window', element: 'Wood', desc: 'Growth intentions supported — ideal for career expansion', status: 'Open now', statusColor: 'text-jade' },
                  { pattern: 'Energy Center', element: 'Fire', desc: 'Solar Plexus activation — confidence and visibility boosted', status: 'Strengthening', statusColor: 'text-jade' },
                ].map((item) => (
                  <div key={item.pattern} className="flex items-start gap-4 p-4 bg-[rgba(196,152,40,0.03)] border border-[rgba(196,152,40,0.08)] rounded-sm">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[rgba(196,152,40,0.08)] border border-[rgba(196,152,40,0.15)] flex items-center justify-center">
                      <span className="font-noto-sc text-gold text-xs">{item.element === 'Water' ? '水' : item.element === 'Wood' ? '木' : '火'}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-cream text-sm font-semibold">{item.pattern}</span>
                        <span className={`text-xs ${item.statusColor}`}>{item.status}</span>
                      </div>
                      <p className="text-[rgba(240,232,212,0.6)] text-xs">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[rgba(240,232,212,0.4)] text-xs mt-4 italic">
                Complete your profile to unlock personalized pattern analysis based on your chart.
              </p>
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
