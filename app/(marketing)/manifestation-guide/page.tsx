import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Manifestation Guide: Why Timing Makes the Law of Attraction Work | OraDao',
  description: 'The Law of Attraction works — but only in the right windows. Learn how Chinese timing intelligence reveals your personal manifestation calendar.',
  keywords: ['manifestation guide', 'law of attraction timing', 'how to manifest', 'manifestation calendar', 'Ba Zi manifestation', 'elemental windows', 'Chinese astrology manifestation'],
  alternates: { canonical: 'https://oradao.com/manifestation-guide' },
  openGraph: {
    title: 'Manifestation Guide: Why Timing Makes the Law of Attraction Work | OraDao',
    description: 'The Law of Attraction works — but only in the right windows. Learn how Chinese timing reveals your manifestation calendar.',
    url: 'https://oradao.com/manifestation-guide',
    siteName: 'OraDao',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Manifestation Guide: Why Timing Makes the Law of Attraction Work',
    description: 'The Law of Attraction works — but only in the right windows. Find your personal manifestation calendar.',
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Manifestation Guide: Why Timing Makes the Law of Attraction Work',
  description: 'The Law of Attraction works — but only in the right windows. Learn how Chinese timing intelligence reveals your personal manifestation calendar.',
  url: 'https://oradao.com/manifestation-guide',
  publisher: { '@type': 'Organization', name: 'OraDao', url: 'https://oradao.com' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
    { '@type': 'ListItem', position: 2, name: 'Manifestation Guide', item: 'https://oradao.com/manifestation-guide' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Why does manifestation fail for most people?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Manifestation fails most often for two reasons: intention misaligned with elemental identity (trying to manifest what your Day Master structurally resists), and effort applied in the wrong timing window (pushing during a period of natural resistance). A Wood Day Master manifesting during a Metal Da Yun faces structural headwinds — not because manifestation doesn't work, but because Metal naturally limits Wood. The same person in a Wood Da Yun will find identical intentions materialize with far less effort.",
      },
    },
    {
      '@type': 'Question',
      name: 'What is manifestation timing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Manifestation timing is the practice of aligning intention-setting and action with periods when the cosmic elemental environment supports your specific goals. In Ba Zi, your Da Yun (ten-year cycle) sets the macro climate for what can manifest in each decade. The annual Liu Nian pillar creates monthly and yearly windows within that decade. Knowing your current timing allows you to focus your manifestation energy where it will meet the least resistance and most cosmic support.",
      },
    },
    {
      '@type': 'Question',
      name: 'How do I find my personal manifestation windows?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Your personal manifestation windows are specific to your Ba Zi chart. They depend on your Day Master (which element you are), your current Da Yun (which elemental environment you are in), and your specific wealth, career, and relationship elements — which differ by Day Master type. A free OraDao reading calculates your current Da Yun and identifies the elemental windows where your intentions will land with maximum force. This is your personal manifestation calendar, not a generic one.",
      },
    },
    {
      '@type': 'Question',
      name: 'Does the Law of Attraction actually work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Research supports the core mechanisms underlying the Law of Attraction. Gabriele Oettingen's MCII studies at NYU showed that structured visualization combined with obstacle appraisal and implementation intentions produces meaningfully better outcomes than no intentional practice. The neuroscience of priming, expectation, and selective attention supports the role of focus in outcomes. Ba Zi adds a temporal layer: the cosmic elemental environment determines the amplification or dampening of those mechanisms for each person at each point in time.",
      },
    },
  ],
};

const PRINCIPLES = [
  { number: '01', chinese: '天時', title: 'Heaven Timing', element: 'All', desc: 'The correct window is the first principle. Working with the Da Yun cycle instead of against it multiplies every other principle\'s effectiveness.' },
  { number: '02', chinese: '自知', title: 'Know Your Day Master', element: 'Identity', desc: 'Intentions aligned with your Day Master\'s natural element manifest with minimal resistance. Intentions against it require extraordinary effort for ordinary results.' },
  { number: '03', chinese: '清晰', title: 'Metal Clarity', element: 'Metal', desc: 'Define your intention with Metal precision — specific, bounded, measurable. Vague intentions attract vague results. Metal periods sharpen this naturally.' },
  { number: '04', chinese: '深觀', title: 'Water Visualization', element: 'Water', desc: 'Water governs the imagination and subconscious. Visualization practices peak in potency during Water months and years — when inner imagery is most vivid and receptive.' },
  { number: '05', chinese: '感恩', title: 'Fire Gratitude', element: 'Fire', desc: 'Gratitude is a Fire practice — warmth, radiance, celebration. Gratitude journals and appreciation practices have maximum impact during Fire periods and Fire years.' },
  { number: '06', chinese: '落地', title: 'Earth Receiving', element: 'Earth', desc: 'Without Earth, manifestations arrive but cannot stabilize. Earth periods are for consolidating and grounding what has been attracted — receiving fully and letting it land.' },
  { number: '07', chinese: '行動', title: 'Wood Action', element: 'Wood', desc: 'Wood turns intention into movement. Aligned action — the physical doing — is most powerful in Wood windows, when growth energy propels effort forward naturally.' },
];

export default function ManifestationGuidePage() {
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
              <span className="text-gold">Manifestation Guide</span>
            </nav>
          </div>

          <section className="py-16 px-6 text-center bg-[radial-gradient(ellipse_at_center,_rgba(196,152,40,0.07)_0%,_rgba(7,7,12,1)_70%)]">
            <div className="max-w-4xl mx-auto">
              <div className="text-gold text-xs font-cinzel tracking-widest uppercase mb-4">Law of Attraction × Chinese Timing Intelligence</div>
              <h1 className="font-cinzel text-cream text-3xl md:text-5xl leading-tight mb-6">
                The Missing Variable<br />
                <span className="text-gold">Is Always Timing</span>
              </h1>
              <p className="text-[rgba(240,232,212,0.7)] text-lg max-w-2xl mx-auto leading-relaxed mb-4">
                The Law of Attraction is real. But it doesn't work the same for everyone at the same time — because each person has a unique personal window when their intentions land. Ba Zi reveals yours.
              </p>
              <p className="text-[rgba(240,232,212,0.5)] text-sm max-w-xl mx-auto leading-relaxed mb-8">
                Stop forcing manifestation in the wrong season. Find your window.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Find My Manifestation Windows Free →
              </Link>
            </div>
          </section>

          <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">

            <section>
              <h2 className="font-cinzel text-gold text-2xl mb-3 text-center">7 Principles with Elemental Windows</h2>
              <p className="text-[rgba(240,232,212,0.55)] text-sm text-center mb-8 max-w-2xl mx-auto">
                Each manifestation principle is amplified by a specific element. Know your current elemental environment — and know which principle to focus on now.
              </p>
              <div className="space-y-3">
                {PRINCIPLES.map(p => (
                  <div key={p.number} className="oracle-card rounded-sm p-5 flex items-start gap-5">
                    <div className="flex-shrink-0 text-center w-16">
                      <div className="text-[rgba(196,152,40,0.35)] font-cinzel text-xs mb-1">{p.number}</div>
                      <div className="font-noto-sc text-jade text-lg">{p.chinese}</div>
                    </div>
                    <div className="border-l border-[rgba(196,152,40,0.15)] pl-5">
                      <div className="font-cinzel text-cream text-sm mb-1">{p.title}</div>
                      <p className="text-[rgba(240,232,212,0.65)] text-xs leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-5">How Da Yun Creates Your Decade Theme</h2>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  The Da Yun (大運) is the ten-year fate cycle that defines the elemental environment of each decade of your life. Every ten years, you enter a new Ganzhi pillar — a new combination of Heavenly Stem and Earthly Branch that either supports or challenges your Day Master and your goals.
                </p>
                <p>
                  Most manifestation failures are decade-level timing errors. Someone pushing career expansion in a Water Da Yun (introspection, wisdom, inner development) will face relentless resistance. The same person in a Wood or Fire Da Yun will find identical effort produces extraordinary results.
                </p>
                <div className="border-l-2 border-gold pl-5 py-2 my-4">
                  <p className="text-gold italic font-medium">
                    "Your Da Yun is not your fate. It is your current season. You do not plant in winter and harvest in spring — but you can plant now if you know what season you are in."
                  </p>
                </div>
              </div>
            </section>

            <section aria-label="Frequently Asked Questions">
              <h2 className="font-cinzel text-gold text-2xl mb-6 text-center">Questions About Manifestation Timing</h2>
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
              <Link href="/manifestation-timing" className="oracle-card rounded-sm p-6 hover:border-[rgba(196,152,40,0.4)] transition-all group">
                <div className="font-cinzel text-gold text-sm mb-2 group-hover:text-[#d4a830]">Deep Manifestation Timing →</div>
                <p className="text-[rgba(240,232,212,0.6)] text-xs leading-relaxed">The full guide to Ba Zi manifestation timing — MCII framework, Da Yun macro windows, and elemental power periods.</p>
              </Link>
              <Link href="/reading/free" className="oracle-card rounded-sm p-6 hover:border-[rgba(196,152,40,0.4)] transition-all group bg-[rgba(196,152,40,0.05)]">
                <div className="font-cinzel text-gold text-sm mb-2 group-hover:text-[#d4a830]">Calculate Your Windows →</div>
                <p className="text-[rgba(240,232,212,0.6)] text-xs leading-relaxed">Your free Ba Zi reading identifies your current Da Yun and the specific elemental windows where your intentions will land hardest.</p>
              </Link>
            </div>

            <section className="oracle-card rounded-sm p-10 text-center border-[rgba(196,152,40,0.3)]">
              <div className="font-noto-sc text-jade text-3xl mb-4">天時</div>
              <h2 className="font-cinzel text-cream text-2xl mb-4">Discover Your Power Windows</h2>
              <p className="text-[rgba(240,232,212,0.65)] max-w-xl mx-auto mb-8 leading-relaxed">
                Your free Ba Zi reading reveals your current Da Yun decade, your personal manifestation element, and the specific categories of intention where your energy will produce results.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Free Reading — Find My Manifestation Windows →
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
