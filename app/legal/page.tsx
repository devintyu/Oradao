import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms, Privacy & Legal Disclosure | OraDao',
  description: 'OraDao platform terms, privacy policy, and legal disclosure for destiny intelligence readings and services.',
  alternates: { canonical: 'https://oradao.com/legal' },
  robots: { index: true, follow: false },
};

export default function LegalPage() {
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

      <div className="pt-20 max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="font-noto-sc text-gold text-3xl mb-3">條款</div>
          <h1 className="font-cinzel text-cream text-2xl mb-4">Legal &amp; Disclosure</h1>
          <p className="text-[rgba(240,232,212,0.55)] text-sm">Last updated: December 17, 2026</p>
        </div>

        <div className="space-y-8 text-[rgba(240,232,212,0.72)] text-sm leading-relaxed">

          <section className="oracle-card rounded-sm p-6">
            <h2 className="font-cinzel text-gold text-lg mb-4">Platform Disclosure</h2>
            <p className="mb-4">
              The readings, reports, interpretations, oracle sessions, daily intelligence, and all content provided
              through the OraDao platform (&ldquo;Content&rdquo;) are generated through the synthesis of traditional Chinese
              metaphysical systems including Ba Zi (八字), Zi Wei Dou Shu (紫微斗數), Wu Xing (五行), and I Ching (易經),
              together with Western astrological traditions including natal chart analysis, planetary transit
              interpretation, and archetypal frameworks.
            </p>
            <p className="mb-4">
              All Content on this platform is intended for personal reflection, self-exploration, and educational
              engagement with ancient wisdom traditions. OraDao and its affiliated entities make no representations,
              warranties, or guarantees regarding the accuracy, completeness, or outcome of any reading, report,
              or interpretation provided. Individual results and experiences will vary.
            </p>
            <p>
              Nothing contained within the OraDao platform constitutes, or should be construed as, professional
              financial, legal, medical, psychological, or therapeutic advice. Users are strongly encouraged to
              consult appropriately qualified professionals for decisions relating to health, finances, relationships,
              or legal matters.
            </p>
          </section>

          <section className="oracle-card rounded-sm p-6">
            <h2 className="font-cinzel text-gold text-lg mb-4">No Predictive Warranty</h2>
            <p className="mb-4">
              OraDao does not claim predictive certainty over future events, outcomes, or circumstances. All
              interpretations are reflective in nature and are offered as a lens through which users may explore
              patterns, tendencies, and possibilities within their own life journey.
            </p>
            <p>
              By accessing and using the OraDao platform, you acknowledge and agree that all Content is received
              in the spirit of ancient wisdom tradition and personal reflection, and that OraDao bears no liability
              for decisions made or actions taken based on platform Content.
            </p>
          </section>

          <section className="oracle-card rounded-sm p-6">
            <h2 className="font-cinzel text-gold text-lg mb-4">Age Requirement</h2>
            <p>
              Platform content is intended for users aged 18 and above. By using OraDao, you confirm that you
              are at least 18 years of age.
            </p>
          </section>

          <section className="oracle-card rounded-sm p-6">
            <h2 className="font-cinzel text-gold text-lg mb-4">Subscriptions &amp; Payments</h2>
            <p className="mb-4">
              OraDao subscriptions are billed monthly or annually as selected at checkout. Subscriptions
              auto-renew unless cancelled. You may cancel at any time through your Account page. Upon
              cancellation, access continues through the end of the current billing period.
            </p>
            <p className="mb-4">
              One-time purchases (e.g., the Complete Destiny Report) are non-refundable once the report
              has been generated and delivered, as the service is fully rendered at that point.
            </p>
            <p>
              All payments are processed securely by Stripe. OraDao does not store payment card information.
            </p>
            <p className="mt-4">
              Please review our <Link href="/subscription-terms" className="text-gold hover:text-cream">Subscription &amp; Cancellation Terms</Link> and{' '}
              <Link href="/refund-policy" className="text-gold hover:text-cream">Refund Policy</Link> for full details.
            </p>
          </section>

          <section className="oracle-card rounded-sm p-6">
            <h2 className="font-cinzel text-gold text-lg mb-4">Privacy</h2>
            <p className="mb-4">
              OraDao collects birth data (date, time, location) and email addresses to provide destiny readings.
              This data is used solely to calculate and deliver your chart and readings.
            </p>
            <p className="mb-4">
              We do not sell or share your personal data with third parties for marketing purposes. Birth data
              is stored securely and is only accessed to generate your readings.
            </p>
            <p>
              You may request deletion of your account and all associated data by contacting oracle@oradao.com.
            </p>
            <p className="mt-4">
              See the full <Link href="/privacy" className="text-gold hover:text-cream">Privacy Policy</Link> for information about service providers, retention, international processing, and your choices.
            </p>
          </section>

          <section className="oracle-card rounded-sm p-6">
            <h2 className="font-cinzel text-gold text-lg mb-4">Intellectual Property</h2>
            <p>
              All OraDao content, branding, algorithms, and AI-generated readings are the intellectual property
              of OraDao. Readings generated for you are for your personal use only. Redistribution, resale,
              or commercial use of OraDao content without written permission is prohibited.
            </p>
          </section>

          <section className="oracle-card rounded-sm p-6">
            <h2 className="font-cinzel text-gold text-lg mb-4">Contact</h2>
            <p>
              For questions about these terms or your account, contact us at{' '}
              <span className="text-gold">oracle@oradao.com</span>.
            </p>
          </section>

        </div>

        <div className="mt-10 text-center text-[rgba(240,232,212,0.35)] text-xs">
          &copy; {new Date().getFullYear()} OraDao. All rights reserved.
        </div>
      </div>
    </div>
  );
}
