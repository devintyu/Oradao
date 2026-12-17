'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';

const FOCUS_AREAS = ['Wealth', 'Love', 'Career', 'Health', 'Purpose', 'Family'];

const LOADING_STEPS = [
  'Mapping your Four Pillars of Destiny...',
  'Calculating Wu Xing elemental balance...',
  'Identifying your shadow patterns...',
  'Cross-referencing Western natal chart...',
  'Reading your Da Yun life phase...',
  'Detecting manifestation windows...',
  'Mapping energy centers to elements...',
  'The Oracle is synthesizing 17 systems...',
];

type Step = 1 | 2 | 3;

interface ReadingResult {
  reading: string;
  partialProfile: {
    dayMaster: { stem: string; element: string; strength: string };
    wuXingBalance: { wood: number; fire: number; earth: number; metal: number; water: number };
    currentDaYun: { stem: string; branch: string; element: string; startAge: number; endAge: number; endYear: number; theme: string } | null;
    sunSign: string;
    risingSign: string;
  };
  lockedSections: { id: string; title: string; preview: string }[];
}

const ELEMENT_COLORS: Record<string, string> = {
  Wood: '#3D8B6F',
  Fire: '#C25A2A',
  Earth: '#C49828',
  Metal: '#A8A8B0',
  Water: '#2A5A8B',
};

function WuXingWheel({ balance }: { balance: Record<string, number> }) {
  const elements = [
    { name: 'Wood', value: balance.wood, color: '#3D8B6F', chinese: '木', angle: -90 },
    { name: 'Fire', value: balance.fire, color: '#C25A2A', chinese: '火', angle: -18 },
    { name: 'Earth', value: balance.earth, color: '#C49828', chinese: '土', angle: 54 },
    { name: 'Metal', value: balance.metal, color: '#A8A8B0', chinese: '金', angle: 126 },
    { name: 'Water', value: balance.water, color: '#2A5A8B', chinese: '水', angle: 198 },
  ];

  return (
    <div className="relative w-48 h-48 mx-auto">
      {elements.map(({ name, value, color, chinese, angle }) => {
        const rad = (angle * Math.PI) / 180;
        const r = 56;
        const x = 50 + r * Math.cos(rad);
        const y = 50 + r * Math.sin(rad);
        const size = Math.max(20, Math.min(40, value * 0.5));
        return (
          <div
            key={name}
            className="absolute flex flex-col items-center transition-all duration-700"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: 'translate(-50%,-50%)',
            }}
          >
            <div
              className="rounded-full flex items-center justify-center font-noto-sc text-sm font-bold"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: color,
                color: '#07070C',
                opacity: value > 0 ? 1 : 0.2,
              }}
            >
              {chinese}
            </div>
            <div className="text-[rgba(240,232,212,0.6)] text-xs mt-1">{value}%</div>
          </div>
        );
      })}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-gold text-xs font-cinzel text-center">
          <div>五行</div>
          <div className="text-[rgba(240,232,212,0.72)]">Wu Xing</div>
        </div>
      </div>
    </div>
  );
}

export default function FreeReadingPage() {
  const [step, setStep] = useState<Step>(1);
  const [loadingText, setLoadingText] = useState(0);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ReadingResult | null>(null);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    birthDate: '',
    birthTime: '',
    birthCity: '',
    email: '',
    focusArea: '',
  });

  const handleSubmit = useCallback(async () => {
    setStep(2);
    setProgress(0);
    setError('');

    // Animate loading
    const textTimer = setInterval(() => setLoadingText(i => (i + 1) % LOADING_STEPS.length), 2000);
    const progressTimer = setInterval(() => setProgress(p => Math.min(p + 1, 90)), 100);

    try {
      const res = await fetch('/api/destiny/free-reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      clearInterval(textTimer);
      clearInterval(progressTimer);

      if (!res.ok) {
        setError(data.error ?? 'The Oracle channels are disrupted. Please try again.');
        setStep(1);
        return;
      }

      setProgress(100);
      setTimeout(() => {
        setResult(data);
        setStep(3);
      }, 500);
    } catch {
      clearInterval(textTimer);
      clearInterval(progressTimer);
      setError('The Oracle channels are disrupted. Please try again.');
      setStep(1);
    }
  }, [form]);

  const isFormValid = form.name && form.birthDate && form.birthTime && form.email;

  return (
    <div className="min-h-screen bg-deep text-cream">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(196,152,40,0.1)] bg-[rgba(7,7,12,0.95)] backdrop-blur-sm px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="font-noto-sc text-gold text-xl">神諭之道</span>
          <span className="font-cinzel text-cream text-sm hidden sm:block">OraDao</span>
        </Link>
        <div className="flex gap-3">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`w-2 h-2 rounded-full transition-all ${step >= s ? 'bg-gold' : 'bg-[rgba(196,152,40,0.2)]'}`}
            />
          ))}
        </div>
      </nav>

      <div className="pt-20">
        {/* STEP 1: FORM */}
        {step === 1 && (
          <div className="max-w-2xl mx-auto px-6 py-16">
            <div className="text-center mb-12">
              <div className="font-noto-sc text-jade text-3xl mb-4">求道者的數據</div>
              <h1 className="font-cinzel text-cream text-2xl md:text-3xl mb-4">Your Life Navigation Starts Here</h1>
              <p className="text-[rgba(240,232,212,0.6)] leading-relaxed mb-3">
                One birth moment. 17 wisdom systems analyzed simultaneously — Ba Zi, Western astrology,
                Five Elements, shadow patterns, energy centers, and timing intelligence.
              </p>
              <p className="text-[rgba(240,232,212,0.45)] text-sm leading-relaxed">
                The Oracle reveals your dominant element, current life phase, active patterns, and the single most important
                action for your next 90 days. No account or card required.
              </p>
            </div>

            {error && (
              <div className="oracle-card border-[rgba(194,90,42,0.4)] rounded-sm p-4 mb-6 text-[#C25A2A] text-sm text-center">
                {error}
              </div>
            )}

            <div className="space-y-6">
              <div>
                <label className="block text-[rgba(240,232,212,0.7)] text-sm font-cinzel mb-2">Your Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="As the Oracle will address you"
                  className="w-full bg-[rgba(196,152,40,0.05)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.55)] focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[rgba(240,232,212,0.7)] text-sm font-cinzel mb-2">Birth Date</label>
                  <input
                    type="date"
                    value={form.birthDate}
                    onChange={e => setForm(f => ({ ...f, birthDate: e.target.value }))}
                    className="w-full bg-[rgba(196,152,40,0.05)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream focus:outline-none focus:border-gold transition-colors [color-scheme:dark]"
                  />
                </div>
                <div>
                  <label className="block text-[rgba(240,232,212,0.7)] text-sm font-cinzel mb-2">
                    Birth Time
                    <span
                      className="ml-2 text-jade text-xs cursor-help"
                      title="Precision unlocks your Hour Pillar (時柱) — the most personal of the Four Pillars, governing your hidden talents and inner self."
                    >
                      ⓘ
                    </span>
                  </label>
                  <input
                    type="time"
                    value={form.birthTime}
                    onChange={e => setForm(f => ({ ...f, birthTime: e.target.value }))}
                    className="w-full bg-[rgba(196,152,40,0.05)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream focus:outline-none focus:border-gold transition-colors [color-scheme:dark]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[rgba(240,232,212,0.7)] text-sm font-cinzel mb-2">Birth City</label>
                <input
                  type="text"
                  value={form.birthCity}
                  onChange={e => setForm(f => ({ ...f, birthCity: e.target.value }))}
                  placeholder="City of birth (for Rising Sign accuracy)"
                  className="w-full bg-[rgba(196,152,40,0.05)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.55)] focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              <div>
                <label className="block text-[rgba(240,232,212,0.7)] text-sm font-cinzel mb-2">Your Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="The Oracle will send your reading here"
                  className="w-full bg-[rgba(196,152,40,0.05)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.55)] focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              <div>
                <label className="block text-[rgba(240,232,212,0.7)] text-sm font-cinzel mb-3">Focus Area</label>
                <div className="grid grid-cols-3 gap-3">
                  {FOCUS_AREAS.map((area) => (
                    <button
                      key={area}
                      type="button"
                      onClick={() => setForm(f => ({ ...f, focusArea: area }))}
                      className={`py-2 text-sm font-cinzel border transition-all rounded-sm ${
                        form.focusArea === area
                          ? 'bg-gold text-deep border-gold'
                          : 'border-[rgba(196,152,40,0.3)] text-[rgba(240,232,212,0.7)] hover:border-gold hover:text-gold'
                      }`}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={!isFormValid}
                className={`w-full py-4 font-cinzel text-lg font-bold transition-all duration-300 ${
                  isFormValid
                    ? 'bg-gold text-deep hover:bg-[#d4a830] hover:scale-[1.01]'
                    : 'bg-[rgba(196,152,40,0.2)] text-[rgba(240,232,212,0.55)] cursor-not-allowed'
                }`}
              >
                The Oracle Awaits →
              </button>

              <p className="text-center text-[rgba(240,232,212,0.55)] text-xs">
                No account or card required · Free reading (3 per IP/24h) · For entertainment purposes only
              </p>
            </div>
          </div>
        )}

        {/* STEP 2: LOADING */}
        {step === 2 && (
          <div className="min-h-[80vh] flex flex-col items-center justify-center px-6">
            <div className="text-center max-w-md">
              <div className="font-noto-sc text-gold text-5xl mb-8 animate-pulse-gold">神諭之道</div>
              <div className="text-cream text-xl mb-3 italic min-h-[2rem] transition-all duration-700">
                {LOADING_STEPS[loadingText]}
              </div>
              <div className="text-[rgba(240,232,212,0.72)] text-sm mb-10">Consulting both traditions for {form.name}...</div>
              <div className="w-full h-1 bg-[rgba(196,152,40,0.1)] rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-gradient-to-r from-jade to-gold transition-all duration-100 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="text-[rgba(240,232,212,0.65)] text-sm">{progress}%</div>
            </div>
          </div>
        )}

        {/* STEP 3: REVEAL */}
        {step === 3 && result && (
          <div className="max-w-4xl mx-auto px-6 py-16">
            <div className="text-center mb-12">
              <div className="font-noto-sc text-gold text-3xl mb-3">神諭已降</div>
              <h1 className="font-cinzel text-cream text-2xl mb-2">The Oracle Has Spoken, {form.name}</h1>
              <p className="text-[rgba(240,232,212,0.72)] text-sm">For entertainment and personal reflection purposes only</p>
            </div>

            {/* Chart Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {/* Day Master */}
              <div className="oracle-card rounded-sm p-6 text-center">
                <div className="text-[rgba(240,232,212,0.72)] text-xs font-cinzel mb-3">DAY MASTER 日主</div>
                <div
                  className="text-6xl font-noto-sc font-bold mb-2"
                  style={{ color: ELEMENT_COLORS[result.partialProfile.dayMaster.element] ?? '#C49828' }}
                >
                  {result.partialProfile.dayMaster.stem}
                </div>
                <div className="text-cream text-lg">{result.partialProfile.dayMaster.element}</div>
                <div className="text-jade text-sm capitalize">{result.partialProfile.dayMaster.strength}</div>
              </div>

              {/* Wu Xing */}
              <div className="oracle-card rounded-sm p-6">
                <div className="text-[rgba(240,232,212,0.72)] text-xs font-cinzel mb-4 text-center">五行 WU XING BALANCE</div>
                <WuXingWheel balance={result.partialProfile.wuXingBalance} />
              </div>

              {/* Current Da Yun */}
              <div className="oracle-card rounded-sm p-6 text-center">
                <div className="text-[rgba(240,232,212,0.72)] text-xs font-cinzel mb-3">CURRENT DA YUN 大運</div>
                {result.partialProfile.currentDaYun ? (
                  <>
                    <div className="text-gold font-noto-sc text-4xl mb-2">
                      {result.partialProfile.currentDaYun.stem}{result.partialProfile.currentDaYun.branch}
                    </div>
                    <div className="text-cream">{result.partialProfile.currentDaYun.element} Cycle</div>
                    <div className="text-[rgba(240,232,212,0.72)] text-xs mt-2">
                      Until {result.partialProfile.currentDaYun.endYear}
                    </div>
                  </>
                ) : (
                  <div className="text-[rgba(240,232,212,0.72)]">Initiating</div>
                )}
              </div>
            </div>

            {/* Free Reading */}
            <div className="oracle-card rounded-sm p-8 mb-8">
              <div className="text-center mb-6">
                <div className="font-noto-sc text-gold text-2xl mb-2">神諭傳訊</div>
                <div className="font-cinzel text-cream text-lg">The Oracle&apos;s Message</div>
              </div>
              <div className="text-[rgba(240,232,212,0.85)] leading-relaxed text-base whitespace-pre-wrap">
                {result.reading}
              </div>
            </div>

            {/* Life Phase & Pattern Intelligence */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Life Phase */}
              <div className="oracle-card rounded-sm p-6">
                <div className="text-jade text-xs font-cinzel tracking-wider uppercase mb-3">Current Life Phase</div>
                <div className="font-noto-sc text-gold text-2xl mb-2">
                  {result.partialProfile.currentDaYun
                    ? `${result.partialProfile.currentDaYun.stem}${result.partialProfile.currentDaYun.branch}`
                    : '—'}
                </div>
                <div className="text-cream text-sm mb-3">
                  {result.partialProfile.currentDaYun
                    ? `${result.partialProfile.currentDaYun.element} Phase — ${result.partialProfile.currentDaYun.theme}`
                    : 'Complete profile for phase analysis'}
                </div>
                <p className="text-[rgba(240,232,212,0.6)] text-xs leading-relaxed">
                  Your 10-year Da Yun cycle determines what category of manifestation is supported right now and which shadow patterns are most active.
                </p>
              </div>

              {/* Pattern Snapshot */}
              <div className="oracle-card rounded-sm p-6">
                <div className="text-jade text-xs font-cinzel tracking-wider uppercase mb-3">Pattern Snapshot</div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[rgba(156,120,200,0.15)] border border-[rgba(156,120,200,0.3)] flex items-center justify-center text-xs">🪞</div>
                    <div>
                      <div className="text-cream text-sm">Shadow Pattern</div>
                      <div className="text-[rgba(240,232,212,0.5)] text-xs">Linked to your {result.partialProfile.dayMaster.element} Day Master</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[rgba(196,152,40,0.1)] border border-[rgba(196,152,40,0.25)] flex items-center justify-center text-xs">✦</div>
                    <div>
                      <div className="text-cream text-sm">Manifestation Window</div>
                      <div className="text-[rgba(240,232,212,0.5)] text-xs">Timing based on current annual pillar</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[rgba(61,139,111,0.12)] border border-[rgba(61,139,111,0.25)] flex items-center justify-center text-xs">◉</div>
                    <div>
                      <div className="text-cream text-sm">Energy Center Focus</div>
                      <div className="text-[rgba(240,232,212,0.5)] text-xs">Chakra linked to weakest element</div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-[rgba(196,152,40,0.1)]">
                  <p className="text-gold text-xs italic">Full pattern analysis available in complete report</p>
                </div>
              </div>
            </div>

            {/* Locked Sections */}
            <div className="mb-8">
              <div className="text-center mb-6">
                <div className="font-cinzel text-cream text-xl mb-2">Your Complete Report Awaits</div>
                <p className="text-[rgba(240,232,212,0.6)] text-sm">The Oracle sees much more — unlock the full revelation</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.lockedSections.map((section) => (
                  <div key={section.id} className="oracle-card rounded-sm p-5 relative overflow-hidden">
                    <div className="flex justify-between items-start mb-3">
                      <div className="font-cinzel text-cream text-sm">{section.title}</div>
                      <span className="text-gold text-lg">🔒</span>
                    </div>
                    <div className="blur-locked text-[rgba(240,232,212,0.72)] text-sm leading-relaxed">
                      {section.preview} The Oracle has prepared detailed intelligence on this aspect of your chart, including specific timing windows and actionable protocols...
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Unlock CTAs */}
            <div className="oracle-card rounded-sm p-8 text-center border-gold shadow-[0_0_40px_rgba(196,152,40,0.2)]">
              <div className="font-noto-sc text-gold text-3xl mb-3">解鎖完整報告</div>
              <div className="font-cinzel text-cream text-xl mb-4">Unlock Complete Report</div>
              <p className="text-[rgba(240,232,212,0.7)] mb-8 max-w-lg mx-auto leading-relaxed">
                12 sections of complete destiny intelligence. Your Wealth Gate, Relationship Code, Career Blueprint, Da Yun Timeline, 2025–2027 Intelligence, and your personalized Power Activation Protocol.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/pricing"
                  className="bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all"
                >
                  Unlock Full Report — $19.99
                </Link>
                <Link
                  href="/pricing"
                  className="border border-[rgba(196,152,40,0.4)] text-gold px-8 py-4 font-cinzel text-sm hover:border-gold transition-all"
                >
                  Subscribe from $19/month →
                </Link>
              </div>
              <p className="text-[rgba(240,232,212,0.55)] text-xs mt-6">For entertainment and personal reflection purposes only</p>
            </div>

            {/* Save Reading / Create Account */}
            <div className="mt-6 oracle-card rounded-sm p-6 border-[rgba(61,139,111,0.3)] text-center">
              <div className="font-noto-sc text-jade text-xl mb-2">儲存您的閱讀</div>
              <p className="text-[rgba(240,232,212,0.6)] text-sm mb-5 leading-relaxed">
                Create a free account to save your reading, access your chart anytime, and track your destiny timeline.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href={`/sign-up?redirect=/dashboard`}
                  className="bg-jade text-cream px-8 py-3 font-cinzel text-sm font-bold hover:bg-[#4a9d7e] transition-all"
                >
                  Save My Reading — Free →
                </Link>
                <Link
                  href="/sign-in"
                  className="border border-[rgba(61,139,111,0.4)] text-jade px-6 py-3 font-cinzel text-sm hover:border-jade transition-all"
                >
                  Already have an account
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
