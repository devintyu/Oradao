import type { Metadata } from 'next';
import { PolicyShell } from '@/app/components/policy-shell';

export const metadata: Metadata = {
  title: 'Subscription & Cancellation Terms',
  description: 'OraDao recurring billing, renewal, cancellation, and subscription access terms.',
  alternates: { canonical: 'https://oradao.com/subscription-terms' },
};

export default function SubscriptionTermsPage() {
  return (
    <PolicyShell eyebrow="訂閱" title="Subscription & Cancellation Terms" summary="These terms explain recurring billing, renewals, plan changes, and how to cancel an OraDao membership.">
      <section>
        <h2>Recurring Billing</h2>
        <p>By starting a paid membership, you authorize OraDao and Stripe to charge the displayed subscription price and applicable taxes to your selected payment method at the beginning of each billing period until cancellation.</p>
        <p>The checkout page shows the plan, billing frequency, currency, and price before you confirm payment. Subscriptions renew automatically on the applicable monthly or annual renewal date.</p>
      </section>

      <section>
        <h2>Trials and Promotions</h2>
        <p>If a trial or promotional period is offered, its duration and post-promotion price will be disclosed at checkout. Unless you cancel before the trial or promotion ends, the subscription converts to the disclosed paid plan.</p>
      </section>

      <section>
        <h2>Cancellation</h2>
        <p>You may cancel at any time from the Account page by opening the Stripe billing portal. Cancellation becomes effective at the end of the current paid billing period, and you will retain access until then. Cancelling does not automatically refund charges already paid.</p>
        <p>If account cancellation controls are unavailable, email oracle@oradao.com from the email associated with your account before the next renewal date.</p>
      </section>

      <section>
        <h2>Plan and Price Changes</h2>
        <p>Upgrades may take effect immediately and may result in a prorated charge shown by Stripe. Downgrades normally take effect at the next renewal. We will provide advance notice of material price changes where required; continued use after the effective date constitutes acceptance unless you cancel first.</p>
      </section>

      <section>
        <h2>Failed Payments and Access</h2>
        <p>If a payment fails, we or Stripe may retry the payment and notify you. Access to paid features may be limited or suspended until payment succeeds. You remain responsible for charges incurred before cancellation.</p>
      </section>

      <section>
        <h2>Refunds and Mandatory Rights</h2>
        <p>Refund requests are governed by the OraDao Refund Policy. These terms do not limit consumer rights that cannot be waived under applicable law.</p>
      </section>
    </PolicyShell>
  );
}
