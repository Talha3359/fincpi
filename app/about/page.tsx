import { Target, Users, Globe, Award, Shield, TrendingUp } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Accuracy',
    description: 'Precision in every data point, calculation, and analysis we provide.',
  },
  {
    icon: Shield,
    title: 'Transparency',
    description: 'Open methodologies and clear communication build trust.',
  },
  {
    icon: Users,
    title: 'Client Focus',
    description: 'Your success drives every decision and innovation we make.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Institutional-grade quality accessible to all investors.',
  },
]

const team = [
  {
    name: 'Sarah Thompson',
    role: 'Chief Executive Officer',
    bio: '20+ years in financial services and index methodology.',
  },
  {
    name: 'Michael Chen',
    role: 'Chief Technology Officer',
    bio: 'Former quantitative analyst at leading investment firms.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Head of Research',
    bio: 'PhD in Financial Economics, published researcher.',
  },
  {
    name: 'David Park',
    role: 'VP of Product',
    bio: 'Product innovation veteran from major fintech companies.',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h1 className="text-5xl font-bold mb-6">About FinCPI</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            We&apos;re building the future of financial indices, making institutional-grade analytics accessible to every investor.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Mission */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            To democratize access to premium financial indices and analytics, empowering investors
            worldwide with the tools and insights previously available only to institutions.
          </p>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex p-4 bg-primary-100 rounded-xl mb-4">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {[
            { icon: Globe, value: '50+', label: 'Countries Served' },
            { icon: Users, value: '10,000+', label: 'Active Users' },
            { icon: TrendingUp, value: '600+', label: 'Indices Tracked' },
            { icon: Award, value: '99.9%', label: 'Uptime SLA' },
          ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="card text-center">
                <Icon className="w-10 h-10 text-primary-600 mx-auto mb-3" />
                <div className="text-4xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            )
          })}
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Leadership Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card text-center">
                <div className="w-20 h-20 bg-primary-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl font-bold text-primary-600">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                <div className="text-sm text-primary-600 font-medium mb-3">{member.role}</div>
                <p className="text-sm text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="card bg-gradient-to-br from-primary-600 to-primary-800 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Join Us on Our Journey</h2>
          <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
            We&apos;re always looking for talented individuals passionate about financial technology.
          </p>
          <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors">
            View Open Positions
          </button>
        </div>
      </div>
    </div>
  )
}
