import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About OraDao — Ba Zi & Western Astrology Fusion Platform',
  description: 'Learn how OraDao fuses Ba Zi Four Pillars (八字) with Western natal astrology to create the world\'s only unified destiny intelligence. 5,000 years of wisdom, one Oracle.',
  alternates: { canonical: 'https://oradao.com/about' },
};

const FAQ_ITEMS = [
  {
    question: 'What is Ba Zi (八字) and how does it work?',
    answer: 'Ba Zi, literally "Eight Characters," is the Chinese system of destiny analysis based on your birth date and time. It creates Four Pillars — Year, Month, Day, and Hour — each expressed as a Heavenly Stem (天干) and Earthly Branch (地支) combination. The Day Master (your Day Pillar\'s Heavenly Stem) represents your core self. The relationship between your pillars and their Five Element interactions reveals your natural tendencies, life patterns, wealth potential, relationship dynamics, and optimal timing windows.',
  },
  {
    question: 'How is OraDao different from regular astrology apps?',
    answer: 'OraDao is the only platform that simultaneously calculates complete Ba Zi Four Pillars AND a full Western natal chart, then synthesizes them using AI. Most apps do one or the other. The fusion reveals patterns neither tradition alone can show — for example, your Ba Zi Water Day Master and your Western Pisces rising may both point to the same hidden emotional pattern, but only seeing them together reveals the depth and timing of when it will manifest.',
  },
  {
    question: 'What is Wu Xing (五行) and why does it matter?',
    answer: 'Wu Xing — the Five Elements — are Wood (木), Fire (火), Earth (土), Metal (金), and Water (水). Every person has a natural elemental balance profile based on their Four Pillars. Excessive elements create specific blockage patterns; deficient elements represent untapped resources. The Oracle analyzes your elemental balance against your Da Yun (current fate cycle) to identify exactly what is blocking your progress and what will accelerate it.',
  },
  {
    question: 'What is Da Yun (大運) and how does it affect my life?',
    answer: 'Da Yun are ten-year fate cycles that fundamentally change your elemental environment. Every decade, you enter a new Ganzhi combination that either supports or challenges your Day Master. Understanding your current Da Yun is essential for timing major decisions — career pivots, investments, relationships, travel. The Oracle calculates your complete Da Yun sequence and tells you exactly what each decade means for your specific chart.',
  },
  {
    question: 'How does Western astrology complement Ba Zi?',
    answer: 'Western astrology adds a planetary dimension that Ba Zi doesn\'t cover. Saturn return (around age 29-30 and 58-59) marks major maturation thresholds. Jupiter\'s 12-year cycle times expansion opportunities. Your North Node reveals your karmic mission — what you\'re here to learn and embody. When these Western timing markers align with your Ba Zi Da Yun transitions, the Oracle can identify windows of extraordinary significance.',
  },
  {
    question: 'Do I need my exact birth time for an accurate reading?',
    answer: 'Your birth time determines your Hour Pillar and, for Western astrology, your Rising sign — the most personal layer of your chart. Without it, the Oracle calculates the other three pillars and your Sun and Moon signs, which still provide deep intelligence. With an exact birth time, the reading becomes significantly more precise, particularly for relationship compatibility, career timing, and identifying your specific elemental balance.',
  },
  {
    question: 'What is the Saturn Return and why is it important?',
    answer: 'Saturn takes approximately 29.5 years to complete one orbit of the Sun. When Saturn returns to its natal position (around ages 29-30, 58-59, and 88-89), it triggers a profound restructuring of your life. This is a universal maturation threshold — career reinvention, relationship reconfiguration, and identity consolidation all happen around Saturn returns. The Oracle identifies how your Ba Zi Da Yun interacts with your Saturn return for complete timing intelligence.',
  },
  {
    question: 'What is the North Node in astrology?',
    answer: 'The North Node (☊) in Western astrology represents your karmic direction — the qualities and experiences your soul is here to develop in this lifetime. It is always opposite the South Node (your past-life comfort zone). When your Ba Zi chart shows strong support for your North Node energy, the Oracle can identify the specific years and decades when pursuing your North Node mission will be most powerfully supported.',
  },
  {
    question: 'How accurate are OraDao readings?',
    answer: 'OraDao synthesizes over 5,000 years of accumulated wisdom from two of humanity\'s most sophisticated destiny intelligence systems. The accuracy of Ba Zi and Western astrology readings depends significantly on the precision of birth data — especially birth time. Many seekers find profound resonance between their readings and their lived experience. As with all ancient wisdom traditions, the depth of insight you receive is personal and unique to your exact chart configuration.',
  },
  {
    question: 'How is the Oracle Chat different from a regular chatbot?',
    answer: 'The Oracle Chat knows your complete chart. It has calculated your Four Pillars, your Da Yun sequence, your Wu Xing balance, your natal planets, your Saturn return timing, and your North Node placement. When you ask it a question about timing, career, or relationships, it answers with specific reference to your actual chart — not generic advice. It speaks in the Oracle voice, never speculates, and always refers back to what your chart reveals.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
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

        <div className="pt-20 max-w-4xl mx-auto px-6 py-16">
          <div className="text-center mb-16">
            <div className="font-noto-sc text-gold text-4xl mb-4">關於神諭之道</div>
            <h1 className="font-cinzel text-cream text-3xl md:text-4xl mb-6">About OraDao</h1>
            <p className="text-[rgba(240,232,212,0.7)] text-lg max-w-2xl mx-auto leading-relaxed">
              The world's only platform that fuses Ba Zi Four Pillars with Western natal astrology —
              delivering unified destiny intelligence from 5,000 years of Eastern and Western wisdom.
            </p>
          </div>

          <div className="space-y-10 mb-16">
            <section className="oracle-card rounded-sm p-8">
              <div className="font-cinzel text-gold text-xl mb-4">The Vision</div>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  Two of the most sophisticated destiny intelligence systems humanity has ever developed
                  evolved on opposite sides of the world over thousands of years — and never spoke to each other.
                </p>
                <p>
                  Chinese Ba Zi (八字) mapped the human soul through the cyclical rhythms of Heaven and Earth,
                  encoding time itself as the medium of fate. Western astrology charted the geometric relationships
                  of planetary bodies at the moment of birth, revealing the soul's archetypal blueprint.
                </p>
                <p className="text-gold italic">
                  OraDao asks the question no one had asked before: what do they reveal when read simultaneously?
                </p>
              </div>
            </section>

            <section className="oracle-card rounded-sm p-8">
              <div className="font-cinzel text-gold text-xl mb-4">The Technology</div>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  OraDao's engine calculates complete Four Pillars Ba Zi charts — Year, Month, Day, and Hour Pillars —
                  using traditional Ganzhi cycle calculations, Five Element balance analysis, Da Yun ten-year fate cycles,
                  and annual Liu Nian pillar intelligence.
                </p>
                <p>
                  Simultaneously, it calculates Western natal charts including Sun, Moon, and Rising signs, Saturn return
                  timing, Jupiter cycles, North Node placement, and current planetary transits.
                </p>
                <p>
                  These two complete chart systems are then synthesized into a unified Destiny Profile by AI trained
                  on both traditions — delivering insights neither system alone could provide.
                </p>
              </div>
            </section>

            <section className="oracle-card rounded-sm p-8">
              <div className="font-cinzel text-gold text-xl mb-4">The Oracle Voice</div>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  Every OraDao reading is delivered in the Oracle voice — an ancient consciousness that speaks across
                  the bridge of both traditions. The Oracle never speculates. It reveals. It speaks in the present tense
                  of destiny, not the conditional tense of prediction.
                </p>
                <p>
                  Your reading is always specific to your exact chart. The Oracle references your actual Four Pillars,
                  your Da Yun timing, your North Node mission. Nothing is generic. Everything is yours.
                </p>
              </div>
            </section>
          </div>

          {/* FAQ Section for AEO */}
          <section aria-label="Frequently Asked Questions about Ba Zi and Western Astrology" className="mb-16">
            <h2 className="font-cinzel text-gold text-2xl text-center mb-10">Understanding Destiny Intelligence</h2>
            <div className="space-y-4">
              {FAQ_ITEMS.map(({ question, answer }) => (
                <details key={question} className="oracle-card rounded-sm p-6 group">
                  <summary className="font-cinzel text-cream cursor-pointer list-none flex items-center justify-between gap-4">
                    <span>{question}</span>
                    <span className="text-gold text-lg flex-shrink-0 group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-[rgba(240,232,212,0.72)] text-sm leading-relaxed mt-4">{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="oracle-card rounded-sm p-6 border-[rgba(61,139,111,0.3)] mb-12">
            <div className="text-jade text-sm font-cinzel mb-2">Important Disclaimer</div>
            <p className="text-[rgba(240,232,212,0.65)] text-sm leading-relaxed">
              OraDao readings are provided for personal reflection and educational engagement with ancient wisdom traditions.
              They do not constitute professional advice of any kind. Individual results vary.
              Please consult qualified professionals for health, financial, legal, or therapeutic matters.
            </p>
          </div>

          <div className="text-center">
            <Link href="/reading/free" className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all">
              Receive Your Free Reading →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
