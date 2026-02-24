import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { getAllUsers, getAllPayments } from '@/lib/db'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    // Check if user is authenticated and is admin
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json(
        { error: 'Unauthorized - Admin access required' },
        { status: 403 }
      )
    }

    const users = getAllUsers()
    const payments = getAllPayments()

    // Calculate stats
    const totalUsers = users.length
    const totalRevenue = payments.reduce((sum, p) => sum + (p.amount || 0), 0)
    const totalPayments = payments.length
    const recentUsers = users.slice(0, 10)
    const recentPayments = payments.slice(0, 10)

    return NextResponse.json({
      stats: {
        totalUsers,
        totalRevenue: totalRevenue / 100, // Convert cents to dollars
        totalPayments,
        activeSubscriptions: payments.filter(p => p.status === 'completed').length,
      },
      users: recentUsers,
      payments: recentPayments,
      allUsers: users,
      allPayments: payments,
    })
  } catch (error: any) {
    console.error('Admin API error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
