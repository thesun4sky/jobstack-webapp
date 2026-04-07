import { auth, currentUser } from '@clerk/nextjs/server'
import { stripe } from '@/lib/stripe'
import { supabaseAdmin } from '@/lib/supabase/server'

export async function POST(req: Request) {
  const { userId } = await auth()
  if (!userId) return Response.json({ error: 'Unauthorized' }, { status: 401 })

  const { priceId } = await req.json()
  if (!priceId) return Response.json({ error: 'priceId required' }, { status: 400 })

  const clerkUser = await currentUser()
  const email = clerkUser?.emailAddresses?.[0]?.emailAddress

  // Get or create Supabase user
  const { data: userRow } = await supabaseAdmin
    .from('users')
    .upsert(
      { clerk_id: userId, email: email || `${userId}@clerk.local`, name: clerkUser?.fullName || null },
      { onConflict: 'clerk_id' }
    )
    .select('id, stripe_customer_id')
    .single()

  if (!userRow) return Response.json({ error: '사용자 정보 오류' }, { status: 400 })

  // Get or create Stripe customer
  let stripeCustomerId = userRow.stripe_customer_id
  if (!stripeCustomerId) {
    const customer = await stripe.customers.create({
      email: email,
      metadata: { clerkUserId: userId, supabaseUserId: userRow.id },
    })
    stripeCustomerId = customer.id
    await supabaseAdmin
      .from('users')
      .update({ stripe_customer_id: stripeCustomerId })
      .eq('id', userRow.id)
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

  const session = await stripe.checkout.sessions.create({
    customer: stripeCustomerId,
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${appUrl}/billing?success=true`,
    cancel_url: `${appUrl}/billing?canceled=true`,
    metadata: { userId, supabaseUserId: userRow.id },
  })

  return Response.json({ url: session.url })
}
