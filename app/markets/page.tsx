import { Globe, TrendingUp, TrendingDown } from 'lucide-react'

const markets = [
  {
    region: 'North America',
    indices: [
      { name: 'FinCPI US 500', value: 5234.89, change: -0.45 },
      { name: 'FinCPI Canada 60', value: 2145.67, change: 0.32 },
      { name: 'FinCPI Mexico 35', value: 1876.43, change: 1.23 },
    ],
  },
  {
    region: 'Europe',
    indices: [
      { name: 'FinCPI Europe 350', value: 3876.54, change: 0.32 },
      { name: 'FinCPI UK 100', value: 4521.32, change: -0.15 },
      { name: 'FinCPI Germany 40', value: 3234.12, change: 0.89 },
    ],
  },
  {
    region: 'Asia Pacific',
    indices: [
      { name: 'FinCPI Asia Pacific 400', value: 2987.65, change: 1.16 },
      { name: 'FinCPI Japan 225', value: 3456.78, change: 0.67 },
      { name: 'FinCPI China 300', value: 4123.45, change: -0.23 },
    ],
  },
  {
    region: 'Emerging Markets',
    indices: [
      { name: 'FinCPI Emerging Markets', value: 1234.56, change: -0.72 },
      { name: 'FinCPI Latin America', value: 987.65, change: 1.45 },
      { name: 'FinCPI Middle East', value: 1543.21, change: 0.34 },
    ],
  },
]

export default function MarketsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center mb-4">
            <Globe className="w-12 h-12 mr-4" />
            <h1 className="text-5xl font-bold">Global Markets</h1>
          </div>
          <p className="text-xl text-primary-100 max-w-3xl">
            Real-time overview of indices across all major markets and regions worldwide.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Global Summary */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="card">
            <div className="text-sm text-gray-600 mb-2">Global Market Cap</div>
            <div className="text-3xl font-bold text-gray-900">$95.2T</div>
            <div className="text-sm text-financial-green mt-1">+1.2%</div>
          </div>
          <div className="card">
            <div className="text-sm text-gray-600 mb-2">Advancing</div>
            <div className="text-3xl font-bold text-financial-green">342</div>
            <div className="text-sm text-gray-600 mt-1">Indices up today</div>
          </div>
          <div className="card">
            <div className="text-sm text-gray-600 mb-2">Declining</div>
            <div className="text-3xl font-bold text-financial-red">258</div>
            <div className="text-sm text-gray-600 mt-1">Indices down today</div>
          </div>
          <div className="card">
            <div className="text-sm text-gray-600 mb-2">Avg CPI Score</div>
            <div className="text-3xl font-bold text-primary-600">84.3</div>
            <div className="text-sm text-gray-600 mt-1">Global average</div>
          </div>
        </div>

        {/* Markets by Region */}
        <div className="space-y-8">
          {markets.map((market) => (
            <div key={market.region} className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{market.region}</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {market.indices.map((index) => (
                  <div key={index.name} className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-semibold text-gray-900 mb-2">{index.name}</div>
                    <div className="text-2xl font-bold text-gray-900 mb-1">
                      {index.value.toFixed(2)}
                    </div>
                    <div className={`flex items-center text-sm font-semibold ${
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
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
