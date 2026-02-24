import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import DashboardOverview from '@/components/dashboard/DashboardOverview'
import SavedIndices from '@/components/dashboard/SavedIndices'
import PerformanceCharts from '@/components/dashboard/PerformanceCharts'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {session.user.name}
          </h1>
          <p className="text-gray-600">
            Here&apos;s your portfolio overview and saved indices
          </p>
        </div>

        {/* Dashboard Components */}
        <div className="space-y-8">
          <DashboardOverview />
          <PerformanceCharts />
          <SavedIndices />
        </div>
      </div>
    </div>
  )
}
