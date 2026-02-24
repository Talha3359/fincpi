import { BarChart3, PieChart, LineChart, Activity } from 'lucide-react'

const analyticsTools = [
  {
    icon: BarChart3,
    title: 'Performance Analysis',
    description: 'Deep dive into historical performance, risk-adjusted returns, and benchmark comparisons.',
  },
  {
    icon: PieChart,
    title: 'Sector Allocation',
    description: 'Understand sector weights, diversification metrics, and concentration risks.',
  },
  {
    icon: LineChart,
    title: 'Correlation Matrix',
    description: 'Analyze correlations between indices to optimize portfolio diversification.',
  },
  {
    icon: Activity,
    title: 'Volatility Analysis',
    description: 'Track volatility patterns, VaR calculations, and risk metrics over time.',
  },
]

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-5xl font-bold mb-4">Advanced Analytics</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Institutional-grade analytics tools to power your investment decisions with data-driven insights.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Analytics Tools */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {analyticsTools.map((tool, index) => {
            const Icon = tool.icon
            return (
              <div key={index} className="card hover:shadow-xl transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-primary-100 rounded-lg">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{tool.title}</h3>
                    <p className="text-gray-600">{tool.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Coming Soon Features */}
        <div className="card bg-gradient-to-br from-primary-50 to-blue-50">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Coming Soon</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              'Custom Index Builder',
              'Backtest Simulator',
              'AI-Powered Insights',
              'Real-time Alerts',
              'Export & Reporting',
              'API Access',
            ].map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full" />
                <span className="text-gray-700 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
