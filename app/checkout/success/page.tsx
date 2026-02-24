'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Check } from 'lucide-react'

function SuccessContent() {
  const searchParams = useSearchParams()
  const [sessionId, setSessionId] = useState<string | null>(null)

  useEffect(() => {
    const session = searchParams.get('session_id')
    setSessionId(session)
  }, [searchParams])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        <div>
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
            <Check className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Payment Successful!
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Thank you for subscribing to FinCPI. Your payment has been processed successfully.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            What&apos;s Next?
          </h3>
          <ul className="text-left space-y-3 mb-6">
            <li className="flex items-start">
              <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">You&apos;ll receive a confirmation email shortly</span>
            </li>
            <li className="flex items-start">
              <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">Your account has been upgraded with full access</span>
            </li>
            <li className="flex items-start">
              <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">Start exploring premium features right away</span>
            </li>
          </ul>

          {sessionId && (
            <p className="text-sm text-gray-500 mb-6">
              Session ID: {sessionId.slice(0, 20)}...
            </p>
          )}

          <div className="space-y-3">
            <Link
              href="/dashboard"
              className="block w-full bg-primary-600 hover:bg-primary-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors"
            >
              Go to Dashboard
            </Link>
            <Link
              href="/indices"
              className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-900 py-3 px-4 rounded-lg font-semibold transition-colors"
            >
              Explore Indices
            </Link>
          </div>
        </div>

        <p className="text-sm text-gray-500">
          Need help? <Link href="/contact" className="text-primary-600 hover:text-primary-700 font-medium">Contact Support</Link>
        </p>
      </div>
    </div>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  )
}
