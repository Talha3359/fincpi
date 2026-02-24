// Stripe Product and Price Configuration
// After creating products in Stripe Dashboard, update the price IDs here

export const STRIPE_PLANS = {
  free: {
    name: 'Free',
    priceId: null, // No Stripe price for free plan
  },
  professional: {
    name: 'Professional',
    priceId: 'price_professional', // REPLACE with your actual Stripe Price ID
    amount: 49,
    currency: 'USD',
    interval: 'month',
  },
  enterprise: {
    name: 'Enterprise',
    priceId: null, // Contact sales, no direct checkout
  },
} as const

// Helper function to get price ID by plan name
export function getPriceId(planName: string): string | null {
  const plan = Object.values(STRIPE_PLANS).find(
    (p) => p.name.toLowerCase() === planName.toLowerCase()
  )
  return plan?.priceId || null
}
