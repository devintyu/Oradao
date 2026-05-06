'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';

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

// ─── Stats counter bar ───────────────────────────────────────────────────────

const STATS = [
  { value: 18472, label: 'Seekers guided by the Oracle', prefix: '', suffix: '' },
  { value: 4.9, label: 'Average Oracle rating', prefix: '', suffix: ' / 5', decimals: 1 },
  { value: 91, label: 'Report clarity on their life path', prefix: '', suffix: '%' },
  { value: 17, label: 'Wisdom systems synthesized', prefix: '', suffix: '' },
];

function useCountUp(target: number, decimals = 0, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(parseFloat(current.toFixed(decimals)));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [active, target, decimals]);
  return count;
}

function StatItem({ stat, active }: { stat: typeof STATS[0]; active: boolean }) {
  const count = useCountUp(stat.value, stat.decimals ?? 0, active);
  const display = (stat.decimals ?? 0) > 0 ? count.toFixed(stat.decimals) : Math.round(count).toLocaleString();
  return (
    <div className="text-center px-4">
      <div className="font-cinzel text-cream text-3xl md:text-4xl font-light mb-1">
        {stat.prefix}{display}{stat.suffix}
      </div>
      <div className="font-cinzel text-gold text-xs tracking-wider uppercase leading-snug max-w-[140px] mx-auto">
        {stat.label}
      </div>
    </div>
  );
}

function StatsBar() {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setActive(true); obs.disconnect(); } }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="mb-16 py-8 border-y border-[rgba(196,152,40,0.15)]">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map(s => <StatItem key={s.label} stat={s} active={active} />)}
      </div>
    </div>
  );
}

// ─── Video card + playable modal ─────────────────────────────────────────────

interface VideoCardData {
  username: string;
  initial: string;
  avatarColor: 'gold' | 'jade';
  caption: string;
  fullStory: string;
  platform: string;
  platformIcon: string;
  bg: string;
  overlay: string;
  watermark: string;
  accentColor: string;
  videoId: string; // maps to /public/videos/testimonial-{videoId}.mp4 when generated
}

function Waveform({ color }: { color: string }) {
  const bars = 28;
  return (
    <div className="flex items-end gap-[2px]" style={{ height: 28 }}>
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 3,
            background: color,
            borderRadius: 2,
            animation: `waveBar ${0.5 + (i % 7) * 0.12}s ease-in-out infinite alternate`,
            animationDelay: `${(i * 0.04) % 0.5}s`,
            minHeight: 3,
          }}
        />
      ))}
    </div>
  );
}

function VideoModal({ card, onClose }: { card: VideoCardData; onClose: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'intro' | 'playing'>('intro');
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoSrc = `/videos/${card.videoId}.mp4`;

  // Start playing after brief intro delay
  useEffect(() => {
    const t = setTimeout(() => setPhase('playing'), 600);
    return () => clearTimeout(t);
  }, []);

  // Auto-play video when ready
  useEffect(() => {
    if (videoRef.current && phase === 'playing') {
      videoRef.current.play().catch(() => {});
    }
  }, [phase]);

  // Progress bar syncs with video
  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = setInterval(() => {
      if (videoRef.current && videoRef.current.duration) {
        setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
      }
    }, 200);
    return () => clearInterval(timer);
  }, [phase]);

  // Close on Escape
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  const avatarBg = card.avatarColor === 'gold' ? 'rgba(196,152,40,0.3)' : 'rgba(61,139,111,0.3)';
  const avatarText = card.avatarColor === 'gold' ? '#C49828' : '#3D8B6F';
  const elapsed = `0:${String(Math.floor(progress * 0.45)).padStart(2, '0')}`;

  return (
    <>
      <style>{`
        @keyframes waveBar {
          from { height: 4px; }
          to   { height: 22px; }
        }
        @keyframes orbFloat {
          0%,100% { transform: translateY(0) scale(1); opacity: 0.4; }
          50%      { transform: translateY(-30px) scale(1.1); opacity: 0.7; }
        }
        @keyframes rotateGlow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes shimmerBg {
          0%,100% { opacity: 0.6; }
          50%      { opacity: 1; }
        }
      `}</style>

      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[200] flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(8px)' }}
        onClick={onClose}
      >
        {/* Phone shell */}
        <div
          className="relative flex-shrink-0"
          style={{
            width: 320, height: 568,
            borderRadius: 36,
            overflow: 'hidden',
            border: `2px solid ${card.accentColor}55`,
            boxShadow: `0 0 0 1px rgba(0,0,0,0.8), 0 30px 80px rgba(0,0,0,0.8), 0 0 60px ${card.accentColor}22`,
          }}
          onClick={e => e.stopPropagation()}
        >
          {/* Video layer */}
          <video
            ref={videoRef}
            src={videoSrc}
            className="absolute inset-0 w-full h-full object-cover z-10"
            playsInline
            onEnded={() => setProgress(100)}
          />

          {/* Background behind video */}
          <div className="absolute inset-0" style={{ background: card.bg }} />

          {/* Rotating gradient orb */}
          <div className="absolute inset-0 overflow-hidden">
            <div style={{
              position: 'absolute', top: '-20%', left: '-20%', width: '140%', height: '140%',
              background: `conic-gradient(from 0deg, transparent 0%, ${card.accentColor}18 25%, transparent 50%, ${card.accentColor}12 75%, transparent 100%)`,
              animation: 'rotateGlow 6s linear infinite',
            }} />
          </div>


          {/* Bottom gradient — always shown for UI readability */}
          <div className="absolute inset-0 z-20" style={{ background: 'linear-gradient(to bottom, transparent 25%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.95) 100%)' }} />

          {/* TOP BAR — platform chrome */}
          <div className="absolute top-0 left-0 right-0 px-4 pt-4 pb-2 flex items-center justify-between z-30">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-white text-xs font-bold tracking-wider">LIVE</span>
            </div>
            <span className="font-cinzel text-xs" style={{ color: card.accentColor }}>
              {card.platformIcon} {card.platform}
            </span>
            <button onClick={onClose} className="text-white text-lg leading-none opacity-70 hover:opacity-100 transition-opacity">✕</button>
          </div>

          {/* RIGHT SIDE ACTIONS — TikTok-style */}
          <div className="absolute right-3 bottom-32 flex flex-col items-center gap-5 z-30">
            {[
              { icon: '♥', label: '4.2K' },
              { icon: '💬', label: '318' },
              { icon: '↗', label: 'Share' },
            ].map(a => (
              <div key={a.label} className="flex flex-col items-center">
                <div className="text-white text-xl">{a.icon}</div>
                <div className="text-white text-xs mt-0.5 opacity-80">{a.label}</div>
              </div>
            ))}
          </div>

          {/* BOTTOM BAR */}
          <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 z-30">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold flex-shrink-0"
                  style={{ background: avatarBg, color: avatarText }}>
                  {card.initial}
                </div>
                <div>
                  <div className="text-white text-xs font-semibold">{card.username}</div>
                  <div className="text-gold text-xs">★★★★★</div>
                </div>
              </div>
              <Waveform color={card.accentColor} />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white text-xs opacity-60 w-8">{elapsed}</span>
              <div className="flex-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }}>
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${progress}%`, background: card.accentColor }}
                />
              </div>
              <span className="text-white text-xs opacity-60 w-8">0:45</span>
            </div>
          </div>

          {/* Intro overlay */}
          {phase === 'intro' && (
            <div className="absolute inset-0 flex items-center justify-center z-30" style={{ background: 'rgba(0,0,0,0.4)' }}>
              <div style={{
                width: 70, height: 70, borderRadius: '50%',
                background: 'rgba(0,0,0,0.7)',
                border: '2px solid rgba(255,255,255,0.9)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ width: 0, height: 0, borderTop: '12px solid transparent', borderBottom: '12px solid transparent', borderLeft: '22px solid white', marginLeft: 5 }} />
              </div>
            </div>
          )}
        </div>

        {/* Close hint */}
        <div className="absolute bottom-6 text-white text-xs opacity-40 font-cinzel tracking-widest">
          ESC or tap outside to close
        </div>
      </div>
    </>
  );
}

function VideoCard({ card, onPlay }: { card: VideoCardData; onPlay: () => void }) {
  const avatarBg = card.avatarColor === 'gold' ? 'rgba(196,152,40,0.25)' : 'rgba(61,139,111,0.25)';
  const avatarText = card.avatarColor === 'gold' ? '#C49828' : '#3D8B6F';
  return (
    <div
      className="relative flex-shrink-0 snap-center cursor-pointer"
      style={{
        width: 200, height: 360,
        borderRadius: 20,
        border: '1px solid rgba(196,152,40,0.3)',
        background: card.bg,
        overflow: 'hidden',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
      onClick={onPlay}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform = 'scale(1.03)';
        el.style.boxShadow = `0 0 28px ${card.accentColor}40`;
        el.style.borderColor = card.accentColor;
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.transform = 'scale(1)';
        el.style.boxShadow = 'none';
        el.style.borderColor = 'rgba(196,152,40,0.3)';
      }}
    >
      {/* Video thumbnail */}
      <video
        src={`/videos/${card.videoId}.mp4`}
        className="absolute inset-0 w-full h-full object-cover"
        muted
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0" style={{ background: card.overlay }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0.9) 100%)' }} />

      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div style={{
          width: 60, height: 60, borderRadius: '50%',
          background: 'rgba(0,0,0,0.6)',
          border: '2px solid rgba(255,255,255,0.85)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background 0.2s',
        }}>
          <div style={{ width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderLeft: '18px solid rgba(255,255,255,0.9)', marginLeft: 4 }} />
        </div>
      </div>


      <div className="absolute bottom-0 left-0 right-0 px-3 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center text-xs font-bold w-7 h-7 rounded-full flex-shrink-0"
            style={{ background: avatarBg, color: avatarText, fontSize: 11 }}>
            {card.initial}
          </div>
          <span className="text-white text-xs truncate max-w-[90px]" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.9)' }}>
            {card.username}
          </span>
        </div>
        <span className="text-xs font-cinzel" style={{ color: card.accentColor }}>{card.platformIcon} {card.platform}</span>
      </div>
      <div className="absolute top-3 right-3 text-gold text-xs">★★★★★</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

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

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is Ba Zi (八字) Four Pillars of Destiny?',
      acceptedAnswer: { '@type': 'Answer', text: 'Ba Zi, meaning "Eight Characters," is the Chinese system of destiny analysis based on your birth date and time. It creates four pillars — Year, Month, Day, and Hour — each expressed as a Heavenly Stem and Earthly Branch combination. The Day Pillar represents your core self, and the relationships between all pillars reveal life patterns, timing, wealth, and relationships.' },
    },
    {
      '@type': 'Question',
      name: 'How is OraDao different from other astrology apps?',
      acceptedAnswer: { '@type': 'Answer', text: 'OraDao is the only platform that simultaneously calculates complete Ba Zi Four Pillars AND a full Western natal chart, then synthesizes them using AI. Most apps do one or the other. The fusion reveals patterns neither tradition alone can show — providing timing intelligence and destiny insights unavailable anywhere else.' },
    },
    {
      '@type': 'Question',
      name: 'Do I need my exact birth time for an OraDao reading?',
      acceptedAnswer: { '@type': 'Answer', text: 'Your birth time determines your Hour Pillar and Rising sign — the most personal aspects of your chart. Without it, the Oracle calculates the other three pillars and your Sun and Moon signs, which still provide deep intelligence. With an exact birth time, the reading becomes significantly more precise.' },
    },
    {
      '@type': 'Question',
      name: 'What is the Da Yun (大運) ten-year fate cycle?',
      acceptedAnswer: { '@type': 'Answer', text: 'Da Yun are ten-year luck cycles that fundamentally change your elemental environment. Every decade, you enter a new Ganzhi combination that either supports or challenges your Day Master. Understanding your current Da Yun is essential for timing major decisions in career, relationships, and investments.' },
    },
    {
      '@type': 'Question',
      name: 'Is the free Oracle reading actually free?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. The free Oracle reading requires no credit card and delivers a 350-word reading covering your dominant element, primary blockage in both Ba Zi and Western traditions, your hidden opportunity, and your critical timing window. It ends mid-revelation — the complete reading is available through membership.' },
    },
  ],
};

const VIDEO_CARDS: VideoCardData[] = [
  {
    username: '@sarah.oracle',
    initial: 'S',
    avatarColor: 'gold',
    caption: '"OraDao revealed the elemental pattern behind everything I struggled with"',
    fullStory: 'I was skeptical at first — another astrology app? But OraDao is different. It showed me my Day Master is Yin Water, and my chart has almost no Metal to support it. That explained why I always felt depleted giving to everyone else. The Oracle told me to stop pouring from an empty cup and strengthen my own element first. Three months later, everything shifted — my energy, my finances, my relationships. This isn\'t fortune telling. It\'s self-knowledge.',
    platform: 'TikTok',
    platformIcon: '♪',
    bg: 'linear-gradient(160deg,#0a0a14 0%,#1a1025 40%,#0d0d1a 100%)',
    overlay: 'radial-gradient(ellipse at 60% 40%, rgba(196,152,40,0.08) 0%, transparent 60%)',
    watermark: '♈♉♊♋♌♍♎♏♐♑♒♓',
    accentColor: '#C49828',
    videoId: 'sarah',
  },
  {
    username: '@luna.starpath',
    initial: 'L',
    avatarColor: 'gold',
    caption: '"The compatibility reading described our relationship with terrifying accuracy"',
    fullStory: 'My partner and I did the compatibility reading together — half-curious, half-joking. We stopped laughing when it described our exact dynamic: my Yin Fire Day Master and his Yang Water creating the "candle and ocean" pattern. I bring warmth, he brings depth, but I can get extinguished and he can drown me. The Oracle even predicted the exact situations where we\'d clash. It became a blueprint for understanding each other. We reference it constantly now.',
    platform: 'YouTube Shorts',
    platformIcon: '▶',
    bg: 'linear-gradient(160deg,#0c0814 0%,#180d28 50%,#0a0810 100%)',
    overlay: 'radial-gradient(ellipse at 50% 30%, rgba(120,60,200,0.12) 0%, transparent 60%)',
    watermark: '☉☽♄♃☊♂♀☿',
    accentColor: '#9B6FD4',
    videoId: 'luna',
  },
  {
    username: '@mark.destiny',
    initial: 'M',
    avatarColor: 'jade',
    caption: '"The Da Yun reading predicted my career shift before it happened"',
    fullStory: 'I\'m analytical by nature — data over intuition, always. But OraDao\'s Da Yun analysis told me I was entering a Metal over Wood cycle — ideal for structure-building, terrible for creative leaps. Six months later, my career shifted from creative work to operations and systems. I didn\'t plan it. It just unfolded exactly as the Oracle described. The timing was uncanny. I\'ve been checking my yearly cycles ever since.',
    platform: 'Instagram',
    platformIcon: '◈',
    bg: 'linear-gradient(160deg,#08080f 0%,#111820 50%,#0a0f08 100%)',
    overlay: 'radial-gradient(ellipse at 40% 50%, rgba(61,139,111,0.1) 0%, transparent 60%)',
    watermark: '甲乙丙丁戊己庚辛壬癸',
    accentColor: '#3D8B6F',
    videoId: 'Mark',
  },
  {
    username: '@amenda.reads',
    initial: 'A',
    avatarColor: 'jade',
    caption: '"The Oracle knew things about me I\'ve never told anyone"',
    fullStory: 'The full report named a pattern I\'ve carried my whole life — self-sabotage at the peak of success. It called it "Water overwhelming Fire" in my chart. Every time I got close to a breakthrough, something would collapse. Understanding that this was a structural elemental pattern, not a personal failure, changed everything. I stopped fighting myself and started working with my chart. This year has been completely different.',
    platform: 'TikTok',
    platformIcon: '♪',
    bg: 'linear-gradient(160deg,#080c10 0%,#0f1518 50%,#08080c 100%)',
    overlay: 'radial-gradient(ellipse at 30% 60%, rgba(196,152,40,0.06) 0%, transparent 60%)',
    watermark: '龍',
    accentColor: '#3D8B6F',
    videoId: 'Amenda',
  },
];

export default function HomePage() {
  const [showLoading, setShowLoading] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [activeCard, setActiveCard] = useState<VideoCardData | null>(null);

  useEffect(() => {
    setIsSignedIn(document.cookie.includes('oradao_auth='));
    // Inject FAQ schema
    if (!document.getElementById('homepage-faq-schema')) {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.id = 'homepage-faq-schema';
      s.textContent = JSON.stringify(FAQ_SCHEMA);
      document.head.appendChild(s);
    }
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
            <div className="relative group hidden md:block">
              <Link href="/academy" className="text-[rgba(240,232,212,0.7)] hover:text-gold text-sm transition-colors">Academy</Link>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 oracle-card rounded-sm p-3 hidden group-hover:block z-50 border border-[rgba(196,152,40,0.2)]">
                <div className="space-y-0.5">
                  <div className="px-3 py-1 text-[rgba(240,232,212,0.4)] text-xs uppercase tracking-wider">Eastern</div>
                  {[
                    { label: 'Ba Zi Four Pillars', href: '/academy/ba-zi-four-pillars' },
                    { label: 'Five Elements (Wu Xing)', href: '/academy/wu-xing-five-elements' },
                    { label: 'Da Yun Fate Cycles', href: '/academy/da-yun-destiny-cycles' },
                  ].map(item => (
                    <Link key={item.href} href={item.href} className="block px-3 py-1.5 text-xs font-cinzel text-[rgba(240,232,212,0.7)] hover:text-gold hover:bg-[rgba(196,152,40,0.05)] rounded-sm transition-colors">
                      {item.label}
                    </Link>
                  ))}
                  <div className="px-3 py-1 mt-2 text-[rgba(240,232,212,0.4)] text-xs uppercase tracking-wider">Western Fusion</div>
                  {[
                    { label: 'Shadow Work & Patterns', href: '/academy/shadow-work-patterns' },
                    { label: 'Human Design + Timing', href: '/academy/human-design-timing' },
                    { label: 'Angel Numbers Decoded', href: '/academy/angel-numbers-decoded' },
                    { label: 'Chakras & Elements', href: '/academy/chakras-elements-map' },
                  ].map(item => (
                    <Link key={item.href} href={item.href} className="block px-3 py-1.5 text-xs font-cinzel text-[rgba(240,232,212,0.7)] hover:text-gold hover:bg-[rgba(196,152,40,0.05)] rounded-sm transition-colors">
                      {item.label}
                    </Link>
                  ))}
                  <div className="border-t border-[rgba(196,152,40,0.1)] mt-2 pt-2">
                    <Link href="/academy" className="block px-3 py-1.5 text-xs font-cinzel text-gold hover:bg-[rgba(196,152,40,0.05)] rounded-sm transition-colors">
                      All Courses →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative group hidden md:block">
              <span className="text-[rgba(240,232,212,0.7)] hover:text-gold text-sm transition-colors cursor-pointer">Wisdom</span>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-56 oracle-card rounded-sm p-3 hidden group-hover:block z-50 border border-[rgba(196,152,40,0.2)]">
                <div className="space-y-0.5">
                  {[
                    { label: 'Shadow Work × Ba Zi', href: '/pattern-destiny' },
                    { label: 'Human Design + Timing', href: '/human-design-bazi' },
                    { label: 'Angel Numbers Decoded', href: '/angel-numbers' },
                    { label: 'Manifestation Timing', href: '/manifestation-timing' },
                    { label: 'Chakras × Five Elements', href: '/chakras-five-elements' },
                  ].map(item => (
                    <Link key={item.href} href={item.href} className="block px-3 py-1.5 text-xs font-cinzel text-[rgba(240,232,212,0.7)] hover:text-gold hover:bg-[rgba(196,152,40,0.05)] rounded-sm transition-colors">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link href="/blog" className="text-[rgba(240,232,212,0.7)] hover:text-gold text-sm transition-colors hidden md:block">Blog</Link>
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
            Your Personal<br />
            <span className="text-gold">Life Navigation System</span>
          </h1>
          <p className="text-[rgba(240,232,212,0.7)] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-4">
            Ancient Eastern timing intelligence meets Western spiritual wisdom — fused by AI
            into a single system that tells you <em className="text-gold not-italic font-medium">what to do and when to do it</em>.
          </p>
          <p className="text-[rgba(240,232,212,0.5)] text-sm max-w-xl mx-auto leading-relaxed mb-12">
            Ba Zi 八字 · Human Design · Shadow Work · Angel Numbers · Chakras · Law of Attraction — all pointing to your unique truth.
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

      {/* CHOOSE YOUR ENTRY POINT */}
      <section className="py-24 px-6 border-t border-[rgba(196,152,40,0.1)] bg-[rgba(7,7,12,0.98)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-jade text-xs font-cinzel tracking-widest uppercase mb-3">Multiple paths, one destination</div>
            <h2 className="font-cinzel text-cream text-2xl md:text-3xl mb-4">Choose Your Entry Point</h2>
            <p className="text-[rgba(240,232,212,0.6)] max-w-2xl mx-auto text-sm leading-relaxed">
              Whether you resonate with shadow work, energy centers, or cosmic timing — every path leads to
              the deeper Ba Zi intelligence that transforms understanding into action.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                icon: '🪞',
                title: 'Shadow Work',
                subtitle: 'Pattern → Destiny',
                desc: 'Your recurring patterns aren\'t random. Ba Zi reveals the elemental cause behind every shadow.',
                href: '/pattern-destiny',
                color: 'rgba(156,120,200,0.15)',
                borderColor: 'rgba(156,120,200,0.3)',
              },
              {
                icon: '◈',
                title: 'Human Design',
                subtitle: 'Type → Timing',
                desc: 'Your HD type shows WHO you are. Ba Zi shows WHEN to act on it — the missing timing layer.',
                href: '/human-design-bazi',
                color: 'rgba(61,139,111,0.12)',
                borderColor: 'rgba(61,139,111,0.3)',
              },
              {
                icon: '1111',
                title: 'Angel Numbers',
                subtitle: 'Signs → Strategy',
                desc: 'The numbers you keep seeing aren\'t coincidence. Ba Zi decodes what action they\'re calling for.',
                href: '/angel-numbers',
                color: 'rgba(196,152,40,0.1)',
                borderColor: 'rgba(196,152,40,0.3)',
              },
              {
                icon: '✦',
                title: 'Manifestation',
                subtitle: 'Intention → Timing',
                desc: 'Why some intentions manifest fast and others stall. Ba Zi reveals your personal power windows.',
                href: '/manifestation-timing',
                color: 'rgba(200,160,60,0.1)',
                borderColor: 'rgba(200,160,60,0.3)',
              },
              {
                icon: '◉',
                title: 'Chakras',
                subtitle: 'Energy → Elements',
                desc: 'Your blocked chakra maps directly to a missing element. Five Elements IS the chakra system — deeper.',
                href: '/chakras-five-elements',
                color: 'rgba(180,60,60,0.1)',
                borderColor: 'rgba(180,60,60,0.25)',
              },
            ].map(card => (
              <Link
                key={card.title}
                href={card.href}
                className="group rounded-sm p-5 flex flex-col transition-all duration-300 hover:scale-[1.02]"
                style={{
                  background: card.color,
                  border: `1px solid ${card.borderColor}`,
                }}
              >
                <div className="text-2xl mb-3">{card.icon}</div>
                <div className="font-cinzel text-cream text-sm group-hover:text-gold transition-colors mb-0.5">{card.title}</div>
                <div className="text-jade text-xs mb-3">{card.subtitle}</div>
                <p className="text-[rgba(240,232,212,0.6)] text-xs leading-relaxed flex-1">{card.desc}</p>
                <div className="mt-3 text-gold text-xs font-cinzel opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TODAY'S COSMIC SIGNAL */}
      <section className="py-12 px-6 border-t border-[rgba(196,152,40,0.15)] bg-[rgba(196,152,40,0.03)]">
        <div className="max-w-4xl mx-auto">
          <div className="oracle-card rounded-sm p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-10">
            <div className="flex-shrink-0 text-center">
              <div className="font-noto-sc text-gold text-3xl mb-1">今日</div>
              <div className="text-[rgba(240,232,212,0.5)] text-xs font-cinzel">TODAY&apos;S SIGNAL</div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="font-cinzel text-cream text-lg mb-2">
                Wood energy rising — ideal for new beginnings and planting seeds
              </div>
              <p className="text-[rgba(240,232,212,0.6)] text-sm leading-relaxed">
                Today&apos;s Ganzhi pairing favors growth-oriented action. If your Day Master is Fire or Earth,
                this energy feeds you directly. Water and Metal — tread carefully with new commitments.
              </p>
            </div>
            <Link
              href="/reading/free"
              className="flex-shrink-0 border border-[rgba(196,152,40,0.4)] text-gold px-5 py-2.5 text-xs font-cinzel hover:border-gold hover:bg-[rgba(196,152,40,0.05)] transition-all whitespace-nowrap"
            >
              See Your Signal →
            </Link>
          </div>
        </div>
      </section>

      {/* ACADEMY TEASER */}
      <section className="py-16 px-6 border-t border-[rgba(196,152,40,0.1)] bg-[rgba(61,139,111,0.02)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <div className="text-jade text-xs font-cinzel tracking-widest uppercase mb-3">New to destiny wisdom?</div>
            <h2 className="font-cinzel text-cream text-2xl md:text-3xl mb-3">Start here.</h2>
            <p className="text-[rgba(240,232,212,0.6)] max-w-xl mx-auto text-sm leading-relaxed">
              Most seekers arrive knowing only their sun sign. The Oracle Academy takes you from complete beginner
              to confident chart reader — free.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: '🌱', title: 'What is Ba Zi?', desc: 'The Eight Characters that map your destiny', href: '/academy/ba-zi-four-pillars/what-is-ba-zi' },
              { icon: '🔮', title: 'Find Your Element', desc: 'Discover your Day Master in 3 minutes', href: '/academy/quiz/day-master' },
              { icon: '📖', title: 'Browse All Courses', desc: '12 free learning paths on Eastern & Western wisdom', href: '/academy' },
            ].map(c => (
              <Link key={c.href} href={c.href}
                className="oracle-card rounded-sm p-5 flex items-center gap-4 hover:border-[rgba(196,152,40,0.4)] transition-all group">
                <span className="text-3xl">{c.icon}</span>
                <div>
                  <div className="font-cinzel text-cream text-sm group-hover:text-gold transition-colors mb-0.5">{c.title}</div>
                  <div className="text-[rgba(240,232,212,0.5)] text-xs">{c.desc}</div>
                </div>
              </Link>
            ))}
          </div>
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
      <section id="testimonials" className="py-24 px-6 border-t border-[rgba(196,152,40,0.1)]" style={{ background: '#0A090F' }}>
        <div className="max-w-6xl mx-auto">

          {/* Section header */}
          <div className="text-center mb-16">
            <div className="font-noto-sc text-jade text-2xl mb-4">真實見證</div>
            <h2 className="font-cinzel text-cream text-3xl md:text-4xl mb-4">
              Real Stories of Transformation with OraDao
            </h2>
            <p className="text-[rgba(240,232,212,0.65)] max-w-2xl mx-auto leading-relaxed">
              Seekers who discovered what two ancient systems revealed about their destiny
            </p>
          </div>

          {/* COUNTER BAR */}
          <StatsBar />

          {/* VIDEO CARDS */}
          <div className="mb-16">
            <div className="flex gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-4 md:overflow-visible scrollbar-hide snap-x snap-mandatory">
              {VIDEO_CARDS.map((card) => (
                <VideoCard key={card.username} card={card} onPlay={() => setActiveCard(card)} />
              ))}
            </div>
          </div>

          {/* Playable video modal */}
          {activeCard && <VideoModal card={activeCard} onClose={() => setActiveCard(null)} />}

          {/* WRITTEN TESTIMONIALS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {[
              {
                name: 'Rachel M.',
                location: 'Portland, OR',
                bazi: '辛金 Day Master',
                western: 'Projector · Pisces Moon',
                quote: "I came for the Human Design stuff and ended up falling deep into Ba Zi. Turns out my Projector strategy of 'wait for the invitation' maps perfectly to my Metal Day Master needing Water timing. OraDao connected those dots instantly. Now I know WHEN my invitations will come.",
              },
              {
                name: 'Daniel T.',
                location: 'Denver, CO',
                bazi: '丙火 Day Master',
                western: 'Manifestor · Leo Sun',
                quote: "I'd been doing shadow work for two years wondering why certain patterns kept repeating. The Oracle showed me it's a Fire-Water clash in my chart — the shadow isn't psychological, it's elemental. Once I started working with the element instead of against it, the pattern broke in weeks.",
              },
              {
                name: 'Priya S.',
                location: 'San Francisco, CA',
                bazi: '戊土 Day Master',
                western: 'Generator · Virgo Rising',
                quote: "Kept seeing 444 everywhere and couldn't figure out what to do with it. OraDao decoded it through my chart — stability calling during a Earth-Metal transition year. It told me exactly what action to take. Three weeks later, the job offer materialized. Not a coincidence.",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="rounded-r-lg p-6 flex flex-col"
                style={{
                  background: '#0F0E1A',
                  borderLeft: '3px solid #C49828',
                  borderRadius: '0 8px 8px 0',
                }}
              >
                <div className="text-gold text-sm mb-3">★★★★★</div>
                <p className="text-[rgba(240,232,212,0.82)] text-sm leading-relaxed italic mb-5 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="border-t border-[rgba(196,152,40,0.12)] pt-4">
                  <div className="text-cream font-semibold text-sm mb-1">{t.name}</div>
                  <div className="text-[rgba(240,232,212,0.5)] text-xs mb-2">{t.location}</div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="font-noto-sc text-jade text-xs border border-[rgba(61,139,111,0.3)] px-2 py-0.5">
                      {t.bazi}
                    </span>
                    <span className="text-[rgba(240,232,212,0.5)] text-xs border border-[rgba(196,152,40,0.2)] px-2 py-0.5">
                      {t.western}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Disclaimer */}
          <p className="text-center text-[rgba(240,232,212,0.3)] text-xs">
            * Individual results vary. Testimonials represent personal experiences and are not guaranteed outcomes.
          </p>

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
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="font-noto-sc text-gold text-2xl mb-2">神諭之道</div>
              <div className="font-cinzel text-cream text-sm mb-4">OraDao — Your Personal Life Navigation System</div>
            </div>
            <div>
              <div className="font-cinzel text-cream text-sm mb-4">Explore</div>
              <ul className="space-y-2 text-[rgba(240,232,212,0.72)] text-sm">
                <li><Link href="/reading/free" className="hover:text-gold transition-colors">Free Reading</Link></li>
                <li><Link href="/pricing" className="hover:text-gold transition-colors">Pricing</Link></li>
                <li><Link href="/about" className="hover:text-gold transition-colors">About OraDao</Link></li>
                <li><Link href="/blog" className="hover:text-gold transition-colors">Blog</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-cinzel text-cream text-sm mb-4">Learn</div>
              <ul className="space-y-2 text-[rgba(240,232,212,0.72)] text-sm">
                <li><Link href="/what-is-bazi" className="hover:text-gold transition-colors">What is Ba Zi?</Link></li>
                <li><Link href="/academy/wu-xing-five-elements" className="hover:text-gold transition-colors">Five Elements Guide</Link></li>
                <li><Link href="/academy/da-yun-destiny-cycles" className="hover:text-gold transition-colors">Da Yun Explained</Link></li>
                <li><Link href="/five-elements-test" className="hover:text-gold transition-colors">Element Personality Test</Link></li>
                <li><Link href="/birth-chart-calculator" className="hover:text-gold transition-colors">Birth Chart Calculator</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-cinzel text-cream text-sm mb-4">Wisdom</div>
              <ul className="space-y-2 text-[rgba(240,232,212,0.72)] text-sm">
                <li><Link href="/pattern-destiny" className="hover:text-gold transition-colors">Shadow Work × Ba Zi</Link></li>
                <li><Link href="/human-design-bazi" className="hover:text-gold transition-colors">Human Design + Timing</Link></li>
                <li><Link href="/angel-numbers" className="hover:text-gold transition-colors">Angel Numbers Decoded</Link></li>
                <li><Link href="/manifestation-timing" className="hover:text-gold transition-colors">Manifestation Timing</Link></li>
                <li><Link href="/chakras-five-elements" className="hover:text-gold transition-colors">Chakras × Elements</Link></li>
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
