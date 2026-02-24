import { TrendingUp, Shield, Zap, BarChart3, Globe, Lock } from 'lucide-react'

const features = [
  {
    icon: TrendingUp,
    title: 'Cost Performance Tracking',
    description: 'Monitor efficiency metrics and cost-adjusted returns across all indices in real-time.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Institutional-grade analytics tools for deep market insights and portfolio optimization.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
  {
    icon: Globe,
    title: 'Global Coverage',
    description: 'Access indices from 50+ markets worldwide, covering every major asset class and region.',
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    icon: Zap,
    title: 'Real-Time Data',
    description: 'Lightning-fast updates with sub-second latency for time-sensitive investment decisions.',
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
  },
  {
    icon: Shield,
    title: 'Trusted Methodology',
    description: 'Transparent, audited calculation methods following international index standards.',
    color: 'text-red-600',
    bg: 'bg-red-50',
  },
  {
    icon: Lock,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and security protocols to protect your sensitive financial data.',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
  },
]

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose FinCPI?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to make data-driven investment decisions with confidence and precision.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-6 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300"
              >
                <div className={`inline-flex p-3 rounded-lg ${feature.bg} mb-4`}>
                  <Icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
