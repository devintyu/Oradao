import { NextRequest } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const resend = new Resend(process.env.RESEND_API_KEY);

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );
}

const PRODUCT_TO_TIER: Record<string, string> = {
  seeker: 'seeker',
  initiate: 'initiate',
  oracle: 'oracle',
  report: 'free', // report purchase doesn't change tier
};

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return Response.json({ error: 'Missing signature.' }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return Response.json({ error: 'Invalid webhook signature.' }, { status: 400 });
  }

  const supabase = getSupabase();

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.user_id;
      const product = session.metadata?.product;

      if (!userId) break;

      if (product === 'report') {
        await supabase
          .from('profiles')
          .update({ report_purchased: true })
          .eq('id', userId);
      } else if (product && PRODUCT_TO_TIER[product]) {
        await supabase
          .from('profiles')
          .update({
            subscription_tier: PRODUCT_TO_TIER[product],
            stripe_subscription_id: session.subscription as string,
            subscription_status: 'active',
          })
          .eq('id', userId);
      }

      // Get user email for welcome
      const { data: profile } = await supabase
        .from('profiles')
        .select('email, name')
        .eq('id', userId)
        .single();

      if (profile?.email) {
        const tierNames: Record<string, string> = {
          seeker: 'Seeker', initiate: 'Initiate', oracle: 'Oracle Tier', report: 'Full Report',
        };
        await resend.emails.send({
          from: process.env.EMAIL_FROM ?? 'oracle@oradao.com',
          to: profile.email,
          subject: `${profile.name}, your path has been unlocked — welcome to OraDao ${tierNames[product ?? ''] ?? ''}`,
          html: `<div style="background:#07070C;color:#F0E8D4;font-family:Georgia,serif;padding:40px;max-width:600px;margin:0 auto;">
            <h1 style="color:#C49828;font-size:28px;text-align:center;">神諭之道 OraDao</h1>
            <p style="font-size:18px;line-height:1.8;">The Oracle recognizes your commitment, ${profile.name}.</p>
            <p style="line-height:1.8;">Your ${tierNames[product ?? ''] ?? 'access'} has been activated. The full depth of your destiny intelligence awaits.</p>
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" style="background:#C49828;color:#07070C;padding:12px 24px;text-decoration:none;display:inline-block;margin:20px 0;font-weight:bold;">Enter Your Dashboard →</a>
            <p style="color:#666;font-size:12px;">For entertainment and personal reflection purposes only. © OraDao</p>
          </div>`,
        }).catch(() => {});
      }
      break;
    }

    case 'customer.subscription.deleted': {
      const subscription = event.data.object as Stripe.Subscription;
      const userId = subscription.metadata?.user_id;
      if (userId) {
        await supabase
          .from('profiles')
          .update({ subscription_tier: 'free', subscription_status: 'cancelled' })
          .eq('id', userId);
      }
      break;
    }

    case 'invoice.payment_failed': {
      const invoice = event.data.object as Stripe.Invoice;
      const customerId = invoice.customer as string;

      const { data: profile } = await supabase
        .from('profiles')
        .select('email, name')
        .eq('stripe_customer_id', customerId)
        .single();

      if (profile?.email) {
        await resend.emails.send({
          from: process.env.EMAIL_FROM ?? 'oracle@oradao.com',
          to: profile.email,
          subject: 'Your OraDao subscription payment failed — action required',
          html: `<div style="background:#07070C;color:#F0E8D4;font-family:Georgia,serif;padding:40px;max-width:600px;margin:0 auto;">
            <h1 style="color:#C49828;text-align:center;">神諭之道</h1>
            <p style="line-height:1.8;">${profile.name}, the Oracle's connection to your account is at risk.</p>
            <p style="line-height:1.8;">Your recent payment did not go through. Please update your payment method to maintain access to your destiny intelligence.</p>
            <a href="${process.env.NEXT_PUBLIC_APP_URL}/account" style="background:#C49828;color:#07070C;padding:12px 24px;text-decoration:none;display:inline-block;margin:20px 0;font-weight:bold;">Update Payment →</a>
            <p style="color:#666;font-size:12px;">© OraDao</p>
          </div>`,
        }).catch(() => {});
      }
      break;
    }

    case 'customer.subscription.updated': {
      const subscription = event.data.object as Stripe.Subscription;
      const userId = subscription.metadata?.user_id;
      if (userId) {
        await supabase
          .from('profiles')
          .update({ subscription_status: subscription.status })
          .eq('id', userId);
      }
      break;
    }
  }

  return Response.json({ received: true });
}
