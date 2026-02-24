import { Users, Building2, Globe2, TrendingUp } from 'lucide-react'

const stats = [
  {
    icon: Users,
    value: '10,000+',
    label: 'Active Users',
    description: 'Investment professionals worldwide',
  },
  {
    icon: Building2,
    value: '500+',
    label: 'Institutions',
    description: 'Banks, funds, and asset managers',
  },
  {
    icon: Globe2,
    value: '50+',
    label: 'Countries',
    description: 'Global market coverage',
  },
  {
    icon: TrendingUp,
    value: '$2.5T',
    label: 'Assets Tracked',
    description: 'Under management and analysis',
  },
]

export default function StatsSection() {
  return (
    <section className="py-16 bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-4">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-lg font-semibold text-gray-700 mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-gray-500">
                  {stat.description}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
