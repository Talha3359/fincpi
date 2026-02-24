import { BookOpen, Target, Shield, CheckCircle } from 'lucide-react'

export default function MethodologyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center mb-4">
            <BookOpen className="w-12 h-12 mr-4" />
            <h1 className="text-5xl font-bold">Our Methodology</h1>
          </div>
          <p className="text-xl text-primary-100 max-w-3xl">
            Transparent, rigorous, and audited calculation methods following international index standards.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Core Principles */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Core Principles</h2>
          <div className="space-y-4">
            {[
              {
                icon: Target,
                title: 'Objective Selection',
                description: 'Rule-based constituent selection eliminating subjective bias.',
              },
              {
                icon: Shield,
                title: 'Transparent Calculation',
                description: 'All formulas and methodologies publicly documented and audited.',
              },
              {
                icon: CheckCircle,
                title: 'Regular Rebalancing',
                description: 'Quarterly reviews ensure indices remain representative and current.',
              },
            ].map((principle, index) => {
              const Icon = principle.icon
              return (
                <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="p-2 bg-primary-100 rounded-lg">
                    <Icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{principle.title}</h3>
                    <p className="text-gray-600">{principle.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Index Construction */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Index Construction</h2>
          <div className="prose prose-gray max-w-none">
            <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">1. Universe Definition</h3>
            <p className="text-gray-700">
              We start with a comprehensive universe of securities meeting minimum liquidity and market
              capitalization thresholds. Each index has specific eligibility criteria based on its focus.
            </p>

            <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">2. Weighting Methodology</h3>
            <p className="text-gray-700">
              Our indices use free-float market capitalization weighting, adjusting for shares actually
              available for public trading. This provides a realistic view of investable market values.
            </p>

            <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">3. CPI Score Calculation</h3>
            <p className="text-gray-700">
              The Cost Performance Index (CPI) score is calculated using a proprietary algorithm that
              factors in risk-adjusted returns, expense ratios, tracking error, and liquidity metrics.
            </p>

            <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">4. Rebalancing Schedule</h3>
            <p className="text-gray-700">
              Indices are reviewed quarterly with rebalancing effective at market close. Extraordinary
              reviews occur for corporate actions like mergers, acquisitions, or delistings.
            </p>
          </div>
        </div>

        {/* Data Sources */}
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Sources & Quality</h2>
          <p className="text-gray-700 mb-4">
            All index calculations use institutional-grade market data from leading providers. Data
            undergoes rigorous quality checks including:
          </p>
          <ul className="space-y-2">
            {[
              'Real-time validation against multiple data feeds',
              'Automated anomaly detection systems',
              'Manual review of significant price movements',
              'Historical data integrity verification',
              'Regular third-party audits',
            ].map((item, index) => (
              <li key={index} className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
