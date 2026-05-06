import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Human Design + Ba Zi: Your Type Needs Timing | OraDao',
  description: 'Human Design shows WHO you are. Ba Zi reveals WHEN to act. Discover how your HD type gains a timing layer that transforms strategy into precision.',
  keywords: ['Human Design', 'Ba Zi', 'Generator', 'Projector', 'Manifestor', 'Reflector', 'timing', 'Chinese astrology', 'destiny'],
  alternates: { canonical: 'https://oradao.com/human-design-bazi' },
  openGraph: {
    title: 'Human Design + Ba Zi: Your Type Needs Timing | OraDao',
    description: 'Human Design shows WHO you are. Ba Zi reveals WHEN to act. Your type gains a timing layer that transforms strategy into precision.',
    url: 'https://oradao.com/human-design-bazi',
    siteName: 'OraDao',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Human Design + Ba Zi: Your Type Needs Timing',
    description: 'Human Design shows WHO you are. Ba Zi reveals WHEN to act.',
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Human Design + Ba Zi: Your Type Needs Timing',
  description: 'Human Design shows WHO you are. Ba Zi reveals WHEN to act. Discover the timing layer your HD type is missing.',
  url: 'https://oradao.com/human-design-bazi',
  publisher: { '@type': 'Organization', name: 'OraDao', url: 'https://oradao.com' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
    { '@type': 'ListItem', position: 2, name: 'Human Design + Ba Zi', item: 'https://oradao.com/human-design-bazi' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How does Human Design connect to Ba Zi Four Pillars?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Human Design defines your energetic type and strategy — Generator, Manifestor, Projector, Manifesting Generator, or Reflector. Ba Zi defines your elemental constitution and timing cycles through your Day Master and Da Yun. Together, they answer both WHO you are and WHEN to act. A Generator with a Wood Day Master in a Fire Da Yun, for example, has tremendous forward momentum — a specific window for sustained action.",
      },
    },
    {
      '@type': 'Question',
      name: 'Why does a Human Design Projector need Ba Zi timing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Projectors are designed to wait for recognition and invitation. But HD gives no temporal dimension — it cannot tell a Projector which year their invitation window opens. Ba Zi fills this gap precisely. A Yin Water or Yin Wood Day Master Projector will find their most powerful recognition periods align with Water and Wood years — when their receptive wisdom is most visible to others.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the Ba Zi equivalent of a Human Design Generator?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Generators — comprising 36% of humanity — share the most overlap with Yang Wood and Yang Fire Day Masters in Ba Zi. These Day Masters are characterized by sustained, self-regenerating energy: Yang Wood grows relentlessly, Yang Fire burns brightly and consistently. Both Generator strategy (respond, then act) and these Day Masters emphasize responsive engagement over initiation.",
      },
    },
    {
      '@type': 'Question',
      name: 'How does a Human Design Manifestor use Ba Zi timing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Manifestors are the initiators of Human Design — designed to inform and act. In Ba Zi, Yang Metal and Yang Water Day Masters carry similar initiating qualities: Yang Metal acts with decisive force, Yang Water moves powerfully and changes course. A Manifestor whose Ba Zi chart shows a Metal-Water Da Yun is in their most potent initiation window. Inform your network and act — the cosmic environment amplifies your Manifestor nature.",
      },
    },
  ],
};

const HD_TYPES = [
  {
    type: 'Generator',
    percent: '36%',
    strategy: 'Respond, then engage',
    baziCorr: 'Yang Wood / Yang Fire Day Masters',
    chinese: '甲丙',
    timing: 'Wood-Fire years amplify sustained output. Earth years demand patience and foundation.',
    color: 'rgba(61,139,111,0.15)',
    border: 'rgba(61,139,111,0.35)',
  },
  {
    type: 'Manifesting Generator',
    percent: '33%',
    strategy: 'Respond, then pivot fast',
    baziCorr: 'Yang Fire / Yang Metal Day Masters',
    chinese: '丙庚',
    timing: 'Fire-Metal periods enable rapid multi-track execution. Water years force single-pointed focus.',
    color: 'rgba(200,100,50,0.12)',
    border: 'rgba(200,100,50,0.3)',
  },
  {
    type: 'Manifestor',
    percent: '9%',
    strategy: 'Inform, then initiate',
    baziCorr: 'Yang Metal / Yang Water Day Masters',
    chinese: '庚壬',
    timing: 'Metal-Water Da Yun windows are peak initiation periods. Wood years may trigger resistance.',
    color: 'rgba(196,152,40,0.12)',
    border: 'rgba(196,152,40,0.3)',
  },
  {
    type: 'Projector',
    percent: '20%',
    strategy: 'Wait for recognition',
    baziCorr: 'Yin Water / Yin Wood Day Masters',
    chinese: '癸乙',
    timing: 'Water and Wood years bring strongest recognition windows. Metal years sharpen the wisdom to offer.',
    color: 'rgba(100,120,200,0.12)',
    border: 'rgba(100,120,200,0.3)',
  },
  {
    type: 'Reflector',
    percent: '1%',
    strategy: 'Wait a lunar cycle',
    baziCorr: 'Yin Earth Day Masters',
    chinese: '己',
    timing: 'Earth Da Yun periods amplify the Reflector\'s mirror capacity. Monthly Ba Zi energy cycles align with the lunar decision-making rhythm.',
    color: 'rgba(180,60,120,0.1)',
    border: 'rgba(180,60,120,0.25)',
  },
];

export default function HumanDesignBaziPage() {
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
              <span className="text-gold">Human Design + Ba Zi</span>
            </nav>
          </div>

          {/* Hero */}
          <section className="py-16 px-6 text-center bg-[radial-gradient(ellipse_at_center,_rgba(61,139,111,0.07)_0%,_rgba(7,7,12,1)_70%)]">
            <div className="max-w-4xl mx-auto">
              <div className="text-jade text-xs font-cinzel tracking-widest uppercase mb-4">Human Design × Ba Zi Fusion</div>
              <h1 className="font-cinzel text-cream text-3xl md:text-5xl leading-tight mb-6">
                Your Type Needs a<br />
                <span className="text-gold">Timing Layer</span>
              </h1>
              <p className="text-[rgba(240,232,212,0.7)] text-lg max-w-2xl mx-auto leading-relaxed mb-4">
                Human Design reveals who you are with stunning precision. But it has a critical blind spot: <em className="text-gold not-italic font-medium">it cannot tell you when to act</em>.
              </p>
              <p className="text-[rgba(240,232,212,0.5)] text-sm max-w-xl mx-auto leading-relaxed mb-8">
                Ba Zi's Da Yun cycles give your HD type the temporal dimension it's missing — transforming strategy into timing precision.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Find Your Type's Timing →
              </Link>
            </div>
          </section>

          <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">

            {/* What HD Misses */}
            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-6">What Human Design Misses</h2>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  Human Design is a static map. Your type, authority, profile, and definition are fixed at birth and never change. This makes HD extraordinarily powerful for understanding your energetic blueprint — and completely blind to time.
                </p>
                <p>
                  A Projector doesn't always receive invitations at equal frequency. A Manifestor's initiating power waxes and wanes with cosmic cycles. A Generator's sacral energy peaks and troughs across years and decades.
                </p>
                <p className="text-gold italic font-medium">
                  HD tells you who you are. Ba Zi tells you when your nature is cosmically supported.
                </p>
                <p>
                  The fusion is simple: your HD type remains your identity strategy. Your Ba Zi Da Yun determines the temporal context in which that strategy will succeed, struggle, or transform.
                </p>
              </div>
            </section>

            {/* HD Type Correlation Table */}
            <section>
              <h2 className="font-cinzel text-gold text-2xl mb-6 text-center">HD Type × Ba Zi Day Master Correlations</h2>
              <div className="space-y-4">
                {HD_TYPES.map(t => (
                  <div
                    key={t.type}
                    className="rounded-sm p-6"
                    style={{ background: t.color, border: `1px solid ${t.border}` }}
                  >
                    <div className="flex flex-col md:flex-row md:items-start gap-4">
                      <div className="flex-shrink-0 text-center md:text-left">
                        <div className="font-noto-sc text-jade text-2xl mb-1">{t.chinese}</div>
                        <div className="font-cinzel text-cream text-lg">{t.type}</div>
                        <div className="text-[rgba(240,232,212,0.45)] text-xs font-cinzel">{t.percent} of population</div>
                      </div>
                      <div className="flex-1 space-y-2 md:pl-4 md:border-l md:border-[rgba(196,152,40,0.15)]">
                        <div>
                          <span className="text-gold text-xs font-cinzel uppercase tracking-wider">HD Strategy: </span>
                          <span className="text-cream text-sm">{t.strategy}</span>
                        </div>
                        <div>
                          <span className="text-jade text-xs font-cinzel uppercase tracking-wider">Ba Zi Correlation: </span>
                          <span className="text-[rgba(240,232,212,0.8)] text-sm">{t.baziCorr}</span>
                        </div>
                        <div>
                          <span className="text-[rgba(240,232,212,0.5)] text-xs font-cinzel uppercase tracking-wider">Timing Intelligence: </span>
                          <span className="text-[rgba(240,232,212,0.65)] text-sm leading-relaxed">{t.timing}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Authority + Timing */}
            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-6">Authority + Ba Zi Decision Timing</h2>
              <p className="text-[rgba(240,232,212,0.7)] mb-6 leading-relaxed">
                HD Authority tells you <em className="text-cream">how</em> to make decisions — through the gut, the emotions, the splenic flash, or stillness. Ba Zi timing tells you <em className="text-cream">when</em> your authority functions most clearly.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { auth: 'Sacral Authority', baziWindow: 'Wood years — energy is clearest, gut responses most reliable', icon: '◉' },
                  { auth: 'Emotional Authority', baziWindow: 'Water months — emotional waves clarify; avoid Metal months for major decisions', icon: '〜' },
                  { auth: 'Splenic Authority', baziWindow: 'Metal days — the Metal element sharpens instinctual knowing', icon: '◈' },
                  { auth: 'Ego Authority', baziWindow: 'Fire periods — willpower peaks; decisions made here have lasting conviction', icon: '◆' },
                  { auth: 'Self-Projected Authority', baziWindow: 'Fire-Wood transitions — when speaking reveals truth most vividly', icon: '◎' },
                  { auth: 'Lunar Authority (Reflector)', baziWindow: 'Align Ba Zi monthly pillar with the lunar decision cycle for full clarity', icon: '☽' },
                ].map(a => (
                  <div key={a.auth} className="flex items-start gap-3 p-4 border border-[rgba(196,152,40,0.1)] rounded-sm">
                    <span className="text-gold text-lg flex-shrink-0">{a.icon}</span>
                    <div>
                      <div className="font-cinzel text-cream text-sm mb-1">{a.auth}</div>
                      <div className="text-[rgba(240,232,212,0.6)] text-xs leading-relaxed">{a.baziWindow}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Strategy in Time */}
            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-4">Your Strategy in Time</h2>
              <p className="text-[rgba(240,232,212,0.7)] mb-6 leading-relaxed">
                Each HD type has natural windows when their strategy flows with cosmic support — and periods that demand adaptation. Understanding your Da Yun decade transforms strategy from a static formula into dynamic wisdom.
              </p>
              <div className="space-y-3 text-sm text-[rgba(240,232,212,0.75)] leading-relaxed">
                <p>
                  <strong className="text-gold">Generators & MGs</strong> entering a Fire or Wood Da Yun experience amplified sacral response — the energy available for engagement peaks. Earth periods slow the momentum and call for consolidation, not expansion.
                </p>
                <p>
                  <strong className="text-gold">Manifestors</strong> in a Metal or Water Da Yun find their initiating impulses are cosmically supported. Their informing strategy lands more powerfully and encounters less resistance from the collective field.
                </p>
                <p>
                  <strong className="text-gold">Projectors</strong> in a Water or Wood Da Yun find invitations arise naturally — their receptive wisdom is more visible to the world. Metal periods sharpen what they have to offer; Fire periods can lead to overextension without invitations.
                </p>
                <p>
                  <strong className="text-gold">Reflectors</strong> navigating Da Yun transitions can use Ba Zi's monthly pillar analysis as a fine-grained complement to the lunar cycle, identifying which weeks within each moon cycle carry the clearest energetic signature.
                </p>
              </div>
            </section>

            {/* FAQ */}
            <section aria-label="Frequently Asked Questions">
              <h2 className="font-cinzel text-gold text-2xl mb-6 text-center">Questions About Human Design & Ba Zi</h2>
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
            <section className="oracle-card rounded-sm p-10 text-center border-[rgba(61,139,111,0.3)]">
              <div className="font-noto-sc text-jade text-3xl mb-4">大運</div>
              <h2 className="font-cinzel text-cream text-2xl mb-4">Find Your Type's Timing Window</h2>
              <p className="text-[rgba(240,232,212,0.65)] max-w-xl mx-auto mb-8 leading-relaxed">
                Your free Ba Zi reading reveals your Day Master, current Da Yun decade, and how the cosmic environment is supporting or challenging your Human Design strategy right now.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Free Reading — Discover Your Type's Timing →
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
