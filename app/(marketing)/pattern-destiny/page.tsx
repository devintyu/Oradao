import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shadow Work Meets Ba Zi: Decode Your Recurring Life Patterns | OraDao',
  description: "Your shadow patterns aren't random. Discover how Ba Zi's Five Elements reveal the elemental root behind every recurring struggle — and the exact timing to transform them.",
  keywords: ['shadow work', 'Ba Zi', 'five elements', 'recurring patterns', 'Jung archetypes', 'Chinese astrology', 'destiny', 'Wu Xing'],
  alternates: { canonical: 'https://oradao.com/pattern-destiny' },
  openGraph: {
    title: 'Shadow Work Meets Ba Zi: Decode Your Recurring Life Patterns | OraDao',
    description: "Your shadow patterns aren't random. Discover how Ba Zi's Five Elements reveal the elemental root behind every recurring struggle.",
    url: 'https://oradao.com/pattern-destiny',
    siteName: 'OraDao',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shadow Work Meets Ba Zi: Decode Your Recurring Life Patterns',
    description: "Your shadow patterns aren't random. Ba Zi reveals the elemental root behind every recurring struggle.",
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Shadow Work Meets Ba Zi: Decode Your Recurring Life Patterns',
  description: "Your shadow patterns aren't random. Discover how Ba Zi's Five Elements reveal the elemental root behind every recurring struggle.",
  url: 'https://oradao.com/pattern-destiny',
  publisher: { '@type': 'Organization', name: 'OraDao', url: 'https://oradao.com' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
    { '@type': 'ListItem', position: 2, name: 'Shadow Work & Ba Zi', item: 'https://oradao.com/pattern-destiny' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How does shadow work connect to Ba Zi Five Elements?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Jung's shadow represents the unconscious patterns we suppress. Ba Zi's Five Elements reveal the elemental imbalance driving those patterns. A person with excessive Fire and no Water often exhibits the Shadow of Inflation — grandiosity, burnout, and overreach. Ba Zi gives shadow work a structural, elemental cause rather than a purely psychological one.",
      },
    },
    {
      '@type': 'Question',
      name: 'What is the Shadow of Stagnation in Ba Zi?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Shadow of Stagnation corresponds to Wood element imbalance — either excessive Wood (rigid ambition without release) or deficient Wood (inability to grow and expand). People stuck in repetitive creative blocks, procrastination cycles, or career plateau patterns often have a Wood imbalance that shadow work alone cannot resolve without addressing the elemental root.',
      },
    },
    {
      '@type': 'Question',
      name: 'When is the best time to do shadow work according to Ba Zi?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Ba Zi timing reveals when your elemental environment is most supportive of shadow integration. Water years and months create ideal conditions for deep introspective work — the Water element governs wisdom, depth, and the unconscious. Metal periods are excellent for releasing and cutting away what no longer serves. Your personal Da Yun (ten-year fate cycle) determines your macro shadow work window.",
      },
    },
    {
      '@type': 'Question',
      name: 'Can Ba Zi predict when a shadow pattern will transform?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Ba Zi doesn't predict outcomes — it reveals timing windows. When your Da Yun or annual pillar introduces the balancing element to a chronic imbalance, the conditions for transformation become highly favorable. A person carrying the Shadow of Rigidity (Metal excess) entering a Fire Da Yun will find that period naturally dissolves the rigidity. Knowing this timing allows conscious shadow work to align with elemental support.",
      },
    },
  ],
};

const ELEMENTS = [
  {
    element: 'Fire',
    chinese: '火',
    shadow: 'Shadow of Inflation',
    pattern: 'Grandiosity, burnout, overreach, scattered brilliance',
    baziRoot: 'Excessive Fire, weak Water (no containment)',
    solution: 'Water Da Yun, Water year — cooling and depth',
  },
  {
    element: 'Water',
    chinese: '水',
    shadow: 'Shadow of Dissolution',
    pattern: 'Boundaries collapse, identity drift, chronic withdrawal',
    baziRoot: 'Excessive Water, weak Earth (no container)',
    solution: 'Earth period — grounding and form',
  },
  {
    element: 'Wood',
    chinese: '木',
    shadow: 'Shadow of Stagnation',
    pattern: 'Creative blocks, procrastination, resentment loops',
    baziRoot: 'Deficient or blocked Wood, Metal excess',
    solution: 'Wood-Fire windows — growth and activation',
  },
  {
    element: 'Metal',
    chinese: '金',
    shadow: 'Shadow of Rigidity',
    pattern: 'Perfectionism, control, emotional suppression',
    baziRoot: 'Excessive Metal, weak Fire (no melting)',
    solution: 'Fire Da Yun — softening and transformation',
  },
  {
    element: 'Earth',
    chinese: '土',
    shadow: 'Shadow of Codependency',
    pattern: 'Enmeshment, over-giving, self-erasure',
    baziRoot: 'Excessive Earth, weak Wood (no boundaries)',
    solution: 'Wood period — individuation and structure',
  },
];

export default function PatternDestinyPage() {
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
              <span className="text-gold">Shadow Work & Ba Zi</span>
            </nav>
          </div>

          {/* Hero */}
          <section className="py-16 px-6 text-center bg-[radial-gradient(ellipse_at_center,_rgba(156,120,200,0.06)_0%,_rgba(7,7,12,1)_70%)]">
            <div className="max-w-4xl mx-auto">
              <div className="text-[rgba(156,120,200,0.8)] text-xs font-cinzel tracking-widest uppercase mb-4">Shadow Work × Ba Zi Fusion</div>
              <h1 className="font-cinzel text-cream text-3xl md:text-5xl leading-tight mb-6">
                Your Patterns Have an<br />
                <span className="text-gold">Elemental Cause</span>
              </h1>
              <p className="text-[rgba(240,232,212,0.7)] text-lg max-w-2xl mx-auto leading-relaxed mb-8">
                Shadow work names your recurring struggles. Ba Zi reveals <em className="text-gold not-italic font-medium">why they exist structurally</em> — and the exact windows in time when transformation becomes possible.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Discover Your Pattern's Elemental Root →
              </Link>
            </div>
          </section>

          <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">

            {/* What Shadow Work Misses */}
            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-6">What Shadow Work Misses</h2>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  Jungian shadow work is profound — and incomplete. It identifies the pattern, names the wound, and invites integration. But it cannot answer two essential questions:
                </p>
                <ul className="space-y-3 pl-4">
                  <li className="flex items-start gap-3">
                    <span className="text-gold mt-1 flex-shrink-0">◆</span>
                    <span><strong className="text-cream">Why does this specific pattern recur?</strong> Not the psychological why — the structural why. What in your constitution keeps generating this experience?</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gold mt-1 flex-shrink-0">◆</span>
                    <span><strong className="text-cream">When will conditions favor transformation?</strong> Shadow work has no timing dimension. It operates in psychological time, not cosmic time.</span>
                  </li>
                </ul>
                <p>
                  Ba Zi answers both. Your Four Pillars reveal the elemental imbalance driving every shadow pattern. Your Da Yun timeline shows when the cosmic environment shifts to support — or challenge — that transformation.
                </p>
              </div>
            </section>

            {/* Five Elements + Jung Archetypes */}
            <section>
              <h2 className="font-cinzel text-gold text-2xl mb-6 text-center">Five Elements as Archetypal Shadows</h2>
              <p className="text-[rgba(240,232,212,0.65)] text-sm text-center mb-8 max-w-2xl mx-auto">
                Jung described universal patterns living in the collective unconscious. The Five Elements map these same patterns — encoded in your birth chart as structural imbalances rather than psychological metaphors.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[rgba(196,152,40,0.2)]">
                      <th className="font-cinzel text-gold text-left py-3 px-4">Element</th>
                      <th className="font-cinzel text-gold text-left py-3 px-4">Jung Shadow</th>
                      <th className="font-cinzel text-gold text-left py-3 px-4">Recurring Pattern</th>
                      <th className="font-cinzel text-gold text-left py-3 px-4">Ba Zi Root</th>
                      <th className="font-cinzel text-gold text-left py-3 px-4">Timing Solution</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ELEMENTS.map((row, i) => (
                      <tr key={row.element} className={`border-b border-[rgba(196,152,40,0.08)] ${i % 2 === 0 ? 'bg-[rgba(196,152,40,0.02)]' : ''}`}>
                        <td className="py-3 px-4">
                          <span className="font-noto-sc text-jade text-base mr-2">{row.chinese}</span>
                          <span className="font-cinzel text-cream text-xs">{row.element}</span>
                        </td>
                        <td className="py-3 px-4 text-[rgba(156,120,200,0.9)] text-xs">{row.shadow}</td>
                        <td className="py-3 px-4 text-[rgba(240,232,212,0.65)] text-xs leading-relaxed">{row.pattern}</td>
                        <td className="py-3 px-4 text-[rgba(240,232,212,0.55)] text-xs leading-relaxed">{row.baziRoot}</td>
                        <td className="py-3 px-4 text-jade text-xs leading-relaxed">{row.solution}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* When to Do Shadow Work */}
            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-6">When to Do Shadow Work: Ba Zi Timing Windows</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    window: 'Water Years & Months',
                    chinese: '水',
                    timing: 'Depth & the Unconscious',
                    desc: 'Water governs wisdom, depth, and the subconscious. Water periods open the inner world — ideal for journaling, therapy, and shadow integration work.',
                  },
                  {
                    window: 'Metal Periods',
                    chinese: '金',
                    timing: 'Release & Cutting Away',
                    desc: 'Metal brings precision and elimination. Use Metal windows to cut shadow attachments — identify what must be released and make clean separations.',
                  },
                  {
                    window: 'Wood Activation',
                    chinese: '木',
                    timing: 'Growth After Integration',
                    desc: 'Once shadow material is integrated, Wood energy drives forward movement. Plant new patterns during Wood windows — they will grow with structural support.',
                  },
                  {
                    window: 'Da Yun Transitions',
                    chinese: '大運',
                    timing: 'Decade-Level Shadow Gates',
                    desc: 'The first 2–3 years of a new Da Yun often surface the shadow material of the previous decade. This is the deepest shadow work window — major integration is possible.',
                  },
                ].map(w => (
                  <div key={w.window} className="border border-[rgba(196,152,40,0.15)] rounded-sm p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-noto-sc text-jade text-xl">{w.chinese}</span>
                      <div>
                        <div className="font-cinzel text-cream text-sm">{w.window}</div>
                        <div className="text-gold text-xs">{w.timing}</div>
                      </div>
                    </div>
                    <p className="text-[rgba(240,232,212,0.65)] text-sm leading-relaxed">{w.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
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

            {/* CTA */}
            <section className="oracle-card rounded-sm p-10 text-center border-[rgba(156,120,200,0.3)]">
              <div className="font-noto-sc text-jade text-3xl mb-4">五行</div>
              <h2 className="font-cinzel text-cream text-2xl mb-4">Discover Your Pattern's Elemental Root</h2>
              <p className="text-[rgba(240,232,212,0.65)] max-w-xl mx-auto mb-8 leading-relaxed">
                Your free Ba Zi reading reveals your dominant element, primary elemental imbalance, and the specific shadow pattern it generates — plus your current timing window for transformation.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Free Reading — Decode Your Shadow Element →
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
