import Link from 'next/link'
import { TrendingUp, TrendingDown, ExternalLink } from 'lucide-react'

const savedIndices = [
  {
    id: 'fincpi-global-600',
    name: 'FinCPI Global 600',
    symbol: 'FGBL600',
    value: 4521.32,
    change: 1.02,
    cpiScore: 87.5,
  },
  {
    id: 'fincpi-technology-100',
    name: 'FinCPI Technology 100',
    symbol: 'FTECH100',
    value: 6789.43,
    change: 1.33,
    cpiScore: 88.9,
  },
  {
    id: 'fincpi-us-500',
    name: 'FinCPI US 500',
    symbol: 'FUS500',
    value: 5234.89,
    change: -0.45,
    cpiScore: 91.2,
  },
]

export default function SavedIndices() {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Saved Indices</h2>
        <Link href="/indices" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
          Browse All
        </Link>
      </div>

      <div className="space-y-4">
        {savedIndices.map((index) => (
          <Link
            key={index.id}
            href={`/indices/${index.id}`}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
          >
            <div>
              <div className="font-semibold text-gray-900 group-hover:text-primary-600 flex items-center">
                {index.name}
                <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="text-sm text-gray-600 mt-1">{index.symbol}</div>
            </div>
            
            <div className="text-right">
              <div className="text-xl font-bold text-gray-900">
                {index.value.toFixed(2)}
              </div>
              <div className={`text-sm font-semibold flex items-center justify-end mt-1 ${
                index.change >= 0 ? 'text-financial-green' : 'text-financial-red'
              }`}>
                {index.change >= 0 ? (
                  <TrendingUp className="w-4 h-4 mr-1" />
                ) : (
                  <TrendingDown className="w-4 h-4 mr-1" />
                )}
                {index.change >= 0 ? '+' : ''}{index.change}%
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-xs text-gray-500">CPI</div>
              <div className="text-lg font-bold text-primary-600">{index.cpiScore}</div>
            </div>
          </Link>
        ))}

        {savedIndices.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p>No saved indices yet.</p>
            <Link href="/indices" className="text-primary-600 hover:text-primary-700 font-medium mt-2 inline-block">
              Explore Indices
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
