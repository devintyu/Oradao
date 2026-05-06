import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Five Elements Personality Test: Discover Your Wu Xing Balance | OraDao',
  description: 'Are you Wood, Fire, Earth, Metal, or Water? The Five Elements test reveals your elemental composition and explains your personality, strengths, and challenges.',
  keywords: ['Five Elements test', 'Wu Xing personality', 'Wood Fire Earth Metal Water personality', 'Chinese five elements', 'elemental balance', 'Ba Zi elements', 'five elements quiz'],
  alternates: { canonical: 'https://oradao.com/five-elements-test' },
  openGraph: {
    title: 'Five Elements Personality Test: Discover Your Wu Xing Balance | OraDao',
    description: 'Are you Wood, Fire, Earth, Metal, or Water? The Five Elements test reveals your elemental personality.',
    url: 'https://oradao.com/five-elements-test',
    siteName: 'OraDao',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Five Elements Personality Test: Discover Your Wu Xing Balance',
    description: 'Are you Wood, Fire, Earth, Metal, or Water? Discover your elemental composition.',
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Five Elements Personality Test: Discover Your Wu Xing Balance',
  description: 'Are you Wood, Fire, Earth, Metal, or Water? The Five Elements test reveals your elemental composition and explains your personality, strengths, and challenges.',
  url: 'https://oradao.com/five-elements-test',
  publisher: { '@type': 'Organization', name: 'OraDao', url: 'https://oradao.com' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
    { '@type': 'ListItem', position: 2, name: 'Five Elements Test', item: 'https://oradao.com/five-elements-test' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What are the Five Elements in Chinese philosophy?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "The Five Elements (Wu Xing 五行) are Wood (木), Fire (火), Earth (土), Metal (金), and Water (水). In Chinese philosophy, these are not static substances but dynamic phases of energy that cycle through everything — seasons, time, the body, and personality. Each element has qualities: Wood drives growth, Fire brings warmth and recognition, Earth grounds and nurtures, Metal refines and structures, Water flows and deepens. Your Ba Zi chart reveals which elements dominate your character and which are under-represented.",
      },
    },
    {
      '@type': 'Question',
      name: 'Can I be more than one element?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Everyone is a mix of all five elements. What varies is the proportion. Your Ba Zi chart may show 40% Water, 30% Metal, 15% Wood, 10% Fire, and 5% Earth — making you primarily a Water-Metal type. The dominant element shapes your personality archetype; the secondary elements add nuance. A simple personality test can suggest your dominant element, but only your actual Ba Zi chart — calculated from your exact birth data — reveals the precise balance.",
      },
    },
    {
      '@type': 'Question',
      name: 'How does my elemental balance affect my life?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Your elemental balance operates in several ways. Dominant elements amplify their corresponding qualities in your personality and life circumstances. Excessive elements create the shadow expressions of those qualities — too much Fire becomes impulsiveness and burnout; too much Metal becomes rigidity and perfectionism. Deficient elements represent untapped potential and recurring challenges — the areas of life that require more conscious effort. The relationships between elements also matter: Wood feeds Fire, Fire creates Earth, and so on.",
      },
    },
    {
      '@type': 'Question',
      name: 'What happens if my elements are imbalanced?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Elemental imbalance is not a flaw — it is information. Most people have meaningful excesses and deficiencies that shape their specific life challenges and gifts. A chart with very little Earth may struggle with consistency and financial grounding but compensate with exceptional adaptability. A chart with excessive Metal may face rigidity and difficulty with warmth but brings extraordinary precision and standards. Understanding your imbalance allows you to work with it consciously rather than against it unconsciously.",
      },
    },
  ],
};

const ELEMENTS = [
  {
    element: 'Wood',
    chinese: '木',
    archetype: 'The Visionary',
    color: '#3D8B6F',
    bgColor: 'rgba(61,139,111,0.08)',
    borderColor: 'rgba(61,139,111,0.25)',
    traits: 'Growth-oriented, idealistic, pioneering, compassionate, expansive',
    strengths: 'Vision, creativity, resilience, ability to grow through adversity',
    challenges: 'Impatience, overextension, difficulty accepting limitations',
    shadow: 'Stagnation — when Wood cannot grow, it bends rigidly or splinters',
  },
  {
    element: 'Fire',
    chinese: '火',
    archetype: 'The Leader',
    color: '#CC4422',
    bgColor: 'rgba(200,80,40,0.08)',
    borderColor: 'rgba(200,80,40,0.25)',
    traits: 'Charismatic, passionate, warm, inspiring, visible, social',
    strengths: 'Leadership, enthusiasm, ability to motivate others, joy',
    challenges: 'Impulsiveness, burnout, seeking constant stimulation',
    shadow: 'Inflation — when Fire burns too bright, it consumes itself and others',
  },
  {
    element: 'Earth',
    chinese: '土',
    archetype: 'The Nurturer',
    color: '#C49828',
    bgColor: 'rgba(196,152,40,0.08)',
    borderColor: 'rgba(196,152,40,0.25)',
    traits: 'Dependable, caring, grounding, patient, practical, loyal',
    strengths: 'Consistency, reliability, ability to hold space for others, wealth accumulation',
    challenges: 'Over-giving, codependency, resistance to change, worry',
    shadow: 'Codependency — when Earth cannot say no, it becomes swamped',
  },
  {
    element: 'Metal',
    chinese: '金',
    archetype: 'The Perfectionist',
    color: '#A8B8C8',
    bgColor: 'rgba(168,184,200,0.08)',
    borderColor: 'rgba(168,184,200,0.25)',
    traits: 'Precise, principled, refined, disciplined, structured, aesthetic',
    strengths: 'Clarity, high standards, ability to cut through complexity, integrity',
    challenges: 'Rigidity, difficulty with imperfection, emotional coldness',
    shadow: 'Rigidity — when Metal cannot bend, it becomes brittle and breaks',
  },
  {
    element: 'Water',
    chinese: '水',
    archetype: 'The Philosopher',
    color: '#3355AA',
    bgColor: 'rgba(50,80,180,0.08)',
    borderColor: 'rgba(50,80,180,0.25)',
    traits: 'Deep, perceptive, wise, adaptive, introspective, mysterious',
    strengths: 'Depth, wisdom, intuition, ability to flow around obstacles, networking',
    challenges: 'Isolation, fear, difficulty with action, overthinking',
    shadow: 'Dissolution — when Water has no container, it loses its form entirely',
  },
];

export default function FiveElementsTestPage() {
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
              <span className="text-gold">Five Elements Test</span>
            </nav>
          </div>

          <section className="py-16 px-6 text-center bg-[radial-gradient(ellipse_at_center,_rgba(196,152,40,0.07)_0%,_rgba(7,7,12,1)_70%)]">
            <div className="max-w-4xl mx-auto">
              <div className="text-gold text-xs font-cinzel tracking-widest uppercase mb-4">Wu Xing — Five Elements Personality</div>
              <h1 className="font-cinzel text-cream text-3xl md:text-5xl leading-tight mb-6">
                Which Element<br />
                <span className="text-gold">Are You?</span>
              </h1>
              <p className="text-[rgba(240,232,212,0.7)] text-lg max-w-2xl mx-auto leading-relaxed mb-4">
                Wood, Fire, Earth, Metal, or Water — your elemental composition is written in your birth chart. It explains your personality, recurring patterns, greatest strengths, and deepest challenges.
              </p>
              <p className="text-[rgba(240,232,212,0.5)] text-sm max-w-xl mx-auto leading-relaxed mb-8">
                The most accurate Five Elements reading isn't a quiz — it's your Ba Zi chart. Calculate yours free.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Discover My Elements Free →
              </Link>
            </div>
          </section>

          <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">

            <section>
              <h2 className="font-cinzel text-gold text-2xl mb-3 text-center">The Five Element Archetypes</h2>
              <p className="text-[rgba(240,232,212,0.55)] text-sm text-center mb-8 max-w-2xl mx-auto">
                Each element carries a distinct personality archetype. Most people recognize themselves primarily in one or two — but your Ba Zi chart reveals your exact proportional mix.
              </p>
              <div className="space-y-4">
                {ELEMENTS.map(el => (
                  <div
                    key={el.element}
                    className="rounded-sm p-6"
                    style={{ background: el.bgColor, border: `1px solid ${el.borderColor}` }}
                  >
                    <div className="flex flex-col md:flex-row gap-5">
                      <div className="flex-shrink-0 text-center md:w-24">
                        <div className="font-noto-sc text-3xl mb-1" style={{ color: el.color }}>{el.chinese}</div>
                        <div className="font-cinzel text-cream text-sm">{el.element}</div>
                        <div className="text-[rgba(240,232,212,0.45)] text-xs mt-1">{el.archetype}</div>
                      </div>
                      <div className="flex-1 md:border-l md:border-[rgba(196,152,40,0.12)] md:pl-5 space-y-2">
                        <div>
                          <span className="text-gold text-xs font-cinzel uppercase tracking-wider">Traits: </span>
                          <span className="text-[rgba(240,232,212,0.72)] text-xs">{el.traits}</span>
                        </div>
                        <div>
                          <span className="text-jade text-xs font-cinzel uppercase tracking-wider">Strengths: </span>
                          <span className="text-[rgba(240,232,212,0.65)] text-xs">{el.strengths}</span>
                        </div>
                        <div>
                          <span className="text-[rgba(180,80,80,0.85)] text-xs font-cinzel uppercase tracking-wider">Challenges: </span>
                          <span className="text-[rgba(240,232,212,0.55)] text-xs">{el.challenges}</span>
                        </div>
                        <div>
                          <span className="text-[rgba(196,152,40,0.6)] text-xs font-cinzel uppercase tracking-wider">Shadow: </span>
                          <span className="text-[rgba(240,232,212,0.5)] text-xs italic">{el.shadow}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="oracle-card rounded-sm p-8">
              <h2 className="font-cinzel text-gold text-2xl mb-5">Why You Are Always a Mix</h2>
              <div className="text-[rgba(240,232,212,0.8)] leading-relaxed space-y-4">
                <p>
                  A simple quiz can point you toward your dominant element — but it cannot reveal the proportions. Ba Zi calculates your precise elemental composition across all four birth pillars, showing you not just what you are, but <strong className="text-cream">how much</strong> of each element shapes your character.
                </p>
                <div className="border-l-2 border-gold pl-5 py-2 my-4">
                  <p className="text-gold italic font-medium">
                    "Balance is the goal — not because any element is better, but because excessive and deficient elements both create suffering. Knowing your proportions is the first step toward conscious integration."
                  </p>
                </div>
                <p>
                  Your Ba Zi reading identifies which elements you have too much of (creating your shadow patterns) and which elements are missing (creating your recurring challenges) — and when the cosmic environment will naturally support restoring balance.
                </p>
              </div>
            </section>

            <section aria-label="Frequently Asked Questions">
              <h2 className="font-cinzel text-gold text-2xl mb-6 text-center">Questions About the Five Elements</h2>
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
              <div className="font-noto-sc text-jade text-3xl mb-4">五行</div>
              <h2 className="font-cinzel text-cream text-2xl mb-4">Get Your Exact Elemental Balance</h2>
              <p className="text-[rgba(240,232,212,0.65)] max-w-xl mx-auto mb-8 leading-relaxed">
                Your free Ba Zi reading reveals your precise Wu Xing composition — not a single element label but your actual proportional balance across all five, calculated from your birth data.
              </p>
              <Link
                href="/reading/free"
                className="inline-block bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all duration-300 hover:scale-105"
              >
                Free Five Elements Reading →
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
