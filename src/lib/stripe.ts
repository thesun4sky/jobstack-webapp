import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-04-10',
})

export const PLANS = {
  free: {
    name: 'Free',
    monthlyLimit: 5,
    priceId: null,
    price: 0,
  },
  premium: {
    name: 'Premium',
    monthlyLimit: 50,
    priceId: process.env.STRIPE_PRICE_ID_PREMIUM,
    price: 19900,
  },
  premium_plus: {
    name: 'Premium+',
    monthlyLimit: Infinity,
    priceId: process.env.STRIPE_PRICE_ID_PREMIUM_PLUS,
    price: 39900,
  },
} as const

export type PlanType = keyof typeof PLANS

export function getPlanFromPriceId(priceId: string | null): PlanType {
  if (!priceId) return 'free'
  if (priceId === process.env.STRIPE_PRICE_ID_PREMIUM) return 'premium'
  if (priceId === process.env.STRIPE_PRICE_ID_PREMIUM_PLUS) return 'premium_plus'
  return 'free'
}
