'use client';

import Link from 'next/link';

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://oradao.com' },
    { '@type': 'ListItem', position: 2, name: 'Pricing', item: 'https://oradao.com/pricing' },
  ],
};

const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'OraDao Destiny Intelligence Plans',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'Product',
        name: 'Free Oracle Reading',
        description: '350-word oracle reading covering dominant element, blockage pattern, hidden opportunity, and critical timing window.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: 'https://oradao.com/reading/free' },
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'Product',
        name: 'Complete Destiny Report',
        description: '12-section destiny intelligence report: Soul Architecture, Wealth Gate, Relationship Code, Career Blueprint, Da Yun Timeline, and more.',
        offers: { '@type': 'Offer', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: 'https://oradao.com/pricing' },
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': 'Product',
        name: 'Seeker Membership',
        description: 'Daily Fortune readings, 20 Oracle Chat messages/month, Year Intelligence, compatibility checker.',
        offers: { '@type': 'Offer', price: '19', priceCurrency: 'USD', priceSpecification: { '@type': 'UnitPriceSpecification', price: '19', priceCurrency: 'USD', unitCode: 'MON' }, availability: 'https://schema.org/InStock', url: 'https://oradao.com/pricing' },
      },
    },
    {
      '@type': 'ListItem',
      position: 4,
      item: {
        '@type': 'Product',
        name: 'Initiate Membership',
        description: 'Everything in Seeker plus 60 Oracle Chat messages, Full Report included, Annual Intelligence, Da Yun deep-dive.',
        offers: { '@type': 'Offer', price: '39', priceCurrency: 'USD', priceSpecification: { '@type': 'UnitPriceSpecification', price: '39', priceCurrency: 'USD', unitCode: 'MON' }, availability: 'https://schema.org/InStock', url: 'https://oradao.com/pricing' },
      },
    },
    {
      '@type': 'ListItem',
      position: 5,
      item: {
        '@type': 'Product',
        name: 'Oracle Membership',
        description: 'Unlimited Oracle Chat, monthly live group reading, advanced compatibility analysis, API access.',
        offers: { '@type': 'Offer', price: '79', priceCurrency: 'USD', priceSpecification: { '@type': 'UnitPriceSpecification', price: '79', priceCurrency: 'USD', unitCode: 'MON' }, availability: 'https://schema.org/InStock', url: 'https://oradao.com/pricing' },
      },
    },
    {
      '@type': 'ListItem',
      position: 6,
      item: {
        '@type': 'Product',
        name: 'Pattern Destiny Report',
        description: 'Complete shadow pattern analysis with elemental root cause, timing windows for transformation, and personalized integration protocol.',
        offers: { '@type': 'Offer', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: 'https://oradao.com/pricing' },
      },
    },
    {
      '@type': 'ListItem',
      position: 7,
      item: {
        '@type': 'Product',
        name: 'Manifestation Timing Report',
        description: 'Your personal manifestation calendar: Da Yun decade theme, annual power windows, and monthly precision timing for intentions.',
        offers: { '@type': 'Offer', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: 'https://oradao.com/pricing' },
      },
    },
    {
      '@type': 'ListItem',
      position: 8,
      item: {
        '@type': 'Product',
        name: 'Energy Blueprint Report',
        description: 'Complete chakra-element mapping: blocked energy centers identified via Ba Zi, personalized balancing protocol, and timing for energy work.',
        offers: { '@type': 'Offer', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: 'https://oradao.com/pricing' },
      },
    },
  ],
};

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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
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

        {/* One-Time Reports */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <div className="font-noto-sc text-gold text-2xl mb-2">一次性報告</div>
            <h2 className="font-cinzel text-cream text-2xl">One-Time Reports</h2>
            <p className="text-[rgba(240,232,212,0.5)] text-sm mt-2">Deep intelligence on specific topics. One payment, yours forever.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Full Destiny Report',
                chinese: '完整報告',
                price: '$19.99',
                product: 'report',
                desc: '12-section complete destiny intelligence: Soul Architecture, Wealth Gate, Relationship Code, Career Blueprint, Da Yun Timeline, 90-Day Window.',
                badge: 'BEST VALUE',
              },
              {
                title: 'Pattern Destiny Report',
                chinese: '模式命運',
                price: '$24.99',
                product: 'pattern-report',
                desc: 'Complete shadow pattern analysis with elemental root cause identification, timing windows for transformation, and personalized integration protocol.',
                badge: 'NEW',
              },
              {
                title: 'Manifestation Timing',
                chinese: '顯化時機',
                price: '$14.99',
                product: 'manifest-report',
                desc: 'Your personal manifestation calendar: Da Yun decade theme, annual power windows, monthly precision timing, and element stacking strategies.',
                badge: 'NEW',
              },
              {
                title: 'Energy Blueprint',
                chinese: '能量藍圖',
                price: '$19.99',
                product: 'energy-report',
                desc: 'Chakra-element mapping from your chart: blocked centers identified, personalized balancing protocol, daily practices, and timing for energy work.',
                badge: 'NEW',
              },
            ].map((report) => (
              <div key={report.product} className="oracle-card rounded-sm p-6 flex flex-col relative">
                {report.badge && (
                  <div className={`absolute -top-2 right-4 text-xs font-bold px-3 py-0.5 font-cinzel ${
                    report.badge === 'BEST VALUE' ? 'bg-gold text-deep' : 'bg-jade text-cream'
                  }`}>
                    {report.badge}
                  </div>
                )}
                <div className="font-noto-sc text-gold text-lg mb-1 text-center">{report.chinese}</div>
                <div className="font-cinzel text-cream text-sm text-center mb-2">{report.title}</div>
                <div className="text-gold text-2xl text-center mb-4">{report.price}</div>
                <p className="text-[rgba(240,232,212,0.6)] text-xs leading-relaxed mb-6 flex-1">{report.desc}</p>
                <button
                  onClick={() => handleCheckout(report.product)}
                  className="w-full py-3 border border-[rgba(196,152,40,0.4)] text-gold font-cinzel text-sm hover:border-gold hover:bg-[rgba(196,152,40,0.05)] transition-all"
                >
                  Purchase — {report.price}
                </button>
              </div>
            ))}
          </div>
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
    </>
  );
}
