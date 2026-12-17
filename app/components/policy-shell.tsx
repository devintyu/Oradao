import Link from 'next/link';

export function PolicyShell({
  eyebrow,
  title,
  summary,
  children,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-deep text-cream">
      <nav className="border-b border-[rgba(196,152,40,0.1)] bg-[rgba(7,7,12,0.95)] px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="font-noto-sc text-gold text-xl">神諭之道</span>
          <span className="font-cinzel text-cream text-sm hidden sm:block">OraDao</span>
        </Link>
        <Link href="/reading/free" className="bg-gold text-deep px-5 py-2 text-sm font-cinzel font-bold hover:bg-[#d4a830] transition-all">
          Free Reading
        </Link>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <header className="text-center mb-12">
          <div className="font-noto-sc text-gold text-3xl mb-3">{eyebrow}</div>
          <h1 className="font-cinzel text-cream text-3xl mb-4">{title}</h1>
          <p className="text-[rgba(240,232,212,0.65)] leading-relaxed">{summary}</p>
          <p className="text-[rgba(240,232,212,0.45)] text-sm mt-4">Effective: December 17, 2026</p>
        </header>

        <div className="space-y-8 text-[rgba(240,232,212,0.75)] text-sm leading-relaxed [&_section]:oracle-card [&_section]:rounded-sm [&_section]:p-6 [&_h2]:font-cinzel [&_h2]:text-gold [&_h2]:text-lg [&_h2]:mb-4 [&_p+p]:mt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2">
          {children}
        </div>

        <nav aria-label="Legal policies" className="mt-12 pt-8 border-t border-[rgba(196,152,40,0.15)] flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
          <Link href="/privacy" className="text-gold hover:text-cream">Privacy Policy</Link>
          <Link href="/refund-policy" className="text-gold hover:text-cream">Refund Policy</Link>
          <Link href="/subscription-terms" className="text-gold hover:text-cream">Subscription Terms</Link>
          <Link href="/legal" className="text-gold hover:text-cream">Terms &amp; Disclosure</Link>
        </nav>
      </main>
    </div>
  );
}
