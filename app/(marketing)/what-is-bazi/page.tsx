import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'What is Ba Zi? Chinese Four Pillars of Destiny Explained | OraDao',
  description: "Ba Zi (八字) means 'Eight Characters' — the Chinese system that maps your destiny from birth. Learn how Four Pillars reveal your life path, timing, and potential.",
  keywords: ['what is Ba Zi', 'Four Pillars of Destiny', 'Chinese astrology', 'Ba Zi explained', 'Day Master', 'Eight Characters', 'Chinese destiny reading'],
  alternates: { canonical: 'https://oradao.com/what-is-bazi' },
  openGraph: {
    title: 'What is Ba Zi? Chinese Four Pillars of Destiny Explained | OraDao',
    description: "Ba Zi (八字) means 'Eight Characters' — the Chinese system that maps your destiny from birth.",
    url: 'https://oradao.com/what-is-bazi',
    siteName: 'OraDao',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'What is Ba Zi? Chinese Four Pillars of Destiny Explained',
    description: "Ba Zi (八字) means 'Eight Characters' — the Chinese system that maps your destiny from birth.",
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'What is Ba Zi? Chinese Four Pillars of Destiny Explained',
  description: "Ba Zi (八字) means 'Eight Characters' — the Chinese system that maps your destiny from birth.",
  url: 'https://oradao.com/what-is-bazi',
  publisher: { '@type': 'Organization', name: 'OraDao', url: 'https://oradao.com' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
    { '@type': 'ListItem', position: 2, name: 'What is Ba Zi', item: 'https://oradao.com/what-is-bazi' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is Ba Zi (八字)?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Ba Zi literally means 'Eight Characters' in Chinese. It is the classical Chinese destiny analysis system built from your birth date and time. The eight characters come from four Pillars — Year, Month, Day, and Hour — each expressed as a two-character Ganzhi combination (one Heavenly Stem and one Earthly Branch). These eight characters encode your elemental composition, personality, timing cycles, and life potential.",
      },
    },
    {
      '@type': 'Question',
      name: 'How is Ba Zi different from Western astrology?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Western astrology maps planetary positions at birth to describe personality and life themes. Ba Zi maps the Ganzhi calendar system — the cyclical interplay of ten Heavenly Stems and twelve Earthly Branches — to reveal elemental composition and destiny timing. The key difference: Ba Zi is deeply focused on timing through Da Yun (ten-year cycles) and Liu Nian (annual pillars), while Western astrology emphasizes archetypal identity. OraDao uses both simultaneously for the most complete picture.",
      },
    },
    {
      '@type': 'Question',
      name: 'Do I need my exact birth time for Ba Zi?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Your birth time determines the Hour Pillar — one of the Four Pillars. Without it, three pillars (Year, Month, Day) can still be calculated accurately, providing around 75% of a full reading. The Hour Pillar adds precision to your elemental balance, hidden stems, and specific life area timing. If you have your birth certificate or know your approximate birth time window, that is sufficient. OraDao calculates the most probable chart when an exact hour is unavailable.",
      },
    },
    {
      '@type': 'Question',
      name: 'Is Ba Zi fortune telling?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Ba Zi is not fortune telling in the popular sense — it does not predict specific events as inevitable. Instead, it reveals the energetic terrain of your life: periods of natural support versus natural resistance, areas of innate strength, and cycles where specific types of effort will succeed. Think of it as a tide chart for your life. The tides themselves are knowable; what you do with them is always your choice.",
      },
    },
  ],
};

const PILLARS = [
  { name: 'Year Pillar', chinese: '年柱', desc: 'Your ancestral inheritance, early childhood environment, outer personality layer — how the world first perceives you.' },
  { name: 'Month Pillar', chinese: '月柱', desc: 'Your career drive, parent relationship, and the dominant energetic force shaping your working life and ambitions.' },
  { name: 'Day Pillar', chinese: '日柱', desc: 'Your Day Master — the core self. The Heavenly Stem of this pillar IS you: your fundamental nature, identity, and how you relate to others.' },
  { name: 'Hour Pillar', chinese: '時柱', desc: 'Your inner world, hidden desires, children or creative legacy, and the destiny you build in the second half of life.' },
];

export default function WhatIsBaziPage() {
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
              <span className="text-gold">What is Ba Zi</span>
            </nav>
          </div>

          <section className="py-16 px-6 text-center bg-[radial-gradient(ellipse_at_center,_rgba(196,152,40,0.07)_0%,_rgba(7,7,12,1)_70%)]">
            <div className="max-w-4xl mx-auto">
              <div className="text-gold text-xs font-cinzel tracking-widest uppercase mb-4">Ancient Chinese Destiny Science</div>
              <h1 className="font-cinzel text-cream text-3xl md:text-5xl leading-tight mb-6">
                What is Ba Zi?<br />
                <span className="text-gold">Eight Characters, One Life</span>
              </h1>
              <p className="text-[rgba(240,232,212,0.7)] text-lg max-w-2xl mx-auto leading-relaxed mb-8">
                Ba Zi (八字) — "Eight Characters" — is the 5,000-year-old Chinese system that encodes your entire destiny in the four time pillars of your birth: Year, Month, Day, and Hour.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Read My Ba Zi Chart Free →
              </Link>
            </div>
          </section>

          <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">

            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-6">The Four Pillars of Destiny</h2>
              <p className="text-[rgba(240,232,212,0.7)] mb-6 leading-relaxed">
                Your birth moment is encoded in the Ganzhi calendar as four two-character combinations — the Four Pillars. Each pillar describes a different dimension of your life and character.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PILLARS.map(p => (
                  <div key={p.name} className="border border-[rgba(196,152,40,0.15)] rounded-sm p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-noto-sc text-jade text-2xl">{p.chinese}</span>
                      <span className="font-cinzel text-cream text-sm">{p.name}</span>
                    </div>
                    <p className="text-[rgba(240,232,212,0.65)] text-xs leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-6">The Day Master: Your Core Self</h2>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  At the center of your Ba Zi chart is the <strong className="text-cream">Day Master</strong> — the Heavenly Stem of your Day Pillar. There are ten possible Day Masters, each corresponding to one of the Five Elements in its Yang or Yin form.
                </p>
                <div className="border-l-2 border-gold pl-5 py-2 my-4">
                  <p className="text-gold italic font-medium">
                    "The Day Master does not describe who you try to be. It describes who you are — your fundamental energetic nature, your instinctive way of processing the world."
                  </p>
                </div>
                <p>
                  A Yang Wood (甲) Day Master is expansive, visionary, and driven to grow upward like a great tree. A Yin Water (癸) Day Master flows like morning dew — perceptive, adaptive, collecting wisdom in stillness. Understanding your Day Master is the first key to self-knowledge that Ba Zi offers.
                </p>
              </div>
            </section>

            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-5">How Ba Zi Differs from Western Astrology</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="border border-[rgba(196,152,40,0.2)] rounded-sm p-5">
                  <div className="font-noto-sc text-jade text-base mb-2">八字 Ba Zi</div>
                  <ul className="space-y-2 text-[rgba(240,232,212,0.65)] text-xs leading-relaxed">
                    <li>Based on the Ganzhi (干支) cyclical calendar</li>
                    <li>Core identity = Day Master element</li>
                    <li>Timing via Da Yun ten-year cycles</li>
                    <li>Reads elemental interactions and flows</li>
                    <li>Highly precise for timing life decisions</li>
                  </ul>
                </div>
                <div className="border border-[rgba(196,152,40,0.2)] rounded-sm p-5">
                  <div className="font-cinzel text-[rgba(196,152,40,0.7)] text-sm mb-2">☽ Western Astrology</div>
                  <ul className="space-y-2 text-[rgba(240,232,212,0.65)] text-xs leading-relaxed">
                    <li>Based on planetary positions at birth</li>
                    <li>Core identity = Sun, Moon, Rising signs</li>
                    <li>Timing via transits, progressions, returns</li>
                    <li>Reads archetypal planetary energies</li>
                    <li>Deeply rich for psychological insight</li>
                  </ul>
                </div>
              </div>
              <p className="text-[rgba(240,232,212,0.5)] text-xs mt-5 leading-relaxed">
                OraDao uses both systems simultaneously. The synthesis reveals what neither tradition can show alone.
              </p>
            </section>

            <section aria-label="Frequently Asked Questions">
              <h2 className="font-cinzel text-gold text-2xl mb-6 text-center">Questions About Ba Zi</h2>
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

            <section className="oracle-card rounded-sm p-10 text-center">
              <div className="font-noto-sc text-jade text-3xl mb-4">八字</div>
              <h2 className="font-cinzel text-cream text-2xl mb-4">Calculate Your Four Pillars Free</h2>
              <p className="text-[rgba(240,232,212,0.65)] max-w-xl mx-auto mb-8 leading-relaxed">
                Your free OraDao reading calculates your complete Ba Zi chart — Day Master, elemental balance, current Da Yun cycle — fused with your Western natal chart into one unified Destiny Profile.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Free Ba Zi Reading →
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
