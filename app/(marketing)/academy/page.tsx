import Link from 'next/link';
import type { Metadata } from 'next';
import { ACADEMY_PATHS } from '@/content/academy/paths';

export const metadata: Metadata = {
  title: 'Oracle Academy — Free Destiny Wisdom Courses | OraDao',
  description: 'Free courses on Ba Zi, Wu Xing, Da Yun, Western astrology, Saturn Return, and the East-West fusion. Learn the real knowledge behind your OraDao reading.',
  alternates: { canonical: 'https://oradao.com/academy' },
};

const TIER_BADGE: Record<string, { label: string; color: string }> = {
  free:     { label: 'Free to start', color: 'text-jade border-[rgba(61,139,111,0.4)]' },
  seeker:   { label: 'Seeker+', color: 'text-gold border-[rgba(196,152,40,0.4)]' },
  initiate: { label: 'Initiate+', color: 'text-gold border-[rgba(196,152,40,0.5)]' },
  oracle:   { label: 'Oracle only', color: 'text-[#9B6FD4] border-[rgba(155,111,212,0.4)]' },
};

const TRADITION_COLOR: Record<string, string> = {
  eastern: 'text-jade',
  western: 'text-gold',
  fusion:  'text-[#9B6FD4]',
};

const eastern = ACADEMY_PATHS.filter(p => p.tradition === 'eastern');
const western = ACADEMY_PATHS.filter(p => p.tradition === 'western');
const fusion  = ACADEMY_PATHS.filter(p => p.tradition === 'fusion');

function PathCard({ path }: { path: typeof ACADEMY_PATHS[0] }) {
  const tier = TIER_BADGE[path.accessTier] ?? TIER_BADGE.free;
  const tradColor = TRADITION_COLOR[path.tradition] ?? 'text-gold';
  return (
    <Link href={`/academy/${path.slug}`} className="oracle-card rounded-sm p-6 flex flex-col group hover:border-[rgba(196,152,40,0.4)] transition-all">
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{path.icon}</span>
        <span className={`text-xs border px-2 py-0.5 font-cinzel ${tier.color}`}>{tier.label}</span>
      </div>
      <div className={`font-noto-sc text-sm mb-1 ${tradColor}`}>{path.subtitle}</div>
      <h3 className="font-cinzel text-cream text-base leading-snug mb-3 group-hover:text-gold transition-colors">{path.title}</h3>
      <p className="text-[rgba(240,232,212,0.6)] text-xs leading-relaxed mb-4 flex-1">{path.description}</p>
      <div className="flex items-center justify-between text-xs text-[rgba(240,232,212,0.45)] mt-auto pt-3 border-t border-[rgba(196,152,40,0.08)]">
        <span>{path.lessonCount} lessons</span>
        <span>~{path.estimatedMinutes} min</span>
        <span className="text-gold font-cinzel group-hover:underline">{path.freeUpTo > 0 ? `${path.freeUpTo} free →` : 'Start →'}</span>
      </div>
    </Link>
  );
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
    { '@type': 'ListItem', position: 2, name: 'Academy', item: 'https://oradao.com/academy' },
  ],
};

export default function AcademyIndexPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="min-h-screen bg-deep text-cream">
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(196,152,40,0.1)] bg-[rgba(7,7,12,0.95)] backdrop-blur-sm px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="font-noto-sc text-gold text-xl">神諭之道</span>
            <span className="font-cinzel text-cream text-sm hidden sm:block">OraDao</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/academy/quiz/day-master" className="text-jade text-sm font-cinzel hover:text-gold transition-colors hidden md:block">Find Your Element →</Link>
            <Link href="/reading/free" className="bg-gold text-deep px-5 py-2 text-sm font-cinzel font-bold hover:bg-[#d4a830] transition-all">Free Reading</Link>
          </div>
        </nav>

        <div className="pt-20 max-w-6xl mx-auto px-6 py-16">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="font-noto-sc text-gold text-4xl mb-4">神諭學院</div>
            <h1 className="font-cinzel text-cream text-3xl md:text-4xl mb-4">Oracle Academy</h1>
            <p className="text-[rgba(240,232,212,0.65)] max-w-2xl mx-auto leading-relaxed mb-8">
              From complete beginner to confident chart reader. Free courses on Ba Zi, Western astrology,
              and the East × West fusion — the real knowledge behind your Oracle reading.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/academy/quiz/day-master"
                className="bg-gold text-deep px-6 py-3 font-cinzel text-sm font-bold hover:bg-[#d4a830] transition-all">
                Find Your Element (Free Quiz) →
              </Link>
              <Link href="#eastern"
                className="border border-[rgba(196,152,40,0.4)] text-gold px-6 py-3 font-cinzel text-sm hover:border-gold transition-all">
                Browse All Courses
              </Link>
            </div>
          </div>

          {/* Quick start cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
            {[
              { icon: '🌱', label: 'Complete Beginner?', desc: 'Start with Ba Zi basics — 8 min first lesson', href: '/academy/ba-zi-four-pillars/what-is-ba-zi', cta: 'Start here' },
              { icon: '🔮', label: 'Find Your Element', desc: 'Discover your Day Master in 3 minutes', href: '/academy/quiz/day-master', cta: 'Take quiz' },
              { icon: '🌟', label: 'Know Your Sun Sign?', desc: 'Discover what your Moon + Rising reveal', href: '/academy/natal-chart-soul-blueprint', cta: 'Dive deeper' },
            ].map(c => (
              <Link key={c.href} href={c.href}
                className="oracle-card rounded-sm p-5 flex items-center gap-4 hover:border-[rgba(196,152,40,0.4)] transition-all group">
                <span className="text-3xl flex-shrink-0">{c.icon}</span>
                <div>
                  <div className="font-cinzel text-cream text-sm mb-0.5 group-hover:text-gold transition-colors">{c.label}</div>
                  <div className="text-[rgba(240,232,212,0.55)] text-xs mb-1">{c.desc}</div>
                  <span className="text-gold text-xs font-cinzel">{c.cta} →</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Eastern Paths */}
          <section id="eastern" className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <div className="font-noto-sc text-jade text-xl">東方智慧</div>
              <h2 className="font-cinzel text-cream text-xl">Eastern Wisdom Paths</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {eastern.map(p => <PathCard key={p.slug} path={p} />)}
            </div>
          </section>

          {/* Western Paths */}
          <section id="western" className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <div className="text-gold text-xl">☉ ☽ ♄</div>
              <h2 className="font-cinzel text-cream text-xl">Western Astrology Paths</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {western.map(p => <PathCard key={p.slug} path={p} />)}
            </div>
          </section>

          {/* Fusion Paths */}
          <section id="fusion" className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="text-[#9B6FD4] text-xl">⚔</div>
              <h2 className="font-cinzel text-cream text-xl">Fusion & Advanced Studies</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {fusion.map(p => <PathCard key={p.slug} path={p} />)}
            </div>
          </section>

          {/* Interactive Quizzes */}
          <section className="mb-16">
            <h2 className="font-cinzel text-gold text-2xl text-center mb-8">Interactive Quizzes</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { slug: 'day-master', icon: '🔥', title: 'What Is Your Day Master?', desc: '8 questions → Wood, Fire, Earth, Metal, or Water' },
                { slug: 'north-node', icon: '☊', title: 'What Is Your Soul\'s Mission?', desc: '6 questions → North Node direction and purpose' },
                { slug: 'saturn', icon: '♄', title: 'What Is Your Saturn Lesson?', desc: '5 questions → Your karmic challenge and gift' },
                { slug: 'compatibility', icon: '♥', title: 'Are You Destiny Compatible?', desc: '10 questions → Elemental relationship pattern' },
                { slug: 'da-yun', icon: '🌙', title: 'Which Da Yun Are You In?', desc: '6 questions → Your current 10-year fate theme' },
              ].map(q => (
                <Link key={q.slug} href={`/academy/quiz/${q.slug}`}
                  className="oracle-card rounded-sm p-5 text-center hover:border-[rgba(196,152,40,0.4)] transition-all group">
                  <div className="text-3xl mb-2">{q.icon}</div>
                  <div className="font-cinzel text-cream text-sm mb-1 group-hover:text-gold transition-colors">{q.title}</div>
                  <div className="text-[rgba(240,232,212,0.55)] text-xs mb-3">{q.desc}</div>
                  <span className="text-gold text-xs font-cinzel border border-[rgba(196,152,40,0.3)] px-3 py-1">Start Quiz →</span>
                </Link>
              ))}
            </div>
          </section>

          {/* CTA */}
          <div className="oracle-card rounded-sm p-8 text-center">
            <div className="font-noto-sc text-gold text-2xl mb-3">神諭之道</div>
            <p className="text-[rgba(240,232,212,0.72)] mb-6 max-w-lg mx-auto">
              Academy knowledge comes alive when you see it in your own chart.
              Your free OraDao reading applies everything you&apos;re learning — instantly.
            </p>
            <Link href="/reading/free"
              className="inline-block bg-gold text-deep px-8 py-3 font-cinzel text-sm font-bold hover:bg-[#d4a830] transition-all">
              Receive Your Free Oracle Reading →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
