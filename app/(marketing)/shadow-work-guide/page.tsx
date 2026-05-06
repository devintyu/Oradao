import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shadow Work Guide: How Your Ba Zi Elements Reveal Shadow Patterns | OraDao',
  description: 'Shadow work meets Chinese astrology. Discover how your Five Element balance reveals the root cause of recurring patterns — and the exact timing to transform them.',
  keywords: ['shadow work', 'Ba Zi shadow', 'five elements shadow work', 'shadow patterns', 'Jungian shadow', 'Chinese astrology psychology', 'shadow integration timing'],
  alternates: { canonical: 'https://oradao.com/shadow-work-guide' },
  openGraph: {
    title: 'Shadow Work Guide: How Your Ba Zi Elements Reveal Shadow Patterns | OraDao',
    description: 'Shadow work meets Chinese astrology. Discover how your Five Element balance reveals the root cause of recurring patterns.',
    url: 'https://oradao.com/shadow-work-guide',
    siteName: 'OraDao',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shadow Work Guide: How Your Ba Zi Elements Reveal Shadow Patterns',
    description: 'Shadow work meets Chinese astrology. Discover how your Five Element balance reveals recurring patterns.',
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Shadow Work Guide: How Your Ba Zi Elements Reveal Shadow Patterns',
  description: 'Shadow work meets Chinese astrology. Discover how your Five Element balance reveals the root cause of recurring patterns — and the exact timing to transform them.',
  url: 'https://oradao.com/shadow-work-guide',
  publisher: { '@type': 'Organization', name: 'OraDao', url: 'https://oradao.com' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
    { '@type': 'ListItem', position: 2, name: 'Shadow Work Guide', item: 'https://oradao.com/shadow-work-guide' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is shadow work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Shadow work, rooted in Carl Jung's concept of the shadow, is the practice of becoming aware of and integrating the parts of yourself you have rejected, suppressed, or denied. The shadow is not inherently negative — it contains both destructive impulses and unrealized gifts. Shadow work involves recognizing patterns that repeat without your consent (reactive anger, compulsive behavior, self-sabotage, relationship loops) and tracing them to their source in your unconscious architecture.",
      },
    },
    {
      '@type': 'Question',
      name: 'How does Ba Zi relate to shadow work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Ba Zi provides a structural map of your shadow. Excessive elements in your chart produce the over-expressed qualities you cannot easily turn off — the shadow behaviors that appear most recognizably 'problematic.' Deficient elements produce the unexpressed qualities you avoid or deny — the shadow of unlived potential. Identifying which elements dominate your chart immediately illuminates which shadow patterns are structurally present. This is not psychology — it is elemental architecture. But it maps the same territory.",
      },
    },
    {
      '@type': 'Question',
      name: 'When should I do shadow work according to Ba Zi timing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Ba Zi timing reveals when the cosmic environment supports deep inner work versus surface action. Water periods (Water Da Yun or Water-heavy years) are the most potent for shadow work — Water governs depth, the subconscious, and the willingness to descend. Metal periods support honest self-assessment and the 'cutting away' phase of shadow integration. Wood periods are best for integration work — when insights become action and inner change begins to manifest in relationships and circumstances.",
      },
    },
    {
      '@type': 'Question',
      name: 'Can shadow patterns change permanently?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Shadow patterns do not disappear — they integrate. The goal of shadow work is not to eliminate the shadow but to bring it into conscious relationship. An integrated shadow pattern loses its compulsive power. The energy formerly locked in unconscious reactivity becomes available for conscious use. Ba Zi suggests that genuine shadow integration — not just temporary insight — tends to occur during Da Yun transitions, when the elemental environment shifts enough to support a real reorganization of the inner landscape.",
      },
    },
  ],
};

const SHADOW_ELEMENTS = [
  {
    element: 'Fire',
    chinese: '火',
    shadow: 'Inflation',
    color: '#CC4422',
    bgColor: 'rgba(200,80,40,0.08)',
    borderColor: 'rgba(200,80,40,0.2)',
    excessPattern: 'Grandiosity, constant need for attention, burning out self and others',
    deficitPattern: 'Joy suppressed, hiding, fear of being seen, chronic low energy',
    workPractice: 'Witness your need for validation without acting on it. Let stillness be enough.',
  },
  {
    element: 'Water',
    chinese: '水',
    shadow: 'Dissolution',
    color: '#3355AA',
    bgColor: 'rgba(50,80,180,0.08)',
    borderColor: 'rgba(50,80,180,0.2)',
    excessPattern: 'Isolation, paralysis by depth, fear masquerading as wisdom',
    deficitPattern: 'Shallow living, avoidance of introspection, fear of one\'s own depths',
    workPractice: 'Sit with uncertainty without resolving it. Let the depths be present without drowning.',
  },
  {
    element: 'Wood',
    chinese: '木',
    shadow: 'Stagnation',
    color: '#3D8B6F',
    bgColor: 'rgba(61,139,111,0.08)',
    borderColor: 'rgba(61,139,111,0.2)',
    excessPattern: 'Uncontrolled expansion, resentment when blocked, anger as default response',
    deficitPattern: 'Inability to begin, procrastination, living someone else\'s vision',
    workPractice: 'Acknowledge the blocked growth without forcing. What wants to grow through you, not for you?',
  },
  {
    element: 'Metal',
    chinese: '金',
    shadow: 'Rigidity',
    color: '#A8B8C8',
    bgColor: 'rgba(168,184,200,0.08)',
    borderColor: 'rgba(168,184,200,0.2)',
    excessPattern: 'Perfectionism that paralyzes, coldness, inability to accept imperfection in self or others',
    deficitPattern: 'No standards, difficulty with completion, living in chronic disorder',
    workPractice: 'Notice where your standards serve you and where they imprison you. Precision is a gift; rigidity is its shadow.',
  },
  {
    element: 'Earth',
    chinese: '土',
    shadow: 'Codependency',
    color: '#C49828',
    bgColor: 'rgba(196,152,40,0.08)',
    borderColor: 'rgba(196,152,40,0.2)',
    excessPattern: 'Chronic over-giving, inability to say no, identity merged with being needed',
    deficitPattern: 'No grounding, anxiety, inability to be present, instability in all areas',
    workPractice: 'Practice receiving without reciprocating immediately. Ground in your own presence before offering it to others.',
  },
];

export default function ShadowWorkGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="min-h-screen bg-deep text-cream">
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(196,152,40,0.1)] bg-[rgba(7,7,12,0.95)] backdrop-blur-sm px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="font-noto-sc text-gold text-xl">神諭之道</span>
            <span className="font-cinzel text-cream text-sm hidden sm:block">OraDao</span>
          </Link>
          <Link href="/reading/free" className="bg-gold text-deep px-5 py-2 text-sm font-cinzel font-bold hover:bg-[#d4a830] transition-all">
            Free Reading
          </Link>
        </nav>

        <div className="pt-20">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <nav aria-label="Breadcrumb" className="text-xs text-[rgba(240,232,212,0.45)] font-cinzel flex items-center gap-2">
              <Link href="/" className="hover:text-gold transition-colors">Home</Link>
              <span>/</span>
              <span className="text-gold">Shadow Work Guide</span>
            </nav>
          </div>

          <section className="py-16 px-6 text-center bg-[radial-gradient(ellipse_at_center,_rgba(80,40,100,0.08)_0%,_rgba(7,7,12,1)_70%)]">
            <div className="max-w-4xl mx-auto">
              <div className="text-[rgba(180,120,220,0.7)] text-xs font-cinzel tracking-widest uppercase mb-4">Shadow Work × Ba Zi Elemental Map</div>
              <h1 className="font-cinzel text-cream text-3xl md:text-5xl leading-tight mb-6">
                Your Shadow Has<br />
                <span className="text-gold">a Structure</span>
              </h1>
              <p className="text-[rgba(240,232,212,0.7)] text-lg max-w-2xl mx-auto leading-relaxed mb-4">
                Jung named the shadow. Ba Zi maps it. Your Five Element balance reveals the specific elemental patterns driving your recurring behaviors — and tells you precisely when to do the work.
              </p>
              <p className="text-[rgba(240,232,212,0.5)] text-sm max-w-xl mx-auto leading-relaxed mb-8">
                Shadow work without structural knowledge is wandering in the dark. Your chart is the map.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Map My Shadow Patterns Free →
              </Link>
            </div>
          </section>

          <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">

            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-5">What Shadow Work Actually Is</h2>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  Carl Jung described the shadow as the parts of ourselves we have disowned — through shame, fear, social conditioning, or trauma. These parts do not disappear. They go underground and operate autonomously, surfacing as reactive emotions, compulsive behaviors, and the patterns we swear we'll never repeat.
                </p>
                <p>
                  Shadow work is not therapy. It is <strong className="text-cream">deliberate engagement with what you have rejected in yourself</strong> — bringing it into the light of awareness where it can be integrated rather than projected onto others or acted out unconsciously.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-cinzel text-gold text-2xl mb-3 text-center">The Five Elemental Shadows</h2>
              <p className="text-[rgba(240,232,212,0.55)] text-sm text-center mb-8 max-w-2xl mx-auto">
                Each element, in excess or deficiency, produces a characteristic shadow pattern. Identify yours — then find the timing to work with it.
              </p>
              <div className="space-y-4">
                {SHADOW_ELEMENTS.map(el => (
                  <div
                    key={el.element}
                    className="rounded-sm p-6"
                    style={{ background: el.bgColor, border: `1px solid ${el.borderColor}` }}
                  >
                    <div className="flex flex-col md:flex-row gap-5">
                      <div className="flex-shrink-0 text-center md:w-20">
                        <div className="font-noto-sc text-3xl mb-1" style={{ color: el.color }}>{el.chinese}</div>
                        <div className="font-cinzel text-cream text-xs">{el.element}</div>
                        <div className="text-[rgba(240,232,212,0.4)] text-xs mt-1 italic">{el.shadow}</div>
                      </div>
                      <div className="flex-1 md:border-l md:border-[rgba(196,152,40,0.12)] md:pl-5 space-y-2">
                        <div>
                          <span className="text-[rgba(200,80,60,0.85)] text-xs font-cinzel uppercase tracking-wider">Excess Shadow: </span>
                          <span className="text-[rgba(240,232,212,0.65)] text-xs">{el.excessPattern}</span>
                        </div>
                        <div>
                          <span className="text-[rgba(100,120,180,0.85)] text-xs font-cinzel uppercase tracking-wider">Deficit Shadow: </span>
                          <span className="text-[rgba(240,232,212,0.65)] text-xs">{el.deficitPattern}</span>
                        </div>
                        <div className="border-t border-[rgba(196,152,40,0.1)] pt-2 mt-2">
                          <span className="text-jade text-xs font-cinzel uppercase tracking-wider">Integration Practice: </span>
                          <span className="text-[rgba(240,232,212,0.6)] text-xs italic">{el.workPractice}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-5">Why Timing Matters for Shadow Work</h2>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  Not all periods support deep inner work equally. Ba Zi timing reveals when you have the cosmic support to descend into the unconscious and bring something back — and when you should stay on the surface and act.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  {[
                    { label: 'Deep Work Periods', chinese: '水金', note: 'Water & Metal Da Yun', desc: 'Descend into the shadow. Water brings the willingness; Metal brings the discernment. These are the periods for structured shadow work, therapy, and inner excavation.' },
                    { label: 'Integration Periods', chinese: '木土', note: 'Wood & Earth Da Yun', desc: 'Embody what you found. Wood turns insight into action. Earth grounds transformation into stable new patterns. Shadow integration becomes visible in your outer life.' },
                  ].map(p => (
                    <div key={p.label} className="border border-[rgba(196,152,40,0.15)] rounded-sm p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-noto-sc text-jade text-lg">{p.chinese}</span>
                        <span className="font-cinzel text-cream text-xs">{p.label}</span>
                      </div>
                      <div className="text-gold text-xs mb-2">{p.note}</div>
                      <p className="text-[rgba(240,232,212,0.6)] text-xs leading-relaxed">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section aria-label="Frequently Asked Questions">
              <h2 className="font-cinzel text-gold text-2xl mb-6 text-center">Questions About Shadow Work & Ba Zi</h2>
              <div className="space-y-4">
                {faqSchema.mainEntity.map(q => (
                  <details key={q.name} className="oracle-card rounded-sm p-6 group">
                    <summary className="font-cinzel text-cream cursor-pointer list-none flex items-center justify-between gap-4">
                      <span>{q.name}</span>
                      <span className="text-gold text-lg flex-shrink-0 group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <p className="text-[rgba(240,232,212,0.72)] text-sm leading-relaxed mt-4">{q.acceptedAnswer.text}</p>
                  </details>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Link href="/pattern-destiny" className="oracle-card rounded-sm p-6 hover:border-[rgba(196,152,40,0.4)] transition-all group">
                <div className="font-cinzel text-gold text-sm mb-2 group-hover:text-[#d4a830]">Pattern & Destiny →</div>
                <p className="text-[rgba(240,232,212,0.6)] text-xs leading-relaxed">Explore how recurring life patterns reveal your destiny architecture — and how to interrupt cycles consciously.</p>
              </Link>
              <Link href="/reading/free" className="oracle-card rounded-sm p-6 hover:border-[rgba(196,152,40,0.4)] transition-all group bg-[rgba(196,152,40,0.05)]">
                <div className="font-cinzel text-gold text-sm mb-2 group-hover:text-[#d4a830]">Free Shadow Reading →</div>
                <p className="text-[rgba(240,232,212,0.6)] text-xs leading-relaxed">Your Ba Zi reading identifies which elemental shadows are structurally present in your chart and when to work with them.</p>
              </Link>
            </div>

            <section className="oracle-card rounded-sm p-10 text-center border-[rgba(80,40,120,0.3)]">
              <div className="font-noto-sc text-jade text-3xl mb-4">陰影</div>
              <h2 className="font-cinzel text-cream text-2xl mb-4">Know Your Shadow's Structure</h2>
              <p className="text-[rgba(240,232,212,0.65)] max-w-xl mx-auto mb-8 leading-relaxed">
                Your free Ba Zi reading reveals your elemental composition — the structural root of your shadow patterns — along with your current timing phase and what it calls forward in you.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Free Reading — Reveal My Shadow Map →
              </Link>
              <p className="text-[rgba(240,232,212,0.4)] text-xs mt-4">No card required. The Oracle speaks freely — once.</p>
            </section>

          </div>
        </div>

        <footer className="border-t border-[rgba(196,152,40,0.1)] py-8 px-6 mt-12">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <Link href="/" className="font-noto-sc text-gold text-lg">神諭之道</Link>
            <div className="flex items-center gap-6 text-sm text-[rgba(240,232,212,0.55)]">
              <Link href="/about" className="hover:text-gold transition-colors">About</Link>
              <Link href="/reading/free" className="hover:text-gold transition-colors">Free Reading</Link>
              <Link href="/pricing" className="hover:text-gold transition-colors">Pricing</Link>
            </div>
            <div className="text-[rgba(240,232,212,0.3)] text-xs">© 2025 OraDao</div>
          </div>
        </footer>
      </div>
    </>
  );
}
