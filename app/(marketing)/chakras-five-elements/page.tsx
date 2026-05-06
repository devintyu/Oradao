import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Chakras ARE the Five Elements: The Ancient Connection Revealed | OraDao',
  description: 'Your blocked chakra maps directly to a missing element in your Ba Zi chart. Discover the ancient connection between 7 chakras and Wu Xing Five Elements.',
  keywords: ['chakras Five Elements', 'Wu Xing chakras', 'root chakra earth element', 'Ba Zi energy body', 'chakra balancing', 'Chinese astrology', 'blocked chakra'],
  alternates: { canonical: 'https://oradao.com/chakras-five-elements' },
  openGraph: {
    title: 'Chakras ARE the Five Elements: The Ancient Connection Revealed | OraDao',
    description: 'Your blocked chakra maps directly to a missing element in your Ba Zi chart. Discover the ancient connection between 7 chakras and Wu Xing.',
    url: 'https://oradao.com/chakras-five-elements',
    siteName: 'OraDao',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chakras ARE the Five Elements: The Ancient Connection Revealed',
    description: 'Your blocked chakra maps directly to a missing element in your Ba Zi chart.',
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Chakras ARE the Five Elements: The Ancient Connection Revealed',
  description: 'Your blocked chakra maps directly to a missing element in your Ba Zi chart. Discover the ancient connection between 7 chakras and Wu Xing Five Elements.',
  url: 'https://oradao.com/chakras-five-elements',
  publisher: { '@type': 'Organization', name: 'OraDao', url: 'https://oradao.com' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
    { '@type': 'ListItem', position: 2, name: 'Chakras & Five Elements', item: 'https://oradao.com/chakras-five-elements' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do the 7 chakras map to the 5 Chinese elements?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "The 7-chakra system and 5-element Wu Xing system describe overlapping energetic territories from different cultural frameworks. The Root chakra (stability, grounding) maps to Earth element. The Sacral chakra (flow, creativity) maps to Water. The Solar Plexus (willpower, identity) maps to Fire. The Heart chakra (growth, compassion, expansion) maps to Wood. The Throat chakra (expression, clarity, precision) maps to Metal. The Third Eye (deep intuition) maps to Water in its deepest dimension. The Crown transcends all elemental categories, pointing toward pure consciousness.",
      },
    },
    {
      '@type': 'Question',
      name: 'Can my Ba Zi chart show which chakra is blocked?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Yes. A deficient element in your Ba Zi chart corresponds directly to the associated chakra's functional weakness. A chart with almost no Wood element will typically manifest as Heart chakra issues — difficulty with growth, compassion, and expansion. A chart lacking Metal will show Throat chakra patterns — struggle with clear expression, setting limits, and precision. The Ba Zi reading essentially performs an energetic body scan by examining your elemental balance.",
      },
    },
    {
      '@type': 'Question',
      name: 'What practices balance both chakras and Five Elements simultaneously?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Because chakras and Five Elements map the same energetic territory, practices that strengthen an element naturally open the corresponding chakra. For Earth/Root: stillness practices, grounding in nature, consistent routine. For Water/Sacral: swimming, journaling, dream work. For Fire/Solar Plexus: physical exercise, sun exposure, breathwork. For Wood/Heart: time in forests, creative expression, compassionate action. For Metal/Throat: decluttering, honest conversation, sound practices like chanting or singing bowls.",
      },
    },
    {
      '@type': 'Question',
      name: 'Is the chakra-Five Elements connection historically documented?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "The chakra system originated in the Vedic tradition (c. 1500 BCE) while the Five Elements system developed in Chinese philosophy (c. 500 BCE). Though they evolved independently, both mapped the same observable phenomenon: how different qualities of life force energy manifest in distinct bodily zones and psychological functions. The correspondences are functional rather than historically documented — derived from the overlapping territories each system describes, not from direct cultural exchange.",
      },
    },
  ],
};

const CHAKRAS = [
  {
    chakra: 'Root',
    sanskrit: 'Muladhara',
    color: '#CC3333',
    colorName: 'Red',
    element: 'Earth',
    elementChinese: '土',
    qualities: 'Stability, grounding, safety, physical body',
    blockSigns: 'Anxiety, financial insecurity, chronic fatigue, disconnection from body',
    baziBalance: 'Earth strength in Four Pillars; Yang Earth (戊) or Yin Earth (己) Day Master',
    practice: 'Walking barefoot, consistent daily routine, root vegetables, time in nature',
  },
  {
    chakra: 'Sacral',
    sanskrit: 'Svadhisthana',
    color: '#E87020',
    colorName: 'Orange',
    element: 'Water',
    elementChinese: '水',
    qualities: 'Flow, creativity, pleasure, emotional depth',
    blockSigns: 'Creative blocks, emotional numbness, intimacy avoidance, rigidity',
    baziBalance: 'Water in Month or Day Pillar; Yang Water (壬) or Yin Water (癸) Day Master',
    practice: 'Swimming or bathing, journaling, dance, water intake, dream recording',
  },
  {
    chakra: 'Solar Plexus',
    sanskrit: 'Manipura',
    color: '#C49828',
    colorName: 'Yellow',
    element: 'Fire',
    elementChinese: '火',
    qualities: 'Willpower, identity, confidence, personal power',
    blockSigns: 'Low self-worth, people-pleasing, decision paralysis, digestive issues',
    baziBalance: 'Fire presence; Yang Fire (丙) or Yin Fire (丁) in chart; Fire Da Yun',
    practice: 'Sun exposure, physical exercise, breathwork, fire-gazing meditation',
  },
  {
    chakra: 'Heart',
    sanskrit: 'Anahata',
    color: '#3D8B6F',
    colorName: 'Green',
    element: 'Wood',
    elementChinese: '木',
    qualities: 'Growth, compassion, love, expansion, integration',
    blockSigns: 'Grief, resentment, inability to give or receive love, isolation',
    baziBalance: 'Wood element in chart; Yang Wood (甲) or Yin Wood (乙) Day Master; Wood Da Yun',
    practice: 'Forest bathing, gardening, green food, compassion practices, creative expression',
  },
  {
    chakra: 'Throat',
    sanskrit: 'Vishuddha',
    color: '#4488BB',
    colorName: 'Blue',
    element: 'Metal',
    elementChinese: '金',
    qualities: 'Expression, clarity, precision, authentic communication',
    blockSigns: 'Inability to speak truth, over-explaining, being silenced, sore throats',
    baziBalance: 'Metal in chart; Yang Metal (庚) or Yin Metal (辛) Day Master',
    practice: 'Decluttering, singing bowls, chanting, honest conversation, writing',
  },
  {
    chakra: 'Third Eye',
    sanskrit: 'Ajna',
    color: '#5533AA',
    colorName: 'Indigo',
    element: 'Water (Deep)',
    elementChinese: '玄水',
    qualities: 'Intuition, vision, wisdom, pattern recognition',
    blockSigns: 'Brain fog, poor intuition, inability to see patterns, overthinking',
    baziBalance: 'Strong Water, especially Yin Water (癸); Water Da Yun deepens inner vision',
    practice: 'Meditation, stargazing, dream journaling, silence, reduced stimulation',
  },
  {
    chakra: 'Crown',
    sanskrit: 'Sahasrara',
    color: '#9966CC',
    colorName: 'Violet',
    element: 'Transcends Elements',
    elementChinese: '道',
    qualities: 'Unity, cosmic connection, transcendence, pure awareness',
    blockSigns: 'Spiritual disconnection, nihilism, rigid materialism, existential emptiness',
    baziBalance: 'Elemental balance across all pillars; harmony between all Five Elements',
    practice: 'Meditation, nature immersion, fasting, study of classical texts, service',
  },
];

export default function ChakrasFiveElementsPage() {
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
              <span className="text-gold">Chakras & Five Elements</span>
            </nav>
          </div>

          {/* Hero */}
          <section className="py-16 px-6 text-center bg-[radial-gradient(ellipse_at_center,_rgba(180,60,60,0.06)_0%,_rgba(7,7,12,1)_70%)]">
            <div className="max-w-4xl mx-auto">
              <div className="text-[rgba(180,100,200,0.8)] text-xs font-cinzel tracking-widest uppercase mb-4">Chakras × Wu Xing Five Elements Fusion</div>
              <h1 className="font-cinzel text-cream text-3xl md:text-5xl leading-tight mb-6">
                The Same System,<br />
                <span className="text-gold">Different Maps</span>
              </h1>
              <p className="text-[rgba(240,232,212,0.7)] text-lg max-w-2xl mx-auto leading-relaxed mb-4">
                The 7-chakra system and Wu Xing Five Elements are not competing frameworks. They are <em className="text-gold not-italic font-medium">two traditions mapping the same energetic body</em> — from opposite sides of the Silk Road.
              </p>
              <p className="text-[rgba(240,232,212,0.5)] text-sm max-w-xl mx-auto leading-relaxed mb-8">
                Your Ba Zi chart reveals which elements are missing or excessive — which means it reveals precisely which chakras are blocked. This is your personal energy body scan.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Map Your Energy Centers → Free Reading
              </Link>
            </div>
          </section>

          <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">

            {/* Chakra Map */}
            <section>
              <h2 className="font-cinzel text-gold text-2xl mb-3 text-center">7 Chakras × 5 Elements: Complete Map</h2>
              <p className="text-[rgba(240,232,212,0.55)] text-sm text-center mb-8 max-w-2xl mx-auto">
                Each chakra's energetic domain corresponds to a Five Element territory. A missing element in your Ba Zi chart signals the energetic center that requires attention.
              </p>
              <div className="space-y-4">
                {CHAKRAS.map(c => (
                  <div key={c.chakra} className="oracle-card rounded-sm p-6">
                    <div className="flex flex-col md:flex-row gap-5">
                      {/* Chakra Identity */}
                      <div className="flex-shrink-0 flex md:flex-col items-center gap-3 md:gap-1 md:w-28 md:text-center">
                        <div
                          className="w-10 h-10 rounded-full flex-shrink-0 border-2"
                          style={{ background: `${c.color}33`, borderColor: `${c.color}88` }}
                          aria-label={`${c.chakra} chakra`}
                        />
                        <div>
                          <div className="font-cinzel text-cream text-sm font-semibold">{c.chakra}</div>
                          <div className="text-[rgba(240,232,212,0.4)] text-xs italic">{c.sanskrit}</div>
                          <div style={{ color: c.color }} className="text-xs mt-0.5">{c.colorName}</div>
                        </div>
                      </div>

                      {/* Element */}
                      <div className="flex-shrink-0 text-center md:w-20 md:border-l md:border-[rgba(196,152,40,0.1)] md:pl-4">
                        <div className="font-noto-sc text-jade text-2xl">{c.elementChinese}</div>
                        <div className="text-jade text-xs font-cinzel mt-1">{c.element}</div>
                      </div>

                      {/* Details */}
                      <div className="flex-1 space-y-2 md:border-l md:border-[rgba(196,152,40,0.1)] md:pl-5">
                        <div>
                          <span className="text-gold text-xs font-cinzel uppercase tracking-wider">Qualities: </span>
                          <span className="text-[rgba(240,232,212,0.75)] text-xs">{c.qualities}</span>
                        </div>
                        <div>
                          <span className="text-[rgba(180,80,80,0.9)] text-xs font-cinzel uppercase tracking-wider">Blocked Signs: </span>
                          <span className="text-[rgba(240,232,212,0.6)] text-xs">{c.blockSigns}</span>
                        </div>
                        <div>
                          <span className="text-jade text-xs font-cinzel uppercase tracking-wider">Ba Zi Indicator: </span>
                          <span className="text-[rgba(240,232,212,0.6)] text-xs">{c.baziBalance}</span>
                        </div>
                        <div>
                          <span className="text-[rgba(196,152,40,0.7)] text-xs font-cinzel uppercase tracking-wider">Balance Practice: </span>
                          <span className="text-[rgba(240,232,212,0.55)] text-xs">{c.practice}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Your Ba Zi Chart IS Your Energy Body */}
            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-6">Your Ba Zi Chart IS Your Energy Body</h2>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  When Ba Zi practitioners analyze your Four Pillars, they are — in effect — reading your energetic body. The elemental balance and imbalance in your chart describes the same territory as a detailed chakra assessment.
                </p>
                <div className="border-l-2 border-gold pl-5 py-2 my-6">
                  <p className="text-gold italic font-medium text-lg">
                    "A chart with almost no Wood will show Heart chakra symptoms. A chart dominated by Metal may exhibit chronic Throat chakra suppression. These are not metaphors — they describe the same energetic reality."
                  </p>
                </div>
                <p>
                  The advantage of the Ba Zi approach: it is <strong className="text-cream">precisely dated</strong>. Your chart shows when the deficient element will receive support from the cosmic environment — giving you a specific timing window to do the corresponding chakra work with maximum effectiveness.
                </p>
                <p>
                  Chakra work done during an elemental alignment window produces lasting results. The same work done against the elemental tide requires far more sustained effort for smaller gains.
                </p>
              </div>
            </section>

            {/* Ancient vs Modern */}
            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-6">Ancient vs. Modern Interpretation</h2>
              <p className="text-[rgba(240,232,212,0.7)] mb-6 leading-relaxed">
                The chakra-Five Elements correspondence is functional, not historical. These systems developed independently and should be understood on their own terms — the connection is a working tool, not a claim of shared origin.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="border border-[rgba(61,139,111,0.25)] rounded-sm p-5">
                  <div className="font-noto-sc text-jade text-base mb-2">五行 Wu Xing</div>
                  <div className="font-cinzel text-cream text-sm mb-3">Chinese Five Elements</div>
                  <ul className="space-y-2 text-[rgba(240,232,212,0.65)] text-xs leading-relaxed">
                    <li>Origin: Chinese classical philosophy, c. 500 BCE</li>
                    <li>Focus: Temporal cycles, elemental interactions, destiny patterns</li>
                    <li>Strength: Precise timing through Ganzhi calendar system</li>
                    <li>Application: Personal destiny, cosmic timing, health, feng shui</li>
                  </ul>
                </div>
                <div className="border border-[rgba(180,100,200,0.25)] rounded-sm p-5">
                  <div className="text-[rgba(180,100,200,0.8)] text-base mb-2">◉ Chakra System</div>
                  <div className="font-cinzel text-cream text-sm mb-3">Vedic Energy Centers</div>
                  <ul className="space-y-2 text-[rgba(240,232,212,0.65)] text-xs leading-relaxed">
                    <li>Origin: Vedic tradition, c. 1500 BCE</li>
                    <li>Focus: Bodily energy centers, consciousness development</li>
                    <li>Strength: Embodied practice, somatic awareness, spiritual development</li>
                    <li>Application: Yoga, meditation, breathwork, healing modalities</li>
                  </ul>
                </div>
              </div>
              <p className="text-[rgba(240,232,212,0.55)] text-xs mt-5 leading-relaxed">
                Both systems offer genuine insight. The Ba Zi-chakra correspondence works as a practical tool — using one system's strength (precise timing) to enhance the other's (embodied practice). Use both; reduce neither to the other.
              </p>
            </section>

            {/* FAQ */}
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

            {/* CTA */}
            <section className="oracle-card rounded-sm p-10 text-center border-[rgba(180,60,120,0.25)]">
              <div className="font-noto-sc text-jade text-3xl mb-4">五行</div>
              <h2 className="font-cinzel text-cream text-2xl mb-4">Map Your Energy Centers</h2>
              <p className="text-[rgba(240,232,212,0.65)] max-w-xl mx-auto mb-8 leading-relaxed">
                Your free Ba Zi reading reveals your elemental balance — and by extension, which of your energy centers carry excess, deficiency, or blockage. Discover your chart's energy body map.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Free Reading — Map Your Energy Centers →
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
