import { TrendingUp, TrendingDown, Activity, Target } from 'lucide-react'

const stats = [
  {
    name: 'Portfolio Value',
    value: '$124,532',
    change: '+5.4%',
    positive: true,
    icon: TrendingUp,
  },
  {
    name: 'CPI Score',
    value: '85.2',
    change: '+2.1',
    positive: true,
    icon: Target,
  },
  {
    name: 'Average Volatility',
    value: '14.3%',
    change: '-1.2%',
    positive: true,
    icon: Activity,
  },
  {
    name: 'Total Return',
    value: '+12.8%',
    change: 'YTD',
    positive: true,
    icon: TrendingUp,
  },
]

export default function DashboardOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div key={stat.name} className="card">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-gray-600">{stat.name}</div>
              <div className={`p-2 rounded-lg ${
                stat.positive ? 'bg-green-50' : 'bg-red-50'
              }`}>
                <Icon className={`w-5 h-5 ${
                  stat.positive ? 'text-financial-green' : 'text-financial-red'
                }`} />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">
              {stat.value}
            </div>
            <div className={`text-sm font-medium ${
              stat.positive ? 'text-financial-green' : 'text-financial-red'
            }`}>
              {stat.change}
            </div>
          </div>
        )
      })}
    </div>
  )
}
