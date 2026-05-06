import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Birth Chart Calculator: Ba Zi + Western Astrology Combined | OraDao',
  description: 'Calculate your complete birth chart free — both Chinese Ba Zi Four Pillars AND Western natal chart analyzed together. Discover your Day Master, elements, and destiny timing.',
  keywords: ['birth chart calculator', 'free birth chart', 'Ba Zi calculator', 'Four Pillars calculator', 'natal chart', 'Day Master', 'Chinese astrology calculator'],
  alternates: { canonical: 'https://oradao.com/birth-chart-calculator' },
  openGraph: {
    title: 'Free Birth Chart Calculator: Ba Zi + Western Astrology Combined | OraDao',
    description: 'Calculate your complete birth chart free — Ba Zi Four Pillars AND Western natal chart together.',
    url: 'https://oradao.com/birth-chart-calculator',
    siteName: 'OraDao',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Birth Chart Calculator: Ba Zi + Western Astrology Combined',
    description: 'Calculate your complete birth chart free — Ba Zi Four Pillars AND Western natal chart together.',
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Free Birth Chart Calculator: Ba Zi + Western Astrology Combined',
  description: 'Calculate your complete birth chart free — both Chinese Ba Zi Four Pillars AND Western natal chart analyzed together.',
  url: 'https://oradao.com/birth-chart-calculator',
  publisher: { '@type': 'Organization', name: 'OraDao', url: 'https://oradao.com' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
    { '@type': 'ListItem', position: 2, name: 'Birth Chart Calculator', item: 'https://oradao.com/birth-chart-calculator' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is the OraDao birth chart calculator free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Yes. Your first complete reading is entirely free — no credit card, no trial. You receive a full Ba Zi Four Pillars chart, complete Western natal analysis, Wu Xing elemental balance, Day Master identification, current Da Yun cycle, and Oracle synthesis. This is not a truncated preview. It is a complete dual-tradition reading.",
      },
    },
    {
      '@type': 'Question',
      name: 'What information do I need to calculate my birth chart?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "You need your date of birth (day, month, year), your birth location (city or country), and ideally your birth time. The birth time determines your Hour Pillar in Ba Zi and your Rising sign in Western astrology — the most personally specific layers of your chart. Without a birth time, the calculator still produces a highly meaningful three-pillar Ba Zi reading and your Sun and Moon signs.",
      },
    },
    {
      '@type': 'Question',
      name: 'What will I learn from my birth chart reading?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Your reading reveals your Day Master (the elemental identity at the core of your Ba Zi), your Wu Xing elemental balance (which elements are excessive or deficient), your Western Sun, Moon, and Rising signs, your current Da Yun ten-year cycle and what it means for your life, your North Node karmic direction, and how the two systems synthesize into a unified picture of your current life phase and its specific opportunities.",
      },
    },
    {
      '@type': 'Question',
      name: 'How accurate is an AI-generated birth chart reading?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "OraDao's engine performs the same Ganzhi calculations used by trained Ba Zi practitioners and the same planetary calculations used by professional Western astrologers. The underlying charts are mathematically precise. The synthesis and interpretation are delivered by AI trained on both traditions, using your exact chart data — not a template. Accuracy is directly correlated with birth data precision, especially birth time.",
      },
    },
  ],
};

const WHAT_YOU_RECEIVE = [
  { label: 'Day Master', chinese: '日主', desc: 'Your elemental identity — the Heavenly Stem that defines your core nature and how you process the world.' },
  { label: 'Wu Xing Balance', chinese: '五行', desc: 'Which of the Five Elements are strong, weak, or missing in your chart — and what that means for your life.' },
  { label: 'Sun / Moon / Rising', chinese: '星象', desc: 'Your complete Western natal signature with interpretation specific to your chart configuration.' },
  { label: 'Da Yun Phase', chinese: '大運', desc: 'Your current ten-year fate cycle — the elemental environment you are living through right now.' },
  { label: 'Oracle Synthesis', chinese: '神諭', desc: 'AI-generated reading that fuses both traditions into one unified insight about your current life phase.' },
];

export default function BirthChartCalculatorPage() {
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
              <span className="text-gold">Birth Chart Calculator</span>
            </nav>
          </div>

          <section className="py-16 px-6 text-center bg-[radial-gradient(ellipse_at_center,_rgba(61,139,111,0.07)_0%,_rgba(7,7,12,1)_70%)]">
            <div className="max-w-4xl mx-auto">
              <div className="text-jade text-xs font-cinzel tracking-widest uppercase mb-4">Ba Zi + Western Astrology Fusion</div>
              <h1 className="font-cinzel text-cream text-3xl md:text-5xl leading-tight mb-6">
                The Only Calculator That<br />
                <span className="text-gold">Reads Both Traditions</span>
              </h1>
              <p className="text-[rgba(240,232,212,0.7)] text-lg max-w-2xl mx-auto leading-relaxed mb-4">
                Most birth chart calculators do one tradition. OraDao calculates your complete Chinese Ba Zi Four Pillars <em className="text-gold not-italic font-medium">and</em> your full Western natal chart — then synthesizes them into a single unified reading.
              </p>
              <p className="text-[rgba(240,232,212,0.5)] text-sm max-w-xl mx-auto leading-relaxed mb-8">
                Free. No credit card. Your first complete dual-tradition Destiny Profile, delivered in minutes.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Calculate My Birth Chart Free →
              </Link>
            </div>
          </section>

          <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">

            <section>
              <h2 className="font-cinzel text-gold text-2xl mb-3 text-center">What Your Reading Includes</h2>
              <p className="text-[rgba(240,232,212,0.55)] text-sm text-center mb-8 max-w-xl mx-auto">
                This is not a generic horoscope. Every element of your reading is calculated from your exact birth data.
              </p>
              <div className="space-y-3">
                {WHAT_YOU_RECEIVE.map(item => (
                  <div key={item.label} className="oracle-card rounded-sm p-5 flex items-start gap-5">
                    <div className="flex-shrink-0 text-center w-16">
                      <div className="font-noto-sc text-jade text-xl">{item.chinese}</div>
                    </div>
                    <div className="border-l border-[rgba(196,152,40,0.15)] pl-5">
                      <div className="font-cinzel text-cream text-sm mb-1">{item.label}</div>
                      <p className="text-[rgba(240,232,212,0.65)] text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-6">How to Use the Calculator</h2>
              <div className="space-y-5">
                {[
                  { step: '01', title: 'Enter your birth details', desc: 'Date of birth, birth city or country, and birth time if you have it. All fields except time are required.' },
                  { step: '02', title: 'The Oracle calculates', desc: 'Your Four Pillars are computed using the Ganzhi calendar. Your natal planets are calculated astronomically. This takes seconds.' },
                  { step: '03', title: 'Receive your Destiny Profile', desc: 'Your complete Ba Zi + Western reading is synthesized and delivered in the Oracle voice — specific to your exact chart, not a template.' },
                  { step: '04', title: 'Ask the Oracle questions', desc: 'Your reading includes a conversation with the Oracle — an AI that knows your full chart and can answer timing, career, and relationship questions.' },
                ].map(s => (
                  <div key={s.step} className="flex items-start gap-5">
                    <div className="flex-shrink-0 font-cinzel text-[rgba(196,152,40,0.4)] text-2xl w-10">{s.step}</div>
                    <div>
                      <div className="font-cinzel text-cream text-sm mb-1">{s.title}</div>
                      <p className="text-[rgba(240,232,212,0.6)] text-xs leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section aria-label="Frequently Asked Questions">
              <h2 className="font-cinzel text-gold text-2xl mb-6 text-center">Questions About the Calculator</h2>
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

            <section className="oracle-card rounded-sm p-10 text-center border-[rgba(61,139,111,0.25)]">
              <div className="font-noto-sc text-jade text-3xl mb-4">命盤</div>
              <h2 className="font-cinzel text-cream text-2xl mb-4">Your Complete Chart Awaits</h2>
              <p className="text-[rgba(240,232,212,0.65)] max-w-xl mx-auto mb-8 leading-relaxed">
                Enter your birth details and receive the most complete dual-tradition destiny reading available — Ba Zi Four Pillars fused with Western natal astrology, interpreted by the Oracle.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Free Birth Chart Reading →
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
