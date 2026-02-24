import Link from 'next/link'
import { TrendingUp, TrendingDown, ArrowRight } from 'lucide-react'
import { mockIndices } from '@/lib/mock-data'
import { formatNumber, formatPercentage } from '@/lib/utils'

export default function IndexShowcase() {
  const featuredIndices = mockIndices.slice(0, 6)

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured Indices
            </h2>
            <p className="text-xl text-gray-600">
              Explore our most popular indices across global markets
            </p>
          </div>
          <Link href="/indices" className="btn-outline hidden md:inline-flex items-center">
            View All Indices
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredIndices.map((index) => (
            <Link
              key={index.id}
              href={`/indices/${index.id}`}
              className="card hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-sm text-gray-500 mb-1">{index.category}</div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {index.name}
                  </h3>
                  <div className="text-sm text-gray-600 mt-1">{index.symbol}</div>
                </div>
                <div className={`p-2 rounded-lg ${
                  index.changePercent >= 0 ? 'bg-green-50' : 'bg-red-50'
                }`}>
                  {index.changePercent >= 0 ? (
                    <TrendingUp className="w-5 h-5 text-financial-green" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-financial-red" />
                  )}
                </div>
              </div>

              <div className="mb-4">
                <div className="text-3xl font-bold text-gray-900">
                  {formatNumber(index.value)}
                </div>
                <div className={`text-lg font-semibold mt-1 ${
                  index.changePercent >= 0 ? 'text-financial-green' : 'text-financial-red'
                }`}>
                  {formatPercentage(index.changePercent)}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div>
                  <div className="text-xs text-gray-500">CPI Score</div>
                  <div className="text-lg font-bold text-primary-600">{index.cpiScore}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Volatility</div>
                  <div className="text-lg font-semibold text-gray-700">{index.volatility}%</div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12 md:hidden">
          <Link href="/indices" className="btn-outline inline-flex items-center">
            View All Indices
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
