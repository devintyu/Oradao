import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Chakras and Five Elements: The Ancient Connection Between Energy Systems | OraDAO',
  description: 'Your blocked chakra maps to a missing element in your birth chart. Discover the ancient connection between 7 chakras and Wu Xing Five Elements.',
  keywords: ['chakras five elements', 'chakra element connection', 'root chakra earth', 'heart chakra wood', 'Wu Xing chakras', 'blocked chakra Ba Zi', 'energy system connection'],
  alternates: { canonical: 'https://oradao.com/chakra-elements' },
  openGraph: {
    title: 'Chakras and Five Elements: The Ancient Connection Between Energy Systems | OraDAO',
    description: 'Your blocked chakra maps to a missing element in your birth chart. The ancient connection between 7 chakras and Wu Xing Five Elements.',
    url: 'https://oradao.com/chakra-elements',
    siteName: 'OraDao',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chakras and Five Elements: The Ancient Connection Between Energy Systems',
    description: 'Your blocked chakra maps to a missing element in your birth chart.',
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Chakras and Five Elements: The Ancient Connection Between Energy Systems',
  description: 'Your blocked chakra maps to a missing element in your birth chart. Discover the ancient connection between 7 chakras and Wu Xing Five Elements.',
  url: 'https://oradao.com/chakra-elements',
  publisher: { '@type': 'Organization', name: 'OraDao', url: 'https://oradao.com' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
    { '@type': 'ListItem', position: 2, name: 'Chakras and Five Elements', item: 'https://oradao.com/chakra-elements' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Do chakras relate to the Chinese Five Elements?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Yes — functionally, not historically. The 7-chakra system (Vedic tradition, c. 1500 BCE) and Wu Xing Five Elements (Chinese philosophy, c. 500 BCE) evolved independently but map overlapping energetic territories. Root chakra stability corresponds to Earth element. Sacral flow corresponds to Water. Solar Plexus willpower corresponds to Fire. Heart chakra expansion corresponds to Wood. Throat chakra expression corresponds to Metal. Both systems describe the same observable phenomenon: how different qualities of life force energy manifest in distinct zones of human experience.",
      },
    },
    {
      '@type': 'Question',
      name: 'Why is my chakra blocked?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "From a Ba Zi perspective, a blocked chakra typically reflects either a deficient element (the energy is structurally absent from your birth chart) or an excessive opposing element that suppresses it. For example, a blocked Heart chakra (Wood) is often traced to excessive Metal in the chart — Metal controls Wood in the Five Element cycle. A blocked Root chakra (Earth) may reflect excessive Wood, which also controls Earth. Your Ba Zi chart provides the structural diagnosis that chakra assessment alone cannot.",
      },
    },
    {
      '@type': 'Question',
      name: 'Can Ba Zi help with chakra healing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Ba Zi provides two things chakra healing alone often lacks: a structural cause and precise timing. The structural cause — which element is deficient or blocked — tells you which chakra requires attention and why it is structurally prone to blocking. The timing tells you when the cosmic environment will most support the healing of that specific element, making your chakra work land in fertile ground rather than meeting persistent resistance.",
      },
    },
    {
      '@type': 'Question',
      name: 'Which element am I missing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "The element you are missing can only be determined accurately from your Ba Zi chart — calculated from your exact birth date, time, and location. Generic chakra tests can suggest which energy center feels blocked, which offers a clue, but the structural cause requires the full elemental analysis. A free OraDao reading calculates your complete Wu Xing elemental balance, showing you precisely which elements are absent or deficient and what that means for your energy body and life patterns.",
      },
    },
  ],
};

const CHAKRA_MAP = [
  {
    chakra: 'Root',
    sanskrit: 'Muladhara',
    element: 'Earth',
    elementChinese: '土',
    color: '#CC3333',
    blocked: 'Anxiety, insecurity, disconnection from body, financial instability',
    baziDiagnosis: 'Deficient Earth in Four Pillars; or excessive Wood overcontrolling Earth',
  },
  {
    chakra: 'Sacral',
    sanskrit: 'Svadhisthana',
    element: 'Water',
    elementChinese: '水',
    color: '#E87020',
    blocked: 'Creative blocks, emotional numbness, intimacy avoidance, rigidity',
    baziDiagnosis: 'Deficient Water; or excessive Earth damming the Water flow',
  },
  {
    chakra: 'Solar Plexus',
    sanskrit: 'Manipura',
    element: 'Fire',
    elementChinese: '火',
    color: '#C49828',
    blocked: 'Low self-worth, decision paralysis, chronic people-pleasing',
    baziDiagnosis: 'Deficient Fire; or excessive Water extinguishing Fire; weak Yang energy',
  },
  {
    chakra: 'Heart',
    sanskrit: 'Anahata',
    element: 'Wood',
    elementChinese: '木',
    color: '#3D8B6F',
    blocked: 'Grief, resentment, inability to give or receive love, isolation',
    baziDiagnosis: 'Deficient Wood; or excessive Metal chopping Wood; suppressed growth energy',
  },
  {
    chakra: 'Throat',
    sanskrit: 'Vishuddha',
    element: 'Metal',
    elementChinese: '金',
    color: '#4488BB',
    blocked: 'Inability to speak truth, over-explaining, silencing of authentic voice',
    baziDiagnosis: 'Deficient Metal; or excessive Fire melting Metal; lack of precision and authority',
  },
];

export default function ChakraElementsPage() {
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
              <span className="text-gold">Chakras & Five Elements</span>
            </nav>
          </div>

          <section className="py-16 px-6 text-center bg-[radial-gradient(ellipse_at_center,_rgba(80,60,160,0.08)_0%,_rgba(7,7,12,1)_70%)]">
            <div className="max-w-4xl mx-auto">
              <div className="text-[rgba(160,120,220,0.7)] text-xs font-cinzel tracking-widest uppercase mb-4">Chakras × Wu Xing — Two Maps, One Territory</div>
              <h1 className="font-cinzel text-cream text-3xl md:text-5xl leading-tight mb-6">
                Your Blocked Chakra<br />
                <span className="text-gold">Has a Root Cause</span>
              </h1>
              <p className="text-[rgba(240,232,212,0.7)] text-lg max-w-2xl mx-auto leading-relaxed mb-4">
                Chakra practices treat the symptom. Ba Zi reveals the structural cause — which element in your birth chart is missing, deficient, or suppressed, and why the same chakra keeps blocking.
              </p>
              <p className="text-[rgba(240,232,212,0.5)] text-sm max-w-xl mx-auto leading-relaxed mb-8">
                Two ancient traditions. One energy body. The diagnosis you've been missing.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Find My Missing Element Free →
              </Link>
            </div>
          </section>

          <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">

            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-5">Why Chakra Work Alone Often Isn't Enough</h2>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  You can do the yoga. The breathwork. The crystals. The meditations. And the same chakra keeps blocking, month after month, year after year.
                </p>
                <p>
                  This is not a failure of practice. It is a structural issue. Your energy body has a <strong className="text-cream">birth chart constitution</strong> — a specific elemental composition baked in at the moment of your first breath. If your chart has almost no Wood, your Heart chakra will face a structural headwind that no amount of green crystals will permanently resolve without addressing the elemental root.
                </p>
                <div className="border-l-2 border-jade pl-5 py-2 my-4">
                  <p className="text-jade italic font-medium">
                    "Ba Zi doesn't replace chakra practices — it completes them. It provides the diagnosis so the practice can target the actual structural cause."
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-cinzel text-gold text-2xl mb-3 text-center">Chakra–Element Correspondence Map</h2>
              <p className="text-[rgba(240,232,212,0.55)] text-sm text-center mb-8 max-w-2xl mx-auto">
                Each of the primary five chakras maps to a Wu Xing element. A deficient element in your Ba Zi signals the corresponding chakra's structural weakness.
              </p>
              <div className="space-y-4">
                {CHAKRA_MAP.map(c => (
                  <div key={c.chakra} className="oracle-card rounded-sm p-6">
                    <div className="flex flex-col md:flex-row gap-5">
                      <div className="flex-shrink-0 flex md:flex-col items-center gap-3 md:gap-1 md:w-28 md:text-center">
                        <div
                          className="w-9 h-9 rounded-full border-2 flex-shrink-0"
                          style={{ background: `${c.color}22`, borderColor: `${c.color}77` }}
                        />
                        <div>
                          <div className="font-cinzel text-cream text-sm font-semibold">{c.chakra}</div>
                          <div className="text-[rgba(240,232,212,0.4)] text-xs italic">{c.sanskrit}</div>
                        </div>
                      </div>
                      <div className="flex-shrink-0 text-center md:w-20 md:border-l md:border-[rgba(196,152,40,0.1)] md:pl-4">
                        <div className="font-noto-sc text-jade text-2xl">{c.elementChinese}</div>
                        <div className="text-jade text-xs font-cinzel mt-1">{c.element}</div>
                      </div>
                      <div className="flex-1 md:border-l md:border-[rgba(196,152,40,0.1)] md:pl-5 space-y-2">
                        <div>
                          <span className="text-[rgba(180,80,80,0.85)] text-xs font-cinzel uppercase tracking-wider">Blocked Signs: </span>
                          <span className="text-[rgba(240,232,212,0.65)] text-xs">{c.blocked}</span>
                        </div>
                        <div>
                          <span className="text-jade text-xs font-cinzel uppercase tracking-wider">Ba Zi Root Cause: </span>
                          <span className="text-[rgba(240,232,212,0.6)] text-xs">{c.baziDiagnosis}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-5">The Diagnosis Ba Zi Provides</h2>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  When Ba Zi practitioners examine your Four Pillars, they identify not just which elements are absent — but <strong className="text-cream">which element is actively suppressing another</strong> through the control cycle. Metal controls Wood (Heart chakra). Water controls Fire (Solar Plexus). Wood controls Earth (Root chakra). Fire controls Metal (Throat chakra). Earth controls Water (Sacral chakra).
                </p>
                <p>
                  This means a blocked chakra is not always caused by deficiency — it may be caused by excess of the controlling element. Your chart reveals the exact mechanism. Your practice can then target the root rather than the symptom.
                </p>
                <p>
                  Additionally, Ba Zi timing tells you <em className="text-gold not-italic font-medium">when</em> the cosmic environment will naturally support the recovery of a deficient element — creating a window where your chakra work will produce lasting results rather than temporary relief.
                </p>
              </div>
            </section>

            <section aria-label="Frequently Asked Questions">
              <h2 className="font-cinzel text-gold text-2xl mb-6 text-center">Questions About Chakras & Five Elements</h2>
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
              <Link href="/chakras-five-elements" className="oracle-card rounded-sm p-6 hover:border-[rgba(196,152,40,0.4)] transition-all group">
                <div className="font-cinzel text-gold text-sm mb-2 group-hover:text-[#d4a830]">Full Chakras × Five Elements Deep Dive →</div>
                <p className="text-[rgba(240,232,212,0.6)] text-xs leading-relaxed">The complete 7-chakra to 5-element mapping with practices, Ba Zi indicators, and timing guidance for each energy center.</p>
              </Link>
              <Link href="/reading/free" className="oracle-card rounded-sm p-6 hover:border-[rgba(196,152,40,0.4)] transition-all group bg-[rgba(196,152,40,0.05)]">
                <div className="font-cinzel text-gold text-sm mb-2 group-hover:text-[#d4a830]">Calculate Your Elemental Balance →</div>
                <p className="text-[rgba(240,232,212,0.6)] text-xs leading-relaxed">Your free Ba Zi reading reveals which elements are deficient — and by extension, which energy centers carry structural blockage.</p>
              </Link>
            </div>

            <section className="oracle-card rounded-sm p-10 text-center border-[rgba(80,60,160,0.3)]">
              <div className="font-noto-sc text-jade text-3xl mb-4">脈輪</div>
              <h2 className="font-cinzel text-cream text-2xl mb-4">Find Your Missing Element</h2>
              <p className="text-[rgba(240,232,212,0.65)] max-w-xl mx-auto mb-8 leading-relaxed">
                Your free Ba Zi reading calculates your exact Wu Xing balance — revealing which elements are missing or suppressed, and therefore which chakras carry structural blockage specific to your birth chart.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Free Reading — Diagnose My Energy Centers →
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
