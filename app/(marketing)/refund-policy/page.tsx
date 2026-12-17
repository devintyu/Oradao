import type { Metadata } from 'next';
import { PolicyShell } from '@/app/components/policy-shell';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: 'OraDao refund and billing correction policy for reports and subscriptions.',
  alternates: { canonical: 'https://oradao.com/refund-policy' },
};

export default function RefundPolicyPage() {
  return (
    <PolicyShell eyebrow="退款" title="Refund Policy" summary="This policy covers one-time personalized reports, subscriptions, duplicate charges, and billing errors.">
      <section>
        <h2>Personalized Digital Reports</h2>
        <p>OraDao reports are personalized digital content generated from the birth information and preferences you submit. Once generation has started or a report has been delivered, the service has been performed and the purchase is generally non-refundable, except where applicable law requires otherwise.</p>
        <p>If you contact us before generation begins, we will review a cancellation request. Please verify birth details before purchasing; a report generated from information entered incorrectly by the customer is not normally eligible for a refund.</p>
      </section>

      <section>
        <h2>Subscriptions</h2>
        <p>Subscription charges are generally non-refundable and are not prorated for partial billing periods. Cancelling stops the next renewal; access continues until the end of the period already paid for. This does not limit any mandatory cancellation or refund rights available under local law.</p>
      </section>

      <section>
        <h2>Duplicate Charges and Service Failures</h2>
        <p>We will correct confirmed duplicate charges. If a paid report cannot be generated or made available because of an OraDao technical failure, contact us and we will first attempt to restore delivery. If we cannot provide the purchased service, we will issue an appropriate refund.</p>
      </section>

      <section>
        <h2>How to Request Review</h2>
        <p>Email oracle@oradao.com within 14 days of the charge. Include the account email, purchase date, product, and a short description of the issue. Do not send full payment card details. Approved refunds are returned to the original payment method; bank processing times vary.</p>
      </section>

      <section>
        <h2>Consumer Rights</h2>
        <p>Nothing in this policy excludes rights that cannot legally be waived. If the law where you live provides stronger rights, those rights apply.</p>
      </section>
    </PolicyShell>
  );
}
