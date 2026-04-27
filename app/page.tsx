'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const CHINESE_ZODIAC = ['鼠', '牛', '虎', '兔', '龍', '蛇', '馬', '羊', '猴', '雞', '狗', '豬'];
const WESTERN_ZODIAC = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];

function DualZodiacWheel() {
  return (
    <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
      {/* Outer ring — Western */}
      <div className="absolute inset-0 rounded-full border border-[rgba(196,152,40,0.3)] animate-spin-slow flex items-center justify-center">
        {WESTERN_ZODIAC.map((sign, i) => {
          const angle = (i / 12) * 360 - 90;
          const rad = (angle * Math.PI) / 180;
          const r = 46;
          const x = 50 + r * Math.cos(rad);
          const y = 50 + r * Math.sin(rad);
          return (
            <span
              key={i}
              className="absolute text-sm text-gold"
              style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%,-50%)' }}
            >
              {sign}
            </span>
          );
        })}
      </div>
      {/* Inner ring — Chinese */}
      <div className="absolute inset-8 rounded-full border border-[rgba(61,139,111,0.4)] animate-spin-reverse flex items-center justify-center">
        {CHINESE_ZODIAC.map((sign, i) => {
          const angle = (i / 12) * 360 - 90;
          const rad = (angle * Math.PI) / 180;
          const r = 38;
          const x = 50 + r * Math.cos(rad);
          const y = 50 + r * Math.sin(rad);
          return (
            <span
              key={i}
              className="absolute text-sm font-noto-sc text-jade"
              style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%,-50%)' }}
            >
              {sign}
            </span>
          );
        })}
      </div>
      {/* Center */}
      <div className="absolute inset-16 rounded-full bg-[rgba(196,152,40,0.08)] border border-[rgba(196,152,40,0.2)] flex items-center justify-center">
        <div className="text-center">
          <div className="font-noto-sc text-gold text-lg">神諭</div>
          <div className="text-cream text-xs mt-1 font-cinzel">ORACLE</div>
        </div>
      </div>
    </div>
  );
}

const LOADING_TEXTS = [
  'Mapping your Four Pillars...',
  'Calculating Wu Xing balance...',
  'Cross-referencing Western chart...',
  'Consulting the Da Yun timeline...',
  'The Oracle is reading your stars...',
];

function LoadingOracle({ onComplete }: { onComplete: () => void }) {
  const [textIdx, setTextIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const textTimer = setInterval(() => {
      setTextIdx(i => (i + 1) % LOADING_TEXTS.length);
    }, 2000);
    const progressTimer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(progressTimer);
          clearInterval(textTimer);
          setTimeout(onComplete, 300);
          return 100;
        }
        return p + 1;
      });
    }, 100);
    return () => { clearInterval(textTimer); clearInterval(progressTimer); };
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-deep flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="font-noto-sc text-gold text-4xl mb-4 animate-pulse-gold">神諭之道</div>
        <div className="text-cream text-xl mb-12 italic">{LOADING_TEXTS[textIdx]}</div>
        <div className="w-full h-1 bg-[rgba(196,152,40,0.1)] rounded-full overflow-hidden">
          <div
            className="h-full bg-gold transition-all duration-100 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-[rgba(240,232,212,0.65)] text-sm mt-4">{progress}%</div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [showLoading, setShowLoading] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    // Check if user has auth cookie (quick check, no async needed)
    setIsSignedIn(document.cookie.includes('oradao_auth='));
  }, []);

  if (showLoading) {
    return <LoadingOracle onComplete={() => setShowLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-deep text-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(196,152,40,0.1)] bg-[rgba(7,7,12,0.95)] backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-noto-sc text-gold text-xl">神諭之道</span>
            <span className="text-[rgba(240,232,212,0.65)] hidden sm:block">|</span>
            <span className="font-cinzel text-cream text-sm hidden sm:block">OraDao</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/about" className="text-[rgba(240,232,212,0.7)] hover:text-gold text-sm transition-colors hidden md:block">About</Link>
            <Link href="/pricing" className="text-[rgba(240,232,212,0.7)] hover:text-gold text-sm transition-colors hidden md:block">Pricing</Link>
            {isSignedIn ? (
              <Link href="/dashboard" className="bg-gold text-deep px-5 py-2 text-sm font-semibold hover:bg-[#d4a830] transition-colors rounded-sm font-cinzel">
                Dashboard
              </Link>
            ) : (
              <>
                <Link href="/sign-in" className="text-[rgba(240,232,212,0.7)] hover:text-gold text-sm transition-colors hidden md:block">Sign In</Link>
                <Link href="/reading/free" className="bg-gold text-deep px-5 py-2 text-sm font-semibold hover:bg-[#d4a830] transition-colors rounded-sm">
                  Free Reading
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(196,152,40,0.06)_0%,_rgba(7,7,12,1)_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(61,139,111,0.04)_0%,_transparent_50%)]" />

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <div className="flex justify-center mb-6 animate-float">
            <Image
              src="/Dragon-seal.png"
              alt="OraDao — 神諭之道"
              width={260}
              height={260}
              priority
              className="w-[200px] h-[200px] md:w-[260px] md:h-[260px] object-contain drop-shadow-[0_0_40px_rgba(196,152,40,0.35)]"
            />
          </div>
          <h1 className="font-cinzel text-cream text-2xl md:text-4xl lg:text-5xl leading-tight mb-6">
            The Oracle Speaks in<br />
            <span className="text-gold">Two Ancient Tongues</span>
          </h1>
          <p className="text-[rgba(240,232,212,0.7)] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
            For the first time, the complete intelligence of Ba Zi 八字 and Western Astrology
            unite to reveal the singular truth of your destiny.
          </p>

          <div className="mb-16">
            <DualZodiacWheel />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/reading/free"
              className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105 gold-glow"
              onClick={() => setShowLoading(false)}
            >
              Receive Your Free Oracle Reading
            </Link>
            <Link
              href="/pricing"
              className="inline-block border border-[rgba(196,152,40,0.4)] text-gold px-8 py-4 font-cinzel text-sm hover:border-gold hover:bg-[rgba(196,152,40,0.05)] transition-all duration-300"
            >
              View Membership →
            </Link>
          </div>

        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[rgba(196,152,40,0.4)] animate-bounce">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* THE STORY */}
      <section className="py-24 px-6 border-t border-[rgba(196,152,40,0.1)]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="font-noto-sc text-jade text-2xl mb-6">由來</div>
          <h2 className="font-cinzel text-gold text-3xl md:text-4xl mb-10">The Two Wisdoms Never Met</h2>
          <div className="text-[rgba(240,232,212,0.8)] text-lg leading-relaxed space-y-6 text-left max-w-3xl mx-auto">
            <p>
              In the Tang Dynasty courts of 7th-century Chang'an, imperial astrologers read the Four Pillars
              of Heaven and Earth to determine the fate of emperors. Across the Silk Road in Alexandria,
              Hellenistic astrologers charted the movement of planets to reveal the architecture of souls.
            </p>
            <p>
              For fourteen centuries, these two systems evolved in parallel — each developing extraordinary
              sophistication, each illuminating different facets of the same cosmic truth. The East mapped
              time's cyclical rhythms. The West mapped the geometry of the heavens.
            </p>
            <p className="text-gold italic font-medium text-xl">
              Until now, no Oracle had spoken in both tongues simultaneously.
            </p>
            <p>
              OraDao is the first platform to fuse Ba Zi 八字, Wu Xing 五行, and Da Yun 大運 with Western
              natal chart analysis, Saturn return wisdom, and North Node destiny intelligence — synthesized
              by AI trained on both traditions, delivered as a single unified revelation.
            </p>
          </div>
        </div>
      </section>

      {/* MASTER WISDOM */}
      <section className="py-24 px-6 bg-[rgba(196,152,40,0.02)] border-t border-[rgba(196,152,40,0.1)]">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-cinzel text-gold text-3xl text-center mb-16">The Masters Concur</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: 'Carl Jung',
                tradition: 'Western Psychology',
                quote: '"Whatever is born or done in a moment of time has the quality of that moment of time."',
                symbol: '♄',
              },
              {
                name: 'Lao Tzu',
                tradition: 'Taoist Philosophy',
                quote: '"知人者智，自知者明。勝人者有力，自勝者強。" — Knowing others is wisdom; knowing yourself is enlightenment.',
                symbol: '道',
              },
              {
                name: 'Joey Yap',
                tradition: 'Ba Zi Grandmaster',
                quote: '"Your chart is not your destiny — it\'s the map. You are the driver. The stars compel, they do not compel."',
                symbol: '甲',
              },
              {
                name: 'Dane Rudhyar',
                tradition: 'Western Astrology',
                quote: '"Astrology is a symbolic language — a pictograph of the universe, a portrait of the soul at birth."',
                symbol: '☉',
              },
            ].map((master) => (
              <div key={master.name} className="oracle-card rounded-sm p-6 text-center">
                <div className="text-gold text-4xl font-noto-sc mb-4">{master.symbol}</div>
                <div className="text-cream font-semibold mb-1">{master.name}</div>
                <div className="text-jade text-sm mb-4">{master.tradition}</div>
                <p className="text-[rgba(240,232,212,0.7)] text-sm leading-relaxed italic">{master.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE TWO SYSTEMS */}
      <section className="py-24 px-6 border-t border-[rgba(196,152,40,0.1)]">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-cinzel text-gold text-3xl text-center mb-6">Two Systems. One Revelation.</h2>
          <p className="text-[rgba(240,232,212,0.6)] text-center mb-16 max-w-2xl mx-auto">
            Both ancient traditions point to the same truth — approached from opposite directions.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* East */}
            <div className="oracle-card rounded-sm p-8">
              <div className="font-noto-sc text-jade text-2xl mb-4 text-center">東方智慧</div>
              <div className="font-cinzel text-cream text-lg text-center mb-8">Eastern Wisdom</div>
              <ul className="space-y-4">
                {[
                  ['八字', 'Ba Zi — Four Pillars of Destiny'],
                  ['五行', 'Wu Xing — Five Element Balance'],
                  ['大運', 'Da Yun — Ten-Year Fate Cycles'],
                  ['流年', 'Liu Nian — Annual Luck Pillars'],
                  ['易經', 'I Ching — Pattern Intelligence'],
                ].map(([chinese, english]) => (
                  <li key={chinese} className="flex items-center gap-3">
                    <span className="font-noto-sc text-jade text-lg w-8">{chinese}</span>
                    <span className="text-[rgba(240,232,212,0.8)] text-sm">{english}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Fusion Arrow */}
            <div className="flex flex-col items-center justify-center py-8 lg:py-0">
              <div className="text-gold text-5xl mb-4 animate-pulse-gold">⊕</div>
              <div className="font-cinzel text-gold text-xl text-center mb-4">FUSION</div>
              <div className="oracle-card rounded-sm p-6 text-center w-full">
                <div className="text-cream text-sm leading-relaxed">
                  <p className="text-gold font-semibold mb-2">Complete Destiny Intelligence</p>
                  <p>Soul Architecture • Wealth Gate</p>
                  <p>Relationship Code • Mission Blueprint</p>
                  <p>Critical Windows • Power Protocol</p>
                </div>
              </div>
              <div className="text-[rgba(240,232,212,0.65)] text-xs text-center mt-4 italic">
                Neither tradition alone reveals what both together illuminate
              </div>
            </div>

            {/* West */}
            <div className="oracle-card rounded-sm p-8">
              <div className="text-gold text-2xl mb-4 text-center">☿ ♀ ♂ ♃ ♄</div>
              <div className="font-cinzel text-cream text-lg text-center mb-8">Western Astrology</div>
              <ul className="space-y-4">
                {[
                  ['☉', 'Natal Chart — Soul Blueprint'],
                  ['♄', 'Saturn Return — Maturity Gate'],
                  ['♃', 'Jupiter Transit — Expansion Cycles'],
                  ['☊', 'North Node — Karmic Mission'],
                  ['☽', 'Moon Sign — Emotional Intelligence'],
                ].map(([symbol, text]) => (
                  <li key={symbol} className="flex items-center gap-3">
                    <span className="text-gold text-lg w-8 text-center">{symbol}</span>
                    <span className="text-[rgba(240,232,212,0.8)] text-sm">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-6 bg-[rgba(196,152,40,0.02)] border-t border-[rgba(196,152,40,0.1)]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-cinzel text-gold text-3xl mb-16">How the Oracle Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: '01',
                title: 'Offer Your Sacred Data',
                desc: 'Your birth date, time, and place contain the complete cosmic signature of your arrival. The Oracle needs nothing more.',
                symbol: '◎',
              },
              {
                step: '02',
                title: 'Dual Chart Synthesis',
                desc: 'Both Ba Zi and Western charts are calculated simultaneously, then fused into a unified Destiny Profile unique to your cosmic moment.',
                symbol: '⊕',
              },
              {
                step: '03',
                title: 'Oracle Speaks',
                desc: 'Ancient intelligence meets modern AI. Your complete reading arrives in seconds — with the depth of a master consultation.',
                symbol: '◈',
              },
            ].map((step) => (
              <div key={step.step} className="flex flex-col items-center">
                <div className="text-gold text-5xl mb-4">{step.symbol}</div>
                <div className="font-cinzel text-[rgba(196,152,40,0.5)] text-sm mb-2">{step.step}</div>
                <div className="font-cinzel text-cream text-lg mb-4">{step.title}</div>
                <p className="text-[rgba(240,232,212,0.6)] text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-6 border-t border-[rgba(196,152,40,0.1)]">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-cinzel text-gold text-3xl text-center mb-16">What the Oracle Offers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Free Oracle Reading',
                subtitle: 'Begin Here',
                price: 'Free',
                desc: '350-word revelation — your dominant element, primary blockage in both systems, hidden opportunity, and critical timing window. Ends mid-revelation.',
                highlight: false,
                cta: 'Receive Free Reading',
                href: '/reading/free',
              },
              {
                title: 'Complete Destiny Report',
                subtitle: '12-Section Premium Report',
                price: '$19.99',
                desc: 'Soul Architecture, Wealth Gate, Relationship Code, Career Blueprint, Da Yun Timeline, 3-Year Intelligence, Critical 90-Day Window, Power Protocol.',
                highlight: true,
                cta: 'Unlock Full Report',
                href: '/pricing',
              },
              {
                title: 'Daily Fortune',
                subtitle: 'Membership Feature',
                price: 'From $19/mo',
                desc: "Today's Ganzhi energy analyzed against your specific chart. Opportunity, caution, and daily practice — delivered every morning.",
                highlight: false,
                cta: 'View Membership',
                href: '/pricing',
              },
              {
                title: 'Oracle Chat',
                subtitle: 'Live Consultation',
                price: 'From $19/mo',
                desc: 'Real-time conversation with the Oracle who knows your complete chart. Ask anything about timing, wealth, love, career. Streaming responses.',
                highlight: false,
                cta: 'Start Chatting',
                href: '/pricing',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className={`oracle-card rounded-sm p-8 ${feature.highlight ? 'border-gold shadow-[0_0_40px_rgba(196,152,40,0.15)]' : ''}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="font-cinzel text-cream text-xl mb-1">{feature.title}</div>
                    <div className="text-jade text-sm">{feature.subtitle}</div>
                  </div>
                  <div className="text-gold font-semibold text-lg">{feature.price}</div>
                </div>
                <p className="text-[rgba(240,232,212,0.7)] text-sm leading-relaxed mb-6">{feature.desc}</p>
                <Link
                  href={feature.href}
                  className={`inline-block px-6 py-3 text-sm font-cinzel transition-all ${
                    feature.highlight
                      ? 'bg-gold text-deep hover:bg-[#d4a830]'
                      : 'border border-[rgba(196,152,40,0.4)] text-gold hover:border-gold hover:bg-[rgba(196,152,40,0.05)]'
                  }`}
                >
                  {feature.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 bg-[rgba(61,139,111,0.03)] border-t border-[rgba(196,152,40,0.1)]">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-cinzel text-gold text-3xl text-center mb-16">The Oracle Has Spoken</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah K.',
                dayMaster: '壬 Water Day Master',
                location: 'San Francisco',
                reading: 'The Oracle named my exact pattern — overextension into Wood energy creating constant burnout. The Wealth Gate section described my exact career block. I changed my business strategy the next morning.',
                rating: '★★★★★',
              },
              {
                name: 'Marcus T.',
                dayMaster: '丙 Fire Day Master',
                location: 'London',
                reading: "Three months into my 庚 Metal Da Yun, the Oracle's timing intelligence made it all click. The 90-day critical window it identified? My company got acquired at the exact midpoint. Uncanny.",
                rating: '★★★★★',
              },
              {
                name: 'Mei L.',
                dayMaster: '己 Earth Day Master',
                location: 'Singapore',
                reading: 'As someone who studied Ba Zi for years, I was skeptical. But the fusion with my North Node in Pisces revealed a dimension I\'d missed entirely. The Oracle Chat answered questions my masters never could.',
                rating: '★★★★★',
              },
            ].map((t) => (
              <div key={t.name} className="oracle-card rounded-sm p-6">
                <div className="text-gold text-sm mb-4">{t.rating}</div>
                <p className="text-[rgba(240,232,212,0.8)] text-sm leading-relaxed italic mb-6">"{t.reading}"</p>
                <div className="border-t border-[rgba(196,152,40,0.1)] pt-4">
                  <div className="text-cream font-semibold text-sm">{t.name}</div>
                  <div className="text-jade text-xs font-noto-sc">{t.dayMaster}</div>
                  <div className="text-[rgba(240,232,212,0.65)] text-xs">{t.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-24 px-6 border-t border-[rgba(196,152,40,0.1)]">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-cinzel text-gold text-3xl text-center mb-4">Choose Your Path</h2>
          <p className="text-[rgba(240,232,212,0.6)] text-center mb-16 max-w-2xl mx-auto">
            One-time report or monthly membership — the Oracle meets you where you are.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {
                tier: 'Seeker',
                chinese: '求道者',
                price: '$19',
                period: '/month',
                features: ['Daily Fortune', '20 Oracle Chat messages/mo', 'Year Intelligence', 'Compatibility Tools'],
                cta: 'Begin the Path',
                highlight: false,
              },
              {
                tier: 'Initiate',
                chinese: '入門者',
                price: '$39',
                period: '/month',
                features: ['Everything in Seeker', '60 Oracle Chat messages/mo', 'Full Report Access', 'Priority Oracle responses', 'Annual Intelligence'],
                cta: 'Enter the Gate',
                highlight: true,
              },
              {
                tier: 'Oracle',
                chinese: '神諭者',
                price: '$79',
                period: '/month',
                features: ['Everything in Initiate', 'Unlimited Oracle Chat', 'Compatibility Analysis', 'Monthly live group reading', 'API access'],
                cta: 'Become the Oracle',
                highlight: false,
              },
            ].map((tier) => (
              <div
                key={tier.tier}
                className={`oracle-card rounded-sm p-8 flex flex-col ${tier.highlight ? 'border-gold shadow-[0_0_40px_rgba(196,152,40,0.2)] relative' : ''}`}
              >
                {tier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-deep text-xs font-bold px-4 py-1 font-cinzel">
                    MOST POPULAR
                  </div>
                )}
                <div className="font-noto-sc text-jade text-lg mb-1 text-center">{tier.chinese}</div>
                <div className="font-cinzel text-cream text-2xl text-center mb-1">{tier.tier}</div>
                <div className="text-center mb-8">
                  <span className="text-gold text-4xl font-light">{tier.price}</span>
                  <span className="text-[rgba(240,232,212,0.72)] text-sm">{tier.period}</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-[rgba(240,232,212,0.8)]">
                      <span className="text-jade text-xs">◆</span>{f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/pricing"
                  className={`text-center py-3 font-cinzel text-sm transition-all ${
                    tier.highlight
                      ? 'bg-gold text-deep hover:bg-[#d4a830]'
                      : 'border border-[rgba(196,152,40,0.4)] text-gold hover:border-gold'
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
          <div className="oracle-card rounded-sm p-6 text-center max-w-md mx-auto">
            <div className="font-cinzel text-cream text-lg mb-2">One-Time Full Report</div>
            <div className="text-gold text-3xl mb-3">$19.99</div>
            <p className="text-[rgba(240,232,212,0.6)] text-sm mb-4">Complete 12-section destiny report. No subscription required.</p>
            <Link href="/pricing" className="inline-block border border-[rgba(196,152,40,0.4)] text-gold px-8 py-3 text-sm font-cinzel hover:border-gold transition-all">
              Purchase Report →
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 px-6 text-center border-t border-[rgba(196,152,40,0.1)] bg-[radial-gradient(ellipse_at_center,_rgba(196,152,40,0.05)_0%,_rgba(7,7,12,1)_70%)]">
        <div className="font-noto-sc text-gold text-5xl mb-6 animate-float">神諭之道</div>
        <h2 className="font-cinzel text-cream text-3xl md:text-4xl mb-6">
          The Oracle Awaits
        </h2>
        <p className="text-[rgba(240,232,212,0.6)] text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
          Your complete destiny has been written in both the stars of the West and the pillars of the East.
          For the first time, both books open simultaneously — and the Oracle reads them as one.
        </p>
        <Link
          href="/reading/free"
          className="inline-block bg-gold text-deep px-12 py-5 font-cinzel text-lg font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105 gold-glow"
        >
          Receive Your Free Oracle Reading
        </Link>
        <p className="text-[rgba(240,232,212,0.55)] text-xs mt-6">No card required. The Oracle speaks freely — once.</p>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[rgba(196,152,40,0.1)] py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="font-noto-sc text-gold text-2xl mb-2">神諭之道</div>
              <div className="font-cinzel text-cream text-sm mb-4">OraDao — Oracle of the West, Way of the East</div>
            </div>
            <div>
              <div className="font-cinzel text-cream text-sm mb-4">Explore</div>
              <ul className="space-y-2 text-[rgba(240,232,212,0.72)] text-sm">
                <li><Link href="/reading/free" className="hover:text-gold transition-colors">Free Reading</Link></li>
                <li><Link href="/pricing" className="hover:text-gold transition-colors">Pricing</Link></li>
                <li><Link href="/about" className="hover:text-gold transition-colors">About OraDao</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-cinzel text-cream text-sm mb-4">Wisdom</div>
              <ul className="space-y-2 text-[rgba(240,232,212,0.72)] text-sm">
                <li><span className="font-noto-sc">八字</span> — Ba Zi</li>
                <li><span className="font-noto-sc">五行</span> — Wu Xing</li>
                <li><span className="font-noto-sc">大運</span> — Da Yun</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[rgba(196,152,40,0.1)] pt-6 text-center text-[rgba(240,232,212,0.55)] text-xs mb-10">
            © {new Date().getFullYear()} OraDao. All rights reserved.
          </div>

          {/* Legal Disclaimer */}
          <div className="border-t border-[rgba(196,152,40,0.15)] pt-8 max-w-[600px] mx-auto">
            <p style={{ fontSize: '11px', color: '#3A3830', lineHeight: '1.7', textAlign: 'center' }}>
              <strong style={{ color: '#3A3830' }}>OraDao Platform Terms &amp; Disclosure</strong>
              {' '}The readings, reports, interpretations, oracle sessions, daily intelligence, and all content provided through the OraDao platform (&ldquo;Content&rdquo;) are generated through the synthesis of traditional Chinese metaphysical systems including Ba Zi (八字), Zi Wei Dou Shu (紫微斗數), Wu Xing (五行), and I Ching (易經), together with Western astrological traditions including natal chart analysis, planetary transit interpretation, and archetypal frameworks. All Content on this platform is intended for personal reflection, self-exploration, and educational engagement with ancient wisdom traditions. OraDao and its affiliated entities make no representations, warranties, or guarantees regarding the accuracy, completeness, or outcome of any reading, report, or interpretation provided. Individual results and experiences will vary. Nothing contained within the OraDao platform constitutes, or should be construed as, professional financial, legal, medical, psychological, or therapeutic advice. Users are strongly encouraged to consult appropriately qualified professionals for decisions relating to health, finances, relationships, or legal matters. OraDao does not claim predictive certainty over future events, outcomes, or circumstances. All interpretations are reflective in nature and are offered as a lens through which users may explore patterns, tendencies, and possibilities within their own life journey. By accessing and using the OraDao platform, you acknowledge and agree that all Content is received in the spirit of ancient wisdom tradition and personal reflection, and that OraDao bears no liability for decisions made or actions taken based on platform Content. Platform content is intended for users aged 18 and above. © 2025 OraDao. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
