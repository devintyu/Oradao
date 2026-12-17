import type { Metadata } from 'next';
import { PolicyShell } from '@/app/components/policy-shell';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How OraDao collects, uses, protects, and deletes personal information.',
  alternates: { canonical: 'https://oradao.com/privacy' },
};

export default function PrivacyPage() {
  return (
    <PolicyShell eyebrow="隱私" title="Privacy Policy" summary="This policy explains how OraDao handles the information you provide when using our readings, reports, membership, and account services.">
      <section>
        <h2>Information We Collect</h2>
        <ul>
          <li>Account and contact information, including your name and email address.</li>
          <li>Birth information, including date, time, and city of birth, plus the focus area you select.</li>
          <li>Generated charts, readings, reports, chat messages, and saved preferences.</li>
          <li>Subscription, purchase, and transaction status. Payment card details are handled by Stripe and are not stored by OraDao.</li>
          <li>Technical information such as IP address, device/browser information, pages visited, and service logs used for security, rate limiting, and performance.</li>
        </ul>
      </section>

      <section>
        <h2>How We Use Information</h2>
        <p>We use personal information to calculate and deliver requested readings, maintain your account, process purchases, provide customer support, prevent misuse, improve service reliability, and send service-related messages.</p>
        <p>Where permitted, we may send product news or offers. You can unsubscribe from marketing email at any time. Service messages about purchases, security, or account changes may still be sent.</p>
      </section>

      <section>
        <h2>Service Providers and International Processing</h2>
        <p>We use service providers to operate OraDao, including Supabase for authentication and data storage, Vercel for hosting, Stripe for payments, Anthropic for AI-assisted generation, and Resend for transactional email. They process information on our instructions and under their own applicable privacy terms.</p>
        <p>These providers may process information in countries other than your own. Where required, we use appropriate contractual and organizational safeguards for international transfers.</p>
      </section>

      <section>
        <h2>AI-Generated Readings</h2>
        <p>Information included in a reading request may be sent to an AI service to generate the requested content. Do not submit medical, financial, legal, or other highly sensitive information in free-text fields or Oracle Chat. Readings are for entertainment, education, and personal reflection only.</p>
      </section>

      <section>
        <h2>Retention, Security, and Deletion</h2>
        <p>We retain account and reading information while your account is active and as reasonably necessary to provide the service, comply with legal obligations, resolve disputes, and prevent fraud. We use technical and organizational safeguards, but no online system can guarantee absolute security.</p>
        <p>You may request access, correction, export, or deletion of your personal information by emailing oracle@oradao.com. We may need to verify your identity. Some transaction or security records may be retained when required by law.</p>
      </section>

      <section>
        <h2>Cookies, Age, and Your Choices</h2>
        <p>OraDao uses essential cookies and local storage for sign-in, security, and account preferences. Analytics or advertising technologies, if enabled, will be handled according to applicable consent requirements.</p>
        <p>OraDao is intended for adults aged 18 or older. We do not knowingly collect personal information from children.</p>
      </section>

      <section>
        <h2>Contact and Policy Updates</h2>
        <p>Questions or privacy requests may be sent to oracle@oradao.com. We may update this policy as the service changes. Material changes will be posted here with a revised effective date.</p>
      </section>
    </PolicyShell>
  );
}
