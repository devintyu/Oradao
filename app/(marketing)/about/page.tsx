import Link from 'next/link';

export const metadata = {
  title: 'About OraDao — The Oracle of East and West',
  description: 'The story behind the fusion of Ba Zi and Western Astrology.',
};

export default function AboutPage() {
  return (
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
          <div className="font-noto-sc text-gold text-5xl mb-4">關於</div>
          <h1 className="font-cinzel text-cream text-3xl md:text-4xl mb-6">About OraDao</h1>
          <p className="text-[rgba(240,232,212,0.6)] text-lg max-w-2xl mx-auto leading-relaxed">
            Where the Oracle of the West meets the Way of the East — for the first time.
          </p>
        </div>

        <div className="space-y-12">
          <section className="oracle-card rounded-sm p-8">
            <div className="font-cinzel text-gold text-xl mb-4">The Vision</div>
            <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
              <p>
                Two of the most sophisticated destiny intelligence systems humanity has ever developed evolved
                on opposite sides of the world over thousands of years — and never spoke to each other.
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

          <section className="oracle-card rounded-sm p-6 border-[rgba(61,139,111,0.3)]">
            <div className="text-jade text-sm font-cinzel mb-2">Important Disclaimer</div>
            <p className="text-[rgba(240,232,212,0.6)] text-sm leading-relaxed">
              OraDao readings are provided for entertainment and personal reflection purposes only. They do not constitute
              professional advice of any kind, including medical, psychological, financial, or legal advice. If you are
              experiencing personal difficulties, please consult qualified professionals.
            </p>
          </section>
        </div>

        <div className="text-center mt-16">
          <Link href="/reading/free" className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all">
            Receive Your Free Reading →
          </Link>
        </div>
      </div>
    </div>
  );
}
