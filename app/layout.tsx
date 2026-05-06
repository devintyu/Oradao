import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://oradao.com'),
  title: {
    default: 'OraDao — 神諭之道 | East × West Destiny Intelligence',
    template: '%s | OraDao',
  },
  description: 'The only platform that fuses Ba Zi Four Pillars (八字) with Western natal astrology to deliver unified destiny intelligence. Free Oracle reading in seconds.',
  keywords: [
    'ba zi', 'four pillars of destiny', 'bazi reading', 'chinese astrology',
    'western astrology', 'natal chart', 'destiny reading', 'oracle',
    'wu xing', 'five elements', 'da yun', 'saturn return', 'north node',
    '八字', '五行', '大運', '神諭', 'free astrology reading',
    'east west astrology', 'fusion astrology', 'destiny intelligence',
  ],
  authors: [{ name: 'OraDao', url: 'https://oradao.com' }],
  creator: 'OraDao',
  publisher: 'OraDao',
  category: 'astrology',
  icons: {
    icon: '/Dragon-seal.png',
    apple: '/Dragon-seal.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://oradao.com',
    siteName: 'OraDao',
    title: 'OraDao — 神諭之道 | East × West Destiny Intelligence',
    description: 'The only platform that fuses Ba Zi Four Pillars with Western natal astrology. Free Oracle reading.',
    images: [
      {
        url: '/Dragon-seal.png',
        width: 1254,
        height: 1254,
        alt: 'OraDao — 神諭之道 Oracle Seal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@oradao',
    creator: '@oradao',
    title: 'OraDao — East × West Destiny Intelligence',
    description: 'Ba Zi Four Pillars + Western Astrology fused into one Oracle reading.',
    images: ['/Dragon-seal.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: {
    canonical: 'https://oradao.com',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://oradao.com/#website',
      url: 'https://oradao.com',
      name: 'OraDao',
      description: 'East × West Destiny Intelligence — Ba Zi Four Pillars fused with Western Astrology',
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: 'https://oradao.com/blog?q={search_term_string}' },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://oradao.com/#organization',
      name: 'OraDao',
      url: 'https://oradao.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://oradao.com/Dragon-seal.png',
        width: 1254,
        height: 1254,
      },
      sameAs: [],
      description: 'OraDao is the only destiny intelligence platform that simultaneously calculates Ba Zi Four Pillars and Western natal charts, fusing 5,000 years of Eastern and Western wisdom.',
    },
    {
      '@type': 'Service',
      '@id': 'https://oradao.com/#service',
      name: 'Oracle Destiny Reading',
      provider: { '@id': 'https://oradao.com/#organization' },
      serviceType: 'Astrology Reading',
      description: 'Free and premium destiny readings combining Ba Zi Four Pillars with Western natal astrology.',
      offers: [
        {
          '@type': 'Offer',
          name: 'Free Oracle Reading',
          price: '0',
          priceCurrency: 'USD',
          url: 'https://oradao.com/reading/free',
        },
        {
          '@type': 'Offer',
          name: 'Complete Destiny Report',
          price: '19.99',
          priceCurrency: 'USD',
          url: 'https://oradao.com/pricing',
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Noto+Serif+SC:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-deep antialiased">{children}</body>
    </html>
  );
}
