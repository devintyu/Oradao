import Link from 'next/link';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-deep text-cream flex flex-col">
      <div className="py-6 px-6 flex justify-center border-b border-[rgba(196,152,40,0.08)]">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <span className="font-noto-sc text-gold text-2xl">神諭之道</span>
          <span className="font-cinzel text-cream text-sm hidden sm:block">OraDao</span>
        </Link>
      </div>
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        {children}
      </div>
      <div className="py-4 text-center text-[rgba(240,232,212,0.45)] text-xs border-t border-[rgba(196,152,40,0.08)]">
        For entertainment and personal reflection purposes only · © OraDao
      </div>
    </div>
  );
}
