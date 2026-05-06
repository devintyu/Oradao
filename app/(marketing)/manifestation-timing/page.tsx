import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Why Manifestation Fails Without Timing: Law of Attraction + Ba Zi | OraDao',
  description: 'The Law of Attraction works — but only in the right windows. Ba Zi reveals your personal manifestation timing so intentions land when the universe is listening.',
  keywords: ['manifestation timing', 'law of attraction', 'Ba Zi', 'MCII', 'power windows', 'Chinese astrology', 'Da Yun', 'intention setting'],
  alternates: { canonical: 'https://oradao.com/manifestation-timing' },
  openGraph: {
    title: 'Why Manifestation Fails Without Timing: Law of Attraction + Ba Zi | OraDao',
    description: 'The Law of Attraction works — but only in the right windows. Ba Zi reveals your personal manifestation timing.',
    url: 'https://oradao.com/manifestation-timing',
    siteName: 'OraDao',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Why Manifestation Fails Without Timing: Law of Attraction + Ba Zi',
    description: 'The Law of Attraction works — but only in the right windows. Ba Zi reveals your manifestation timing.',
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Why Manifestation Fails Without Timing: Law of Attraction + Ba Zi',
  description: 'The Law of Attraction works — but only in the right windows. Ba Zi reveals your personal manifestation timing so intentions land when the universe is listening.',
  url: 'https://oradao.com/manifestation-timing',
  publisher: { '@type': 'Organization', name: 'OraDao', url: 'https://oradao.com' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
    { '@type': 'ListItem', position: 2, name: 'Manifestation Timing', item: 'https://oradao.com/manifestation-timing' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Why does manifestation work for some people and not others?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Manifestation research (Oettingen's MCII, Dispenza's coherence studies) shows intention-setting works — but outcome rates vary dramatically by individual. Ba Zi suggests this is because elemental timing differs for each person. Someone manifesting during a supportive Da Yun cycle will experience rapid materialization. The same person using identical techniques during an opposing cycle will face sustained resistance. The practice is sound; the timing is the variable.",
      },
    },
    {
      '@type': 'Question',
      name: 'What is the best time to set intentions according to Ba Zi?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "The best manifestation windows in Ba Zi depend on what you are manifesting. Wealth intentions land most powerfully during periods when your wealth element is active — this is the Cai element specific to your Day Master. Career intentions manifest best during the Officer element period. Relationship intentions during the Companion or Officer periods. Your personal Da Yun determines the decade-level window; the annual pillar shows the year-level opening.",
      },
    },
    {
      '@type': 'Question',
      name: 'How does Ba Zi timing relate to the Law of Attraction?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "The Law of Attraction states that like attracts like — focused intention draws corresponding reality. Ba Zi adds a temporal dimension: the strength of elemental resonance between your intention and your current cosmic environment determines how quickly 'like' returns to you. During a Wood Da Yun, Wood-related intentions (growth, expansion, new projects) manifest with extraordinary speed. During a Metal period, Wood intentions face natural resistance — not because the law fails, but because the elements are not aligned.",
      },
    },
    {
      '@type': 'Question',
      name: 'What is the MCII method and how does it combine with Ba Zi?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "MCII — Mental Contrasting with Implementation Intentions — is Gabriele Oettingen's research-backed manifestation framework. It combines vivid positive visualization (the desired outcome) with honest appraisal of obstacles (mental contrasting), then specific if-then planning (implementation intentions). In Ba Zi terms: the visualization phase benefits most from Water periods (depth, imagination); the mental contrasting phase aligns with Metal energy (clarity, honest assessment); the implementation planning activates during Wood windows (growth, forward movement).",
      },
    },
  ],
};

const PRINCIPLES = [
  {
    chinese: '心智因果',
    principle: 'Mental Causation',
    baziOverlay: 'Day Master Alignment',
    desc: 'Your Day Master IS your mental causation center. Intentions aligned with your Day Master\'s natural elemental affinity manifest with far less resistance than intentions working against your constitutional nature.',
    element: 'All',
  },
  {
    chinese: '同频吸引',
    principle: 'Like Attracts Like',
    baziOverlay: 'Element Resonance Periods',
    desc: 'Resonance amplifies during periods when your chart\'s supportive elements are active in the cosmic environment. A Yang Fire Day Master during a Fire year is at peak resonance — the universe is listening most closely.',
    element: 'Fire',
  },
  {
    chinese: '意图清晰',
    principle: 'Clarity of Intent',
    baziOverlay: 'Metal Energy Windows',
    desc: 'Metal element brings precision, cutting away ambiguity. Set highly specific intentions during Metal months and years. The Metal quality of definitiveness removes the hedging that weakens most manifestation work.',
    element: 'Metal',
  },
  {
    chinese: '信念与接收',
    principle: 'Belief & Receiving',
    baziOverlay: 'Earth Stability Periods',
    desc: 'Earth element builds the container for received manifestations — the stable ground where new realities can land and take root. Without Earth energy, manifestations arrive and cannot stabilize.',
    element: 'Earth',
  },
  {
    chinese: '感恩',
    principle: 'Gratitude',
    baziOverlay: 'Fire Energy Amplification',
    desc: 'Fire is the element of joy, celebration, and radiance. Gratitude practice peaks in effectiveness during Fire periods — when the heart is cosmically open and appreciation flows as a natural energetic state.',
    element: 'Fire',
  },
  {
    chinese: '可视化',
    principle: 'Visualization',
    baziOverlay: 'Water Depth Periods',
    desc: 'Water governs the imagination, the subconscious, and depth. Visualization practices are most potent during Water months and years — when the inner world is most vivid and impressionable.',
    element: 'Water',
  },
  {
    chinese: '对齐行动',
    principle: 'Aligned Action',
    baziOverlay: 'Wood Growth Windows',
    desc: 'Wood drives forward movement, initiation, and growth. When aligned action is required — the doing phase of manifestation — Wood periods provide the cosmic propulsion that makes effort feel effortless.',
    element: 'Wood',
  },
];

const ELEMENT_COLORS: Record<string, string> = {
  'All': 'rgba(196,152,40,0.12)',
  'Fire': 'rgba(200,80,40,0.12)',
  'Metal': 'rgba(180,190,200,0.1)',
  'Earth': 'rgba(160,140,80,0.12)',
  'Water': 'rgba(50,100,180,0.12)',
  'Wood': 'rgba(61,139,111,0.12)',
};

export default function ManifestationTimingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="min-h-screen bg-deep text-cream">
        {/* Navigation */}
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
          {/* Breadcrumb */}
          <div className="max-w-4xl mx-auto px-6 py-4">
            <nav aria-label="Breadcrumb" className="text-xs text-[rgba(240,232,212,0.45)] font-cinzel flex items-center gap-2">
              <Link href="/" className="hover:text-gold transition-colors">Home</Link>
              <span>/</span>
              <span className="text-gold">Manifestation Timing</span>
            </nav>
          </div>

          {/* Hero */}
          <section className="py-16 px-6 text-center bg-[radial-gradient(ellipse_at_center,_rgba(200,160,60,0.07)_0%,_rgba(7,7,12,1)_70%)]">
            <div className="max-w-4xl mx-auto">
              <div className="text-gold text-xs font-cinzel tracking-widest uppercase mb-4">Law of Attraction × Ba Zi Fusion</div>
              <h1 className="font-cinzel text-cream text-3xl md:text-5xl leading-tight mb-6">
                Intention Without Timing<br />
                <span className="text-gold">Is Just Wishing</span>
              </h1>
              <p className="text-[rgba(240,232,212,0.7)] text-lg max-w-2xl mx-auto leading-relaxed mb-4">
                Manifestation works. Research confirms it. But outcomes are dramatically uneven — because <em className="text-gold not-italic font-medium">everyone manifests in different cosmic windows</em>. Ba Zi reveals yours.
              </p>
              <p className="text-[rgba(240,232,212,0.5)] text-sm max-w-xl mx-auto leading-relaxed mb-8">
                The same intention, the same technique, the same belief — but in the wrong Da Yun window — yields nothing. In the right window, it materializes with almost no effort.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Find Your Power Windows →
              </Link>
            </div>
          </section>

          <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">

            {/* 7 Principles */}
            <section>
              <h2 className="font-cinzel text-gold text-2xl mb-3 text-center">The 7 Principles with Ba Zi Timing Overlays</h2>
              <p className="text-[rgba(240,232,212,0.55)] text-sm text-center mb-8 max-w-2xl mx-auto">
                Each classical manifestation principle has a corresponding elemental window — when the cosmic environment amplifies that specific principle most powerfully.
              </p>
              <div className="space-y-4">
                {PRINCIPLES.map((p, i) => (
                  <div
                    key={p.principle}
                    className="rounded-sm p-6"
                    style={{ background: ELEMENT_COLORS[p.element] ?? 'rgba(196,152,40,0.08)', border: '1px solid rgba(196,152,40,0.12)' }}
                  >
                    <div className="flex flex-col md:flex-row md:items-start gap-4">
                      <div className="flex-shrink-0 text-center md:w-32">
                        <div className="text-[rgba(240,232,212,0.3)] font-cinzel text-xs mb-1">0{i + 1}</div>
                        <div className="font-noto-sc text-jade text-base mb-1">{p.chinese}</div>
                        <div className="font-cinzel text-cream text-sm">{p.principle}</div>
                      </div>
                      <div className="flex-1 md:border-l md:border-[rgba(196,152,40,0.15)] md:pl-5">
                        <div className="text-gold text-xs font-cinzel uppercase tracking-wider mb-2">Ba Zi Window: {p.baziOverlay}</div>
                        <p className="text-[rgba(240,232,212,0.72)] text-sm leading-relaxed">{p.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* MCII + Ba Zi */}
            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-6">MCII Framework + Ba Zi Timing</h2>
              <p className="text-[rgba(240,232,212,0.7)] mb-6 leading-relaxed">
                Gabriele Oettingen's MCII research at NYU demonstrated that mental contrasting combined with implementation intentions produces substantially better outcomes than pure positive thinking. Ba Zi adds a third layer: <strong className="text-cream">elemental timing</strong>.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    phase: 'M — Mental Contrasting',
                    step: 'Visualize outcome + obstacles clearly',
                    baziTime: 'Water periods (depth + honest seeing)',
                    chinese: '水',
                  },
                  {
                    phase: 'C — Commitment',
                    step: 'Decide which goals to pursue vs. release',
                    baziTime: 'Metal periods (clarity + decisive cutting)',
                    chinese: '金',
                  },
                  {
                    phase: 'II — Implementation Intentions',
                    step: 'Set if-then action plans, then execute',
                    baziTime: 'Wood periods (growth + forward action)',
                    chinese: '木',
                  },
                ].map(s => (
                  <div key={s.phase} className="border border-[rgba(196,152,40,0.15)] rounded-sm p-5">
                    <div className="font-noto-sc text-jade text-2xl mb-2">{s.chinese}</div>
                    <div className="font-cinzel text-cream text-sm mb-1">{s.phase}</div>
                    <div className="text-[rgba(240,232,212,0.6)] text-xs mb-3 leading-relaxed">{s.step}</div>
                    <div className="text-gold text-xs border-t border-[rgba(196,152,40,0.15)] pt-2">{s.baziTime}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Your Manifestation Calendar */}
            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-6">Your Manifestation Calendar: Da Yun Macro Windows</h2>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  The Da Yun (大運) ten-year fate cycle creates macro manifestation windows. Every decade, you enter a new Ganzhi environment that either amplifies or dampens specific types of intentions.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  {[
                    { decade: 'Wood Da Yun', chinese: '木運', power: 'Growth & Expansion', ideal: 'Career launches, creative projects, education, new ventures' },
                    { decade: 'Fire Da Yun', chinese: '火運', power: 'Recognition & Visibility', ideal: 'Brand building, relationships, leadership roles, public endeavors' },
                    { decade: 'Earth Da Yun', chinese: '土運', power: 'Stability & Wealth', ideal: 'Property, family foundation, long-term wealth accumulation' },
                    { decade: 'Metal Da Yun', chinese: '金運', power: 'Structure & Authority', ideal: 'Legal matters, official positions, systematic wealth building' },
                    { decade: 'Water Da Yun', chinese: '水運', power: 'Wisdom & Flow', ideal: 'Inner development, networking, travel, academic achievement' },
                  ].map(d => (
                    <div key={d.decade} className="border border-[rgba(196,152,40,0.12)] rounded-sm p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-noto-sc text-jade text-base">{d.chinese}</span>
                        <span className="font-cinzel text-cream text-sm">{d.decade}</span>
                      </div>
                      <div className="text-gold text-xs mb-1">{d.power}</div>
                      <div className="text-[rgba(240,232,212,0.55)] text-xs leading-relaxed">{d.ideal}</div>
                    </div>
                  ))}
                  <div className="border border-[rgba(196,152,40,0.12)] rounded-sm p-4 flex items-center justify-center">
                    <p className="text-[rgba(240,232,212,0.45)] text-xs text-center leading-relaxed">Your current Da Yun determines which category of intention will manifest fastest. Know your cycle — then focus your manifestation there.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section aria-label="Frequently Asked Questions">
              <h2 className="font-cinzel text-gold text-2xl mb-6 text-center">Questions About Manifestation & Ba Zi Timing</h2>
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

            {/* CTA */}
            <section className="oracle-card rounded-sm p-10 text-center border-[rgba(200,160,60,0.3)]">
              <div className="font-noto-sc text-jade text-3xl mb-4">大運</div>
              <h2 className="font-cinzel text-cream text-2xl mb-4">Find Your Power Windows</h2>
              <p className="text-[rgba(240,232,212,0.65)] max-w-xl mx-auto mb-8 leading-relaxed">
                Your free Ba Zi reading reveals your current Da Yun decade, your personal manifestation element, and the specific window types where your intentions will land with maximum force.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Free Reading — Discover Your Manifestation Windows →
              </Link>
              <p className="text-[rgba(240,232,212,0.4)] text-xs mt-4">No card required. The Oracle speaks freely — once.</p>
            </section>

          </div>
        </div>

        {/* Footer */}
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
