'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function CompatibilityPage() {
  const [personA, setPersonA] = useState({ name: '', birthDate: '', birthTime: '' });
  const [personB, setPersonB] = useState({ name: '', birthDate: '', birthTime: '' });

  return (
    <div className="min-h-screen bg-deep text-cream">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(196,152,40,0.1)] bg-[rgba(7,7,12,0.95)] backdrop-blur-sm px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="font-noto-sc text-gold text-xl">神諭之道</span>
        </Link>
        <Link href="/dashboard" className="text-[rgba(240,232,212,0.6)] hover:text-gold text-sm transition-colors">← Dashboard</Link>
      </nav>

      <div className="pt-20 max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="font-noto-sc text-gold text-4xl mb-4">緣分分析</div>
          <h1 className="font-cinzel text-cream text-2xl mb-4">Compatibility Analysis</h1>
          <p className="text-[rgba(240,232,212,0.6)] leading-relaxed">
            The Oracle reads the energetic resonance between two souls through their combined Four Pillars and Western charts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {[
            { label: 'Person A', state: personA, setState: setPersonA, color: 'gold' },
            { label: 'Person B', state: personB, setState: setPersonB, color: 'jade' },
          ].map(({ label, state, setState, color }) => (
            <div key={label} className="oracle-card rounded-sm p-6">
              <div
                className="font-cinzel text-lg mb-6 text-center"
                style={{ color: color === 'gold' ? '#C49828' : '#3D8B6F' }}
              >
                {label}
              </div>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Name"
                  value={state.name}
                  onChange={e => setState(s => ({ ...s, name: e.target.value }))}
                  className="w-full bg-[rgba(196,152,40,0.05)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.55)] focus:outline-none focus:border-gold text-sm"
                />
                <input
                  type="date"
                  value={state.birthDate}
                  onChange={e => setState(s => ({ ...s, birthDate: e.target.value }))}
                  className="w-full bg-[rgba(196,152,40,0.05)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream focus:outline-none focus:border-gold text-sm [color-scheme:dark]"
                />
                <input
                  type="time"
                  value={state.birthTime}
                  onChange={e => setState(s => ({ ...s, birthTime: e.target.value }))}
                  className="w-full bg-[rgba(196,152,40,0.05)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream focus:outline-none focus:border-gold text-sm [color-scheme:dark]"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="oracle-card rounded-sm p-8 text-center border-[rgba(196,152,40,0.3)]">
          <div className="font-noto-sc text-gold text-3xl mb-3">緣分</div>
          <div className="font-cinzel text-cream text-lg mb-4">Compatibility Reading</div>
          <p className="text-[rgba(240,232,212,0.6)] text-sm mb-6 leading-relaxed">
            Compatibility analysis compares Day Branch resonance, elemental harmony, Da Yun alignment, and North Node complementarity.
            Available to Seeker tier and above.
          </p>
          <Link href="/pricing" className="inline-block bg-gold text-deep px-8 py-3 font-cinzel text-sm font-bold hover:bg-[#d4a830] transition-all">
            Unlock Compatibility Analysis →
          </Link>
        </div>

        <p className="text-center text-[rgba(240,232,212,0.45)] text-xs mt-8">
          For entertainment and personal reflection purposes only
        </p>
      </div>
    </div>
  );
}
