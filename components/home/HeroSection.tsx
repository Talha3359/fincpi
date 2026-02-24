import Link from 'next/link'
import { ArrowRight, Play } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-blue-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-primary-600 rounded-full mr-2 animate-pulse" />
              Trusted by 10,000+ Investment Professionals
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Financial Indices
              <span className="block text-primary-600">Redefined</span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
              Track, analyze, and optimize your investment strategy with FinCPI&apos;s comprehensive Cost Performance Index platform. Real insights, institutional-grade analytics.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/signup" className="btn-primary inline-flex items-center justify-center">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/indices" className="btn-outline inline-flex items-center justify-center">
                Explore Indices
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div>
                <div className="text-3xl font-bold text-gray-900">600+</div>
                <div className="text-sm text-gray-600">Global Indices</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">50+</div>
                <div className="text-sm text-gray-600">Markets Covered</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">24/7</div>
                <div className="text-sm text-gray-600">Data Updates</div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Live Index Performance</h3>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm text-gray-600">Live</span>
                </div>
              </div>
              
              <div className="space-y-4">
                {[
                  { name: 'FinCPI Global 600', value: '4,521.32', change: '+1.02%', positive: true },
                  { name: 'FinCPI US 500', value: '5,234.89', change: '-0.45%', positive: false },
                  { name: 'FinCPI Europe 350', value: '3,876.54', change: '+0.32%', positive: true },
                  { name: 'FinCPI Tech 100', value: '6,789.43', change: '+1.33%', positive: true },
                ].map((index, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div>
                      <div className="font-medium text-gray-900">{index.name}</div>
                      <div className="text-2xl font-bold text-gray-900 mt-1">{index.value}</div>
                    </div>
                    <div className={`text-lg font-semibold px-3 py-1 rounded-lg ${
                      index.positive 
                        ? 'text-financial-green bg-green-50' 
                        : 'text-financial-red bg-red-50'
                    }`}>
                      {index.change}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 border border-gray-100">
              <div className="text-sm text-gray-600 mb-1">CPI Score</div>
              <div className="text-3xl font-bold text-primary-600">87.5</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
