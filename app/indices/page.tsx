'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, TrendingUp, TrendingDown, Filter } from 'lucide-react'
import { mockIndices, indexCategories } from '@/lib/mock-data'
import { formatNumber, formatPercentage } from '@/lib/utils'

export default function IndicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Indices')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredIndices = mockIndices.filter(index => {
    const matchesCategory = selectedCategory === 'All Indices' || index.category === selectedCategory
    const matchesSearch = index.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          index.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Explore Our Indices
          </h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Access comprehensive financial indices across global markets, sectors, and asset classes.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters and Search */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search indices by name or symbol..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-gray-500 flex-shrink-0" />
            {indexCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <strong>{filteredIndices.length}</strong> {filteredIndices.length === 1 ? 'index' : 'indices'}
          </p>
        </div>

        {/* Indices Table/Grid */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Index</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Category</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Value</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Change</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">CPI Score</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Volatility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredIndices.map((index) => (
                  <tr key={index.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <Link href={`/indices/${index.id}`} className="group">
                        <div className="font-semibold text-gray-900 group-hover:text-primary-600">
                          {index.name}
                        </div>
                        <div className="text-sm text-gray-500">{index.symbol}</div>
                      </Link>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {index.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-gray-900">
                      {formatNumber(index.value)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-1">
                        {index.changePercent >= 0 ? (
                          <TrendingUp className="w-4 h-4 text-financial-green" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-financial-red" />
                        )}
                        <span className={`font-semibold ${
                          index.changePercent >= 0 ? 'text-financial-green' : 'text-financial-red'
                        }`}>
                          {formatPercentage(index.changePercent)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-50 rounded-lg">
                        <span className="font-bold text-primary-600">{index.cpiScore}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right text-gray-700 font-medium">
                      {index.volatility}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredIndices.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No indices found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
