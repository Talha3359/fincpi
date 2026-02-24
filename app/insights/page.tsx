import Link from 'next/link'
import { Calendar, TrendingUp, User } from 'lucide-react'

const articles = [
  {
    id: 1,
    title: 'Understanding Cost Performance Indices in Modern Portfolio Management',
    excerpt: 'A comprehensive guide to leveraging CPI metrics for optimized investment strategies.',
    author: 'Sarah Thompson',
    date: '2024-02-15',
    category: 'Education',
    readTime: '8 min',
  },
  {
    id: 2,
    title: 'Q1 2024 Global Market Outlook: Trends and Opportunities',
    excerpt: 'Analysis of key market drivers and index performance expectations for the upcoming quarter.',
    author: 'Michael Chen',
    date: '2024-02-10',
    category: 'Market Analysis',
    readTime: '12 min',
  },
  {
    id: 3,
    title: 'The Rise of ESG Indices: Aligning Values with Returns',
    excerpt: 'How environmental, social, and governance factors are reshaping index construction.',
    author: 'Emily Rodriguez',
    date: '2024-02-05',
    category: 'Trends',
    readTime: '10 min',
  },
  {
    id: 4,
    title: 'Volatility Management Strategies for Index Investors',
    excerpt: 'Practical approaches to managing portfolio volatility in uncertain market conditions.',
    author: 'David Park',
    date: '2024-01-28',
    category: 'Strategy',
    readTime: '15 min',
  },
  {
    id: 5,
    title: 'Technology Sector Indices: 2024 Performance Review',
    excerpt: 'Deep dive into tech index performance and what it means for future allocations.',
    author: 'Jennifer Liu',
    date: '2024-01-20',
    category: 'Sector Focus',
    readTime: '9 min',
  },
  {
    id: 6,
    title: 'Emerging Markets Indices: Navigating Risk and Reward',
    excerpt: 'Essential insights for investors considering exposure to emerging market indices.',
    author: 'Robert Kumar',
    date: '2024-01-15',
    category: 'Market Analysis',
    readTime: '11 min',
  },
]

const categories = ['All', 'Market Analysis', 'Education', 'Trends', 'Strategy', 'Sector Focus']

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-5xl font-bold mb-4">Market Insights</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Expert analysis, market trends, and educational content to help you make informed investment decisions.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto mb-8 pb-2">
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:border-primary-600 hover:text-primary-600 whitespace-nowrap transition-colors"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Article */}
        <div className="card mb-12 bg-gradient-to-br from-primary-50 to-blue-50 border-primary-200">
          <div className="flex items-start space-x-2 mb-3">
            <TrendingUp className="w-5 h-5 text-primary-600" />
            <span className="text-sm font-semibold text-primary-600">Featured Article</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            {articles[0].title}
          </h2>
          <p className="text-gray-700 text-lg mb-6">{articles[0].excerpt}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center">
                <User className="w-4 h-4 mr-1" />
                {articles[0].author}
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                {new Date(articles[0].date).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </div>
              <span>{articles[0].readTime} read</span>
            </div>
            <Link href={`/insights/${articles[0].id}`} className="btn-primary">
              Read More
            </Link>
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.slice(1).map((article) => (
            <div key={article.id} className="card hover:shadow-xl transition-shadow">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full">
                  {article.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-primary-600 transition-colors">
                <Link href={`/insights/${article.id}`}>{article.title}</Link>
              </h3>
              <p className="text-gray-600 mb-4">{article.excerpt}</p>
              <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-200">
                <div className="flex items-center">
                  <User className="w-4 h-4 mr-1" />
                  {article.author}
                </div>
                <div>{article.readTime} read</div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="card bg-gradient-to-br from-primary-600 to-primary-800 text-white mt-12">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Informed</h2>
            <p className="text-primary-100 mb-6">
              Get weekly market insights and analysis delivered to your inbox.
            </p>
            <form className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button type="submit" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
