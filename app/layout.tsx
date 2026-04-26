import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'OraDao — 神諭之道 | East × West Destiny Intelligence',
  description: 'The Oracle of the West meets the Way of the East. Receive your complete destiny reading through the fusion of Ba Zi and Western Astrology.',
  keywords: 'ba zi, four pillars, western astrology, destiny reading, chinese astrology, oracle',
  icons: {
    icon: '/Dragon-seal.png',
    apple: '/Dragon-seal.png',
  },
  openGraph: {
    title: 'OraDao — 神諭之道',
    description: 'Premium East × West Destiny Intelligence Platform',
    siteName: 'OraDao',
    images: [
      {
        url: '/Dragon-seal.png',
        width: 1254,
        height: 1254,
        alt: 'OraDao — 神諭之道',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OraDao — 神諭之道',
    description: 'Premium East × West Destiny Intelligence Platform',
    images: ['/Dragon-seal.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Noto+Serif+SC:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-deep antialiased">{children}</body>
    </html>
  );
}
