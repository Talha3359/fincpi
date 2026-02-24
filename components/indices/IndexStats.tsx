import { TrendingUp, Activity, Target, AlertCircle } from 'lucide-react'
import { IndexDetails } from '@/lib/mock-data'

interface IndexStatsProps {
  index: IndexDetails
}

export default function IndexStats({ index }: IndexStatsProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h3>
      
      <div className="space-y-4">
        {/* CPI Score */}
        <div className="flex items-center justify-between p-4 bg-primary-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <Target className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">CPI Score</div>
              <div className="text-2xl font-bold text-primary-600">{index.cpiScore}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500">Efficiency</div>
            <div className="text-sm font-semibold text-gray-700">Excellent</div>
          </div>
        </div>

        {/* Volatility */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gray-200 rounded-lg">
              <Activity className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Volatility</div>
              <div className="text-2xl font-bold text-gray-900">{index.volatility}%</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500">Risk Level</div>
            <div className="text-sm font-semibold text-gray-700">
              {index.volatility < 12 ? 'Low' : index.volatility < 16 ? 'Medium' : 'High'}
            </div>
          </div>
        </div>

        {/* 24h Change */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${
              index.changePercent >= 0 ? 'bg-green-100' : 'bg-red-100'
            }`}>
              <TrendingUp className={`w-5 h-5 ${
                index.changePercent >= 0 ? 'text-financial-green' : 'text-financial-red'
              }`} />
            </div>
            <div>
              <div className="text-sm text-gray-600">24h Change</div>
              <div className={`text-2xl font-bold ${
                index.changePercent >= 0 ? 'text-financial-green' : 'text-financial-red'
              }`}>
                {index.changePercent >= 0 ? '+' : ''}{index.changePercent}%
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="pt-4 border-t border-gray-200">
          <div className="flex items-start space-x-2 text-sm text-gray-600">
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <p>Data updated in real-time. Past performance does not guarantee future results.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
