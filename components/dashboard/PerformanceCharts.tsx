'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const performanceData = [
  { month: 'Jan', portfolio: 85, benchmark: 82 },
  { month: 'Feb', portfolio: 88, benchmark: 84 },
  { month: 'Mar', portfolio: 82, benchmark: 83 },
  { month: 'Apr', portfolio: 90, benchmark: 86 },
  { month: 'May', portfolio: 87, benchmark: 85 },
  { month: 'Jun', portfolio: 92, benchmark: 88 },
]

export default function PerformanceCharts() {
  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Performance Comparison</h2>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '12px',
              }}
            />
            <Legend />
            <Bar dataKey="portfolio" fill="#2563eb" name="Your Portfolio" radius={[4, 4, 0, 0]} />
            <Bar dataKey="benchmark" fill="#94a3b8" name="Benchmark" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="text-center p-4 bg-primary-50 rounded-lg">
          <div className="text-sm text-gray-600 mb-1">Your Avg CPI</div>
          <div className="text-2xl font-bold text-primary-600">87.8</div>
        </div>
        <div className="text-center p-4 bg-gray-100 rounded-lg">
          <div className="text-sm text-gray-600 mb-1">Benchmark Avg</div>
          <div className="text-2xl font-bold text-gray-700">84.7</div>
        </div>
      </div>
    </div>
  )
}
