import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Angel Numbers Decoded Through Ba Zi: What 111, 222, 444 Actually Mean For YOU | OraDao',
  description: 'Stop guessing what angel numbers mean. Ba Zi reveals what specific action each number sequence is calling you toward — based on your personal chart.',
  keywords: ['angel numbers', '111 meaning', '222 meaning', '444 meaning', 'Ba Zi', 'Chinese astrology', '1111', 'numerology', 'Five Elements'],
  alternates: { canonical: 'https://oradao.com/angel-numbers' },
  openGraph: {
    title: 'Angel Numbers Decoded Through Ba Zi: What 111, 222, 444 Actually Mean For YOU',
    description: 'Stop guessing what angel numbers mean. Ba Zi reveals the specific action each sequence is calling you toward.',
    url: 'https://oradao.com/angel-numbers',
    siteName: 'OraDao',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Angel Numbers Decoded Through Ba Zi: 111, 222, 444 and More',
    description: 'Stop guessing what angel numbers mean. Ba Zi reveals what they mean for your specific chart.',
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Angel Numbers Decoded Through Ba Zi: What 111, 222, 444 Actually Mean For YOU',
  description: 'Stop guessing what angel numbers mean. Ba Zi reveals what specific action each number sequence is calling you toward — based on your personal chart.',
  url: 'https://oradao.com/angel-numbers',
  publisher: { '@type': 'Organization', name: 'OraDao', url: 'https://oradao.com' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
    { '@type': 'ListItem', position: 2, name: 'Angel Numbers & Ba Zi', item: 'https://oradao.com/angel-numbers' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Why do generic angel number meanings not work for everyone?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Generic angel number meanings are written for the average person — but no one is average. Your Ba Zi chart creates a unique elemental environment. Seeing 444 during a Fire Da Yun means something completely different than seeing it during a Water Da Yun. The Earth-stability message of 444 may be urgent for one person and redundant for another depending on their chart's existing Earth content. Personalization is everything.",
      },
    },
    {
      '@type': 'Question',
      name: 'What does 1111 mean in Ba Zi?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "In Ba Zi interpretation, 1111 signals a major Da Yun gateway — a threshold crossing into a new ten-year elemental environment. When 1111 appears repeatedly, check whether you are approaching a Da Yun transition (typically within 1-2 years). The number's repetition mirrors the four-pillar structure of Ba Zi itself, suggesting all four pillars are being activated simultaneously. This is a call to understand your complete chart before the new decade begins.",
      },
    },
    {
      '@type': 'Question',
      name: 'How do I know which angel numbers are relevant to my Ba Zi pillar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Ba Zi has four pillars — Year, Month, Day, and Hour. Each governs a different life domain. Year pillar relates to your ancestral patterns and early life. Month pillar governs career and achievement. Day pillar is your core self and relationships. Hour pillar is your inner life and descendants. Angel numbers calling for new cycles (111) are best examined against the Year Pillar; numbers calling for personal relationship work (222) connect to the Day Pillar.",
      },
    },
    {
      '@type': 'Question',
      name: 'Does Ba Zi use numerology?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Ba Zi does not use numerology in the Western sense. It uses the Ganzhi (干支) system of Heavenly Stems and Earthly Branches — a 60-cycle combination system that encodes time as elemental energy. However, the recurrence of number patterns in your daily experience can be interpreted as synchronistic signals pointing toward the elemental themes active in your current Da Yun. Angel numbers act as external pointers toward what your chart is already saying internally.",
      },
    },
  ],
};

const ANGEL_NUMBERS = [
  { number: '111', chinese: '觉醒', meaning: 'Awakening', baziAction: 'New cycle beginning — review your Year Pillar. What pattern is completing and what is initiating?', element: 'Wood', elementChinese: '木' },
  { number: '222', chinese: '平衡', meaning: 'Balance', baziAction: 'Element harmony needed — examine your Day Pillar for relationship imbalances. Yin-Yang alignment required.', element: 'Earth', elementChinese: '土' },
  { number: '333', chinese: '增长', meaning: 'Growth', baziAction: 'Wood energy rising — expansion window is open. Plant seeds in career and creative projects now.', element: 'Wood', elementChinese: '木' },
  { number: '444', chinese: '稳定', meaning: 'Stability', baziAction: 'Earth calling — this is foundation time, not expansion time. Consolidate and establish structure.', element: 'Earth', elementChinese: '土' },
  { number: '555', chinese: '变化', meaning: 'Change', baziAction: 'Metal transition — release what is complete. Cut attachments cleanly. Prepare for the next elemental chapter.', element: 'Metal', elementChinese: '金' },
  { number: '666', chinese: '失衡校正', meaning: 'Recalibration', baziAction: 'Imbalance alert — run a Wu Xing check on your chart. One element is dominating. Conscious correction needed.', element: 'All', elementChinese: '五行' },
  { number: '777', chinese: '灵性觉察', meaning: 'Spiritual Awareness', baziAction: 'Water deepening — inner work window. Retreat, reflect, and deepen. External action is premature.', element: 'Water', elementChinese: '水' },
  { number: '888', chinese: '丰盛', meaning: 'Abundance', baziAction: 'Metal-Earth peak — harvest timing. Your labor is ready to yield returns. Open to receive.', element: 'Metal/Earth', elementChinese: '金土' },
  { number: '999', chinese: '完成', meaning: 'Completion', baziAction: 'Cycle ending — a pillar period is closing. Prepare for the new pillar. Do not cling to what is completing.', element: 'Water/Fire', elementChinese: '水火' },
  { number: '1111', chinese: '门槛', meaning: 'Threshold', baziAction: 'Major Da Yun gateway approaching — check your ten-year cycle transitions. A decade is about to shift.', element: 'All Pillars', elementChinese: '四柱' },
];

export default function AngelNumbersPage() {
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
              <span className="text-gold">Angel Numbers & Ba Zi</span>
            </nav>
          </div>

          {/* Hero */}
          <section className="py-16 px-6 text-center bg-[radial-gradient(ellipse_at_center,_rgba(196,152,40,0.07)_0%,_rgba(7,7,12,1)_70%)]">
            <div className="max-w-4xl mx-auto">
              <div className="text-gold text-xs font-cinzel tracking-widest uppercase mb-4">Angel Numbers × Ba Zi Fusion</div>
              <div className="font-cinzel text-gold text-5xl mb-4 opacity-30 tracking-[0.3em]">1111</div>
              <h1 className="font-cinzel text-cream text-3xl md:text-5xl leading-tight mb-6">
                The Numbers Know<br />
                <span className="text-gold">Your Chart</span>
              </h1>
              <p className="text-[rgba(240,232,212,0.7)] text-lg max-w-2xl mx-auto leading-relaxed mb-4">
                Generic angel number meanings apply to everyone — which means they apply to no one precisely. Ba Zi reveals what each number sequence is <em className="text-gold not-italic font-medium">specifically calling you toward</em> based on your chart.
              </p>
              <p className="text-[rgba(240,232,212,0.5)] text-sm max-w-xl mx-auto leading-relaxed mb-8">
                The same 444 means something different for a Fire Day Master in a Metal Da Yun than for an Earth Day Master in a Water year.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Decode Your Numbers → Free Reading
              </Link>
            </div>
          </section>

          <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">

            {/* Why Generic Doesn't Work */}
            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-6">Why Generic Angel Number Meanings Don't Work</h2>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  The angel number tradition is powerful — it teaches that repetitive number sequences are non-random signals from the universe. But most interpretations stop at the surface level: "111 means new beginnings." For everyone. Always.
                </p>
                <p>
                  This misses the most important variable: <strong className="text-cream">your unique elemental constitution</strong>. Your Ba Zi chart is the filter through which cosmic signals must pass to become personally meaningful.
                </p>
                <ul className="space-y-3 pl-4">
                  <li className="flex items-start gap-3">
                    <span className="text-gold mt-1 flex-shrink-0">◆</span>
                    <span>A person with excessive Earth seeing 444 doesn't need more stability — they need to release rigidity. The number signals the active element, not the prescription.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gold mt-1 flex-shrink-0">◆</span>
                    <span>A person approaching a Da Yun transition seeing 1111 repeatedly is receiving a genuinely specific timing signal — not generic encouragement.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gold mt-1 flex-shrink-0">◆</span>
                    <span>Your chart is the decoding key. Without it, angel numbers are noise. With it, they become precise.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Master Table */}
            <section>
              <h2 className="font-cinzel text-gold text-2xl mb-6 text-center">Angel Numbers × Ba Zi Master Decoder</h2>
              <div className="space-y-3">
                {ANGEL_NUMBERS.map(n => (
                  <div key={n.number} className="oracle-card rounded-sm p-5 flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex-shrink-0 text-center md:w-24">
                      <div className="font-cinzel text-gold text-2xl font-bold">{n.number}</div>
                      <div className="font-noto-sc text-jade text-sm">{n.chinese}</div>
                      <div className="text-[rgba(240,232,212,0.45)] text-xs font-cinzel">{n.meaning}</div>
                    </div>
                    <div className="md:border-l md:border-[rgba(196,152,40,0.15)] md:pl-5 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-noto-sc text-jade text-base">{n.elementChinese}</span>
                        <span className="text-jade text-xs font-cinzel">{n.element} Element Active</span>
                      </div>
                      <p className="text-[rgba(240,232,212,0.72)] text-sm leading-relaxed">{n.baziAction}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Your Numbers Need Your Chart */}
            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-6">Your Numbers Need Your Chart</h2>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  The table above gives you the elemental signature of each number. But the action it calls you toward depends entirely on your unique chart configuration:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  {[
                    { pillar: 'Year Pillar', governs: 'Ancestral patterns, early life, and outer world cycles', numbers: '111, 999, 1111' },
                    { pillar: 'Month Pillar', governs: 'Career, achievement, and parents', numbers: '333, 888' },
                    { pillar: 'Day Pillar', governs: 'Core self, relationships, and marriage', numbers: '222, 444' },
                    { pillar: 'Hour Pillar', governs: 'Inner life, children, and legacy', numbers: '777, 666' },
                  ].map(p => (
                    <div key={p.pillar} className="border border-[rgba(196,152,40,0.15)] rounded-sm p-4">
                      <div className="font-cinzel text-cream text-sm mb-1">{p.pillar}</div>
                      <div className="text-[rgba(240,232,212,0.55)] text-xs mb-2">{p.governs}</div>
                      <div className="text-gold text-xs font-cinzel">Key numbers: {p.numbers}</div>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  When you receive your Ba Zi reading, you receive the full context that makes these connections precise — not probabilistic.
                </p>
              </div>
            </section>

            {/* FAQ */}
            <section aria-label="Frequently Asked Questions">
              <h2 className="font-cinzel text-gold text-2xl mb-6 text-center">Questions About Angel Numbers & Ba Zi</h2>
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
            <section className="oracle-card rounded-sm p-10 text-center">
              <div className="font-noto-sc text-jade text-3xl mb-4">四柱</div>
              <h2 className="font-cinzel text-cream text-2xl mb-4">Decode What Your Numbers Are Saying</h2>
              <p className="text-[rgba(240,232,212,0.65)] max-w-xl mx-auto mb-8 leading-relaxed">
                Your free Ba Zi reading reveals your dominant element, current Da Yun cycle, and the specific elemental theme your chart is working through — so you can decode every number sequence with precision.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Free Reading — Decode Your Numbers →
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
