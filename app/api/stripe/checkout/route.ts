import { NextRequest } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );
}

const PRICE_MAP: Record<string, string | undefined> = {
  seeker: process.env.STRIPE_PRICE_SEEKER,
  initiate: process.env.STRIPE_PRICE_INITIATE,
  oracle: process.env.STRIPE_PRICE_ORACLE_TIER,
  report: process.env.STRIPE_PRICE_REPORT,
  'pattern-report': process.env.STRIPE_PRICE_PATTERN_REPORT,
  'manifest-report': process.env.STRIPE_PRICE_MANIFEST_REPORT,
  'energy-report': process.env.STRIPE_PRICE_ENERGY_REPORT,
};

export async function POST(request: NextRequest) {
  try {
    const supabase = getSupabase();

    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');
    if (!token) {
      return Response.json({ error: 'Authentication required.' }, { status: 401 });
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) {
      return Response.json({ error: 'Invalid session.' }, { status: 401 });
    }

    const { product } = await request.json();
    const priceId = PRICE_MAP[product];

    if (!priceId) {
      return Response.json({ error: 'Invalid product selected.' }, { status: 400 });
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('stripe_customer_id, email, name')
      .eq('id', user.id)
      .single();

    let customerId = profile?.stripe_customer_id;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: profile?.name,
        metadata: { supabase_user_id: user.id },
      });
      customerId = customer.id;
      await supabase.from('profiles').update({ stripe_customer_id: customerId }).eq('id', user.id);
    }

    const oneTimeProducts = ['report', 'pattern-report', 'manifest-report', 'energy-report'];
    const isSubscription = !oneTimeProducts.includes(product);

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: isSubscription ? 'subscription' : 'payment',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?checkout=success&product=${product}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing?checkout=cancelled`,
      metadata: {
        user_id: user.id,
        product,
      },
      ...(isSubscription && {
        subscription_data: {
          metadata: { user_id: user.id, product },
        },
      }),
    });

    return Response.json({ url: session.url, sessionId: session.id });
  } catch (error) {
    console.error('Checkout error:', error);
    return Response.json({ error: 'Payment initialization failed.' }, { status: 500 });
  }
}
