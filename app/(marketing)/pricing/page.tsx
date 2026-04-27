'use client';

import Link from 'next/link';

const TIERS = [
  {
    tier: 'Seeker',
    chinese: '求道者',
    price: '$19',
    period: '/month',
    product: 'seeker',
    highlight: false,
    description: 'Begin your destiny intelligence journey',
    features: [
      'Daily Fortune readings',
      '20 Oracle Chat messages/month',
      'Current Year (流年) Intelligence',
      'Compatibility checker',
      'Basic chart access',
    ],
    notIncluded: ['Full Report', 'Annual 3-year Intelligence', 'Unlimited Oracle Chat'],
  },
  {
    tier: 'Initiate',
    chinese: '入門者',
    price: '$39',
    period: '/month',
    product: 'initiate',
    highlight: true,
    description: 'Complete destiny intelligence at your fingertips',
    features: [
      'Everything in Seeker',
      '60 Oracle Chat messages/month',
      'Complete Full Report ($19.99 value)',
      '2025–2027 Annual Intelligence',
      'Priority Oracle responses',
      'Da Yun deep-dive analysis',
    ],
    notIncluded: ['Unlimited Oracle Chat', 'Live group readings'],
  },
  {
    tier: 'Oracle',
    chinese: '神諭者',
    price: '$79',
    period: '/month',
    product: 'oracle',
    highlight: false,
    description: 'The complete Oracle experience, no limits',
    features: [
      'Everything in Initiate',
      'Unlimited Oracle Chat',
      'Monthly live group reading',
      'Advanced compatibility analysis',
      'API access for developers',
      'Early access to new features',
    ],
    notIncluded: [],
  },
];

export default function PricingPage() {
  const handleCheckout = async (product: string) => {
    const token = localStorage.getItem('oradao_token');
    if (!token) {
      window.location.href = '/reading/free';
      return;
    }
    const res = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ product }),
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
  };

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

      <div className="pt-20 max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <div className="font-noto-sc text-gold text-4xl mb-4">選擇您的路徑</div>
          <h1 className="font-cinzel text-cream text-3xl md:text-4xl mb-4">Choose Your Path</h1>
          <p className="text-[rgba(240,232,212,0.6)] max-w-2xl mx-auto leading-relaxed">
            The Oracle meets you where you are. Begin free, deepen your practice, or access the complete Oracle experience.
          </p>
        </div>

        {/* Free Tier */}
        <div className="oracle-card rounded-sm p-6 text-center max-w-md mx-auto mb-12">
          <div className="font-noto-sc text-jade text-xl mb-1">免費</div>
          <div className="font-cinzel text-cream text-xl mb-2">Free Oracle Reading</div>
          <div className="text-gold text-3xl mb-4">$0</div>
          <p className="text-[rgba(240,232,212,0.6)] text-sm mb-6 leading-relaxed">
            350-word oracle reading. Your dominant element, blockage pattern, hidden opportunity, and critical timing window.
          </p>
          <Link href="/reading/free" className="block text-center border border-[rgba(196,152,40,0.4)] text-gold py-3 font-cinzel hover:border-gold transition-all">
            Begin Free →
          </Link>
        </div>

        {/* Subscription Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {TIERS.map((tier) => (
            <div
              key={tier.tier}
              className={`oracle-card rounded-sm p-8 flex flex-col relative ${tier.highlight ? 'border-gold shadow-[0_0_40px_rgba(196,152,40,0.2)]' : ''}`}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-deep text-xs font-bold px-4 py-1 font-cinzel whitespace-nowrap">
                  MOST POPULAR
                </div>
              )}
              <div className="font-noto-sc text-jade text-lg mb-1 text-center">{tier.chinese}</div>
              <div className="font-cinzel text-cream text-2xl text-center mb-1">{tier.tier}</div>
              <div className="text-center mb-2">
                <span className="text-gold text-4xl font-light">{tier.price}</span>
                <span className="text-[rgba(240,232,212,0.72)] text-sm">{tier.period}</span>
              </div>
              <p className="text-[rgba(240,232,212,0.72)] text-xs text-center mb-8">{tier.description}</p>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-[rgba(240,232,212,0.8)]">
                    <span className="text-jade text-xs mt-1">◆</span>{f}
                  </li>
                ))}
                {tier.notIncluded.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-[rgba(240,232,212,0.55)] line-through">
                    <span className="text-[rgba(240,232,212,0.45)] text-xs mt-1">◇</span>{f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleCheckout(tier.product)}
                className={`py-3 font-cinzel text-sm transition-all ${
                  tier.highlight
                    ? 'bg-gold text-deep hover:bg-[#d4a830]'
                    : 'border border-[rgba(196,152,40,0.4)] text-gold hover:border-gold hover:bg-[rgba(196,152,40,0.05)]'
                }`}
              >
                Begin {tier.tier} Path
              </button>
            </div>
          ))}
        </div>

        {/* One-Time Report */}
        <div className="oracle-card rounded-sm p-8 max-w-2xl mx-auto text-center mb-12">
          <div className="font-noto-sc text-gold text-2xl mb-2">完整報告</div>
          <div className="font-cinzel text-cream text-2xl mb-3">One-Time Full Report</div>
          <div className="text-gold text-4xl mb-4">$19.99</div>
          <p className="text-[rgba(240,232,212,0.7)] mb-6 max-w-lg mx-auto leading-relaxed text-sm">
            Your complete 12-section Destiny Intelligence Report. Soul Architecture, Wealth Gate, Relationship Code,
            Career Blueprint, Da Yun Timeline, 2025–2027 Intelligence, Critical 90-Day Window, Power Activation Protocol.
            One payment, yours forever.
          </p>
          <button
            onClick={() => handleCheckout('report')}
            className="bg-gold text-deep px-10 py-4 font-cinzel text-base font-bold hover:bg-[#d4a830] transition-all"
          >
            Purchase Full Report — $19.99
          </button>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto space-y-4 mb-12">
          <h2 className="font-cinzel text-gold text-2xl text-center mb-8">Questions</h2>
          {[
            {
              q: 'Do I need my exact birth time?',
              a: 'Your birth time determines your Hour Pillar (時柱) and Rising Sign — the most personal aspects of your chart. Without it, the Oracle calculates the other three pillars and your Sun/Moon signs, which still provide deep intelligence. With an exact time, the reading becomes significantly more precise.',
            },
            {
              q: 'How is this different from other astrology apps?',
              a: 'OraDao is the only platform that simultaneously calculates and fuses complete Ba Zi Four Pillars with Western natal chart intelligence. Most apps do one or the other. The fusion reveals patterns and timing that neither tradition alone can show.',
            },
            {
              q: 'Can I cancel my subscription anytime?',
              a: 'Yes. Cancel at any time through your Account page. Your access continues through the end of the billing period.',
            },
            {
              q: 'How accurate are OraDao readings?',
              a: 'OraDao synthesizes over 5,000 years of Imperial Chinese destiny intelligence with Western celestial science. Our dual-system analysis draws from the same astronomical and metaphysical traditions that guided emperors, scholars, and navigators across millennia. Many seekers find profound resonance and clarity in their readings. As with all wisdom traditions, the depth of insight you receive is deeply personal — and unique to your chart configuration.',
            },
          ].map((faq) => (
            <div key={faq.q} className="oracle-card rounded-sm p-6">
              <div className="font-cinzel text-cream mb-3">{faq.q}</div>
              <p className="text-[rgba(240,232,212,0.6)] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        {/* Legal Disclaimer */}
        <div className="border-t border-[rgba(196,152,40,0.15)] pt-8 max-w-[600px] mx-auto mt-8">
          <p style={{ fontSize: '11px', color: '#3A3830', lineHeight: '1.7', textAlign: 'center' }}>
            <strong style={{ color: '#3A3830' }}>OraDao Platform Terms &amp; Disclosure</strong>
            {' '}The readings, reports, interpretations, oracle sessions, daily intelligence, and all content provided through the OraDao platform (&ldquo;Content&rdquo;) are generated through the synthesis of traditional Chinese metaphysical systems including Ba Zi (八字), Zi Wei Dou Shu (紫微斗數), Wu Xing (五行), and I Ching (易經), together with Western astrological traditions including natal chart analysis, planetary transit interpretation, and archetypal frameworks. All Content on this platform is intended for personal reflection, self-exploration, and educational engagement with ancient wisdom traditions. OraDao and its affiliated entities make no representations, warranties, or guarantees regarding the accuracy, completeness, or outcome of any reading, report, or interpretation provided. Individual results and experiences will vary. Nothing contained within the OraDao platform constitutes, or should be construed as, professional financial, legal, medical, psychological, or therapeutic advice. Users are strongly encouraged to consult appropriately qualified professionals for decisions relating to health, finances, relationships, or legal matters. OraDao does not claim predictive certainty over future events, outcomes, or circumstances. All interpretations are reflective in nature and are offered as a lens through which users may explore patterns, tendencies, and possibilities within their own life journey. By accessing and using the OraDao platform, you acknowledge and agree that all Content is received in the spirit of ancient wisdom tradition and personal reflection, and that OraDao bears no liability for decisions made or actions taken based on platform Content. Platform content is intended for users aged 18 and above. © 2025 OraDao. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
