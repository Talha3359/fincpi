import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, TrendingUp, TrendingDown, Calendar, DollarSign, BarChart3 } from 'lucide-react'
import { getIndexDetails } from '@/lib/mock-data'
import { formatNumber, formatPercentage, formatDate } from '@/lib/utils'
import IndexChart from '@/components/indices/IndexChart'
import IndexStats from '@/components/indices/IndexStats'

export default async function IndexDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const indexDetails = getIndexDetails(slug)

  if (!indexDetails) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/indices" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Indices
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm text-gray-500 mb-1">{indexDetails.category}</div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{indexDetails.name}</h1>
              <div className="text-lg text-gray-600">{indexDetails.symbol}</div>
            </div>
            
            <div className="mt-4 md:mt-0 text-right">
              <div className="text-5xl font-bold text-gray-900 mb-2">
                {formatNumber(indexDetails.value)}
              </div>
              <div className={`flex items-center justify-end space-x-2 text-xl font-semibold ${
                indexDetails.changePercent >= 0 ? 'text-financial-green' : 'text-financial-red'
              }`}>
                {indexDetails.changePercent >= 0 ? (
                  <TrendingUp className="w-6 h-6" />
                ) : (
                  <TrendingDown className="w-6 h-6" />
                )}
                <span>{formatPercentage(indexDetails.changePercent)}</span>
                <span className="text-gray-500">({formatNumber(indexDetails.change, 2)})</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Chart */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Performance Chart</h2>
              <IndexChart data={indexDetails.historicalData} />
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Index</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                {indexDetails.description}
              </p>
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="flex items-start space-x-3">
                  <Calendar className="w-5 h-5 text-primary-600 mt-1" />
                  <div>
                    <div className="text-sm text-gray-500">Inception Date</div>
                    <div className="font-semibold text-gray-900">
                      {formatDate(indexDetails.inception)}
                    </div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <BarChart3 className="w-5 h-5 text-primary-600 mt-1" />
                  <div>
                    <div className="text-sm text-gray-500">Constituents</div>
                    <div className="font-semibold text-gray-900">
                      {indexDetails.constituents} companies
                    </div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <DollarSign className="w-5 h-5 text-primary-600 mt-1" />
                  <div>
                    <div className="text-sm text-gray-500">Currency</div>
                    <div className="font-semibold text-gray-900">{indexDetails.currency}</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <BarChart3 className="w-5 h-5 text-primary-600 mt-1" />
                  <div>
                    <div className="text-sm text-gray-500">Methodology</div>
                    <div className="font-semibold text-gray-900">{indexDetails.methodology}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <IndexStats index={indexDetails} />
            
            {/* Actions */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
              <div className="space-y-3">
                <button className="w-full btn-primary">
                  Save to Dashboard
                </button>
                <button className="w-full btn-outline">
                  Download Data
                </button>
                <button className="w-full btn-secondary">
                  Compare Indices
                </button>
              </div>
            </div>

            {/* Related Indices */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Indices</h3>
              <div className="space-y-3">
                <Link href="/indices/fincpi-global-600" className="block p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">FinCPI Global 600</div>
                  <div className="text-sm text-financial-green">+1.02%</div>
                </Link>
                <Link href="/indices/fincpi-us-500" className="block p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">FinCPI US 500</div>
                  <div className="text-sm text-financial-red">-0.45%</div>
                </Link>
                <Link href="/indices/fincpi-europe-350" className="block p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-gray-900">FinCPI Europe 350</div>
                  <div className="text-sm text-financial-green">+0.32%</div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
