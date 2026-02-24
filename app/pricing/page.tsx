'use client'

import Link from 'next/link'
import { Check, X } from 'lucide-react'
import { useState } from 'react'
import { getStripe } from '@/lib/stripe'
import { STRIPE_PRICE_IDS } from '@/lib/stripe-prices'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for individual investors getting started',
    features: [
      'Access to 50 basic indices',
      'Daily data updates',
      'Basic performance charts',
      'Email support',
      'Community access',
    ],
    limitations: [
      'No advanced analytics',
      'No API access',
      'Limited historical data',
    ],
    cta: 'Get Started',
    href: '/signup',
    highlighted: false,
    stripePriceId: null, // Free plan
  },
  {
    name: 'Professional',
    price: '$49',
    period: 'per month',
    description: 'For professionals who need advanced insights',
    features: [
      'Access to all 600+ indices',
      'Real-time data updates',
      'Advanced analytics tools',
      'Custom dashboards',
      'Download data (CSV, Excel)',
      'Priority email support',
      'Historical data (5 years)',
      'Portfolio tracking',
      'Price alerts',
    ],
    limitations: [],
    cta: 'Start Free Trial',
    href: null,
    highlighted: true,
    stripePriceId: STRIPE_PRICE_IDS.professional,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'contact sales',
    description: 'For institutions requiring full access and support',
    features: [
      'Everything in Professional',
      'Full API access',
      'Unlimited historical data',
      'Custom index creation',
      'Dedicated account manager',
      'White-label solutions',
      'SLA guarantee (99.9%)',
      'Advanced security features',
      'Custom integrations',
      'On-premise deployment option',
    ],
    limitations: [],
    cta: 'Contact Sales',
    href: '/contact',
    highlighted: false,
    stripePriceId: null, // Contact sales
  },
]

export default function PricingPage() {
  const [loading, setLoading] = useState<string | null>(null)

  const handleCheckout = async (priceId: string | null, planName: string, href: string | null) => {
    // If no Stripe price ID, use regular link navigation
    if (!priceId) {
      if (href) {
        window.location.href = href
      }
      return
    }

    try {
      setLoading(planName)

      // Call API to create checkout session
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId,
          planName,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session')
      }

      // Redirect to Stripe Checkout URL
      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error('No checkout URL received')
      }
    } catch (error: any) {
      console.error('Checkout error:', error)
      alert(error.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto mb-8">
            Choose the plan that fits your needs. All plans include core features with no hidden fees.
          </p>
          
          {/* Toggle (UI only) */}
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-lg p-1">
            <button className="px-6 py-2 rounded-md bg-white text-primary-600 font-medium">
              Monthly
            </button>
            <button className="px-6 py-2 rounded-md text-white font-medium hover:bg-white/10 transition-colors">
              Yearly <span className="text-primary-200 text-sm ml-1">(Save 20%)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden border-2 transition-all hover:shadow-2xl ${
                plan.highlighted
                  ? 'border-primary-600 relative scale-105 md:scale-110'
                  : 'border-gray-200'
              }`}
            >
              {plan.highlighted && (
                <div className="bg-primary-600 text-white text-center py-2 px-4 text-sm font-semibold">
                  ⭐ Most Popular
                </div>
              )}
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                
                <div className="mb-6">
                  <div className="flex items-baseline">
                    <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                    {plan.period !== 'contact sales' && (
                      <span className="text-gray-500 ml-2">/ {plan.period.split(' ')[1] || 'month'}</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{plan.period}</p>
                </div>

                <button
                  onClick={() => handleCheckout(plan.stripePriceId, plan.name, plan.href)}
                  disabled={loading !== null}
                  className={`block w-full text-center py-3 rounded-lg font-semibold transition-colors mb-6 disabled:opacity-50 disabled:cursor-not-allowed ${
                    plan.highlighted
                      ? 'bg-primary-600 hover:bg-primary-700 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  }`}
                >
                  {loading === plan.name ? 'Loading...' : plan.cta}
                </button>

                <div className="space-y-3">
                  <div className="text-sm font-semibold text-gray-900 mb-3">What&apos;s included:</div>
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                  
                  {plan.limitations.length > 0 && (
                    <>
                      <div className="text-sm font-semibold text-gray-900 mb-2 mt-4">Not included:</div>
                      {plan.limitations.map((limitation, index) => (
                        <div key={index} className="flex items-start">
                          <X className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-500">{limitation}</span>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                q: 'Can I switch plans anytime?',
                a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.',
              },
              {
                q: 'Is there a free trial?',
                a: 'Professional plan includes a 14-day free trial. No credit card required to start.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, PayPal, and wire transfers for Enterprise plans.',
              },
              {
                q: 'Can I cancel my subscription?',
                a: 'Yes, you can cancel anytime. You&apos;ll retain access until the end of your billing period.',
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-lg p-6 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            Still have questions? We&apos;re here to help.
          </p>
          <Link href="/contact" className="btn-outline inline-flex">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  )
}
