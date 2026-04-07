import { headers } from 'next/headers'
import Stripe from 'stripe'
import { stripe, getPlanFromPriceId } from '@/lib/stripe'
import { supabaseAdmin } from '@/lib/supabase/server'

export async function POST(req: Request) {
  const body = await req.text()
  const headersList = await headers()
  const sig = headersList.get('stripe-signature')

  if (!sig) return new Response('Missing stripe-signature', { status: 400 })

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err) {
    console.error('Webhook signature error:', err)
    return new Response('Webhook signature verification failed', { status: 400 })
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      if (session.mode === 'subscription' && session.subscription) {
        await syncSubscription(session.subscription as string)
      }
      break
    }
    case 'customer.subscription.updated':
    case 'customer.subscription.created': {
      const sub = event.data.object as Stripe.Subscription
      await syncSubscription(sub.id)
      break
    }
    case 'customer.subscription.deleted': {
      const sub = event.data.object as Stripe.Subscription
      await supabaseAdmin
        .from('subscriptions')
        .update({ status: 'canceled', plan: 'free', price_id: null })
        .eq('stripe_subscription_id', sub.id)
      break
    }
  }

  return new Response('ok', { status: 200 })
}

async function syncSubscription(subscriptionId: string) {
  const sub = await stripe.subscriptions.retrieve(subscriptionId, {
    expand: ['customer'],
  })

  const customerId =
    typeof sub.customer === 'string' ? sub.customer : sub.customer.id
  const priceId = sub.items.data[0]?.price?.id || null
  const plan = getPlanFromPriceId(priceId)
  const status = sub.status

  const { data: userRow } = await supabaseAdmin
    .from('users')
    .select('id')
    .eq('stripe_customer_id', customerId)
    .single()

  if (!userRow) {
    console.error('No user found for Stripe customer:', customerId)
    return
  }

  await supabaseAdmin
    .from('subscriptions')
    .upsert(
      {
        user_id: userRow.id,
        stripe_subscription_id: subscriptionId,
        stripe_customer_id: customerId,
        price_id: priceId,
        plan,
        status,
        current_period_start: new Date((sub.current_period_start as number) * 1000).toISOString(),
        current_period_end: new Date((sub.current_period_end as number) * 1000).toISOString(),
      },
      { onConflict: 'stripe_subscription_id' }
    )
}
