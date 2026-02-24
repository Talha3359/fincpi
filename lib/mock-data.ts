export interface Index {
  id: string
  name: string
  symbol: string
  category: string
  value: number
  change: number
  changePercent: number
  cpiScore: number
  volatility: number
  description: string
}

export interface MarketData {
  date: string
  value: number
}

export interface IndexDetails extends Index {
  historicalData: MarketData[]
  constituents: number
  methodology: string
  inception: string
  currency: string
}

// Mock Indices Data
export const mockIndices: Index[] = [
  {
    id: 'fincpi-global-600',
    name: 'FinCPI Global 600',
    symbol: 'FGBL600',
    category: 'Global Equity',
    value: 4521.32,
    change: 45.67,
    changePercent: 1.02,
    cpiScore: 87.5,
    volatility: 12.3,
    description: 'Tracks 600 large-cap companies across developed markets worldwide',
  },
  {
    id: 'fincpi-us-500',
    name: 'FinCPI US 500',
    symbol: 'FUS500',
    category: 'US Equity',
    value: 5234.89,
    change: -23.45,
    changePercent: -0.45,
    cpiScore: 91.2,
    volatility: 10.8,
    description: 'Represents 500 leading US companies across all major sectors',
  },
  {
    id: 'fincpi-europe-350',
    name: 'FinCPI Europe 350',
    symbol: 'FEU350',
    category: 'European Equity',
    value: 3876.54,
    change: 12.34,
    changePercent: 0.32,
    cpiScore: 84.6,
    volatility: 14.2,
    description: 'Covers 350 blue-chip companies across European markets',
  },
  {
    id: 'fincpi-asia-pacific-400',
    name: 'FinCPI Asia Pacific 400',
    symbol: 'FAP400',
    category: 'Asia Pacific Equity',
    value: 2987.65,
    change: 34.21,
    changePercent: 1.16,
    cpiScore: 79.3,
    volatility: 16.7,
    description: 'Measures performance of leading companies in Asia Pacific region',
  },
  {
    id: 'fincpi-emerging-markets',
    name: 'FinCPI Emerging Markets',
    symbol: 'FEM',
    category: 'Emerging Markets',
    value: 1234.56,
    change: -8.92,
    changePercent: -0.72,
    cpiScore: 72.8,
    volatility: 19.4,
    description: 'Tracks large and mid-cap companies in emerging market countries',
  },
  {
    id: 'fincpi-technology-100',
    name: 'FinCPI Technology 100',
    symbol: 'FTECH100',
    category: 'Sector - Technology',
    value: 6789.43,
    change: 89.12,
    changePercent: 1.33,
    cpiScore: 88.9,
    volatility: 18.9,
    description: 'Focuses on innovative technology companies globally',
  },
  {
    id: 'fincpi-healthcare-50',
    name: 'FinCPI Healthcare 50',
    symbol: 'FHC50',
    category: 'Sector - Healthcare',
    value: 3456.78,
    change: 23.45,
    changePercent: 0.68,
    cpiScore: 85.4,
    volatility: 11.2,
    description: 'Represents leading healthcare and pharmaceutical companies',
  },
  {
    id: 'fincpi-financial-200',
    name: 'FinCPI Financial 200',
    symbol: 'FFIN200',
    category: 'Sector - Financial',
    value: 4123.67,
    change: -12.34,
    changePercent: -0.30,
    cpiScore: 83.7,
    volatility: 13.5,
    description: 'Covers banks, insurance, and financial services companies',
  },
]

// Generate historical data for charts
export function generateHistoricalData(baseValue: number, days: number = 90): MarketData[] {
  const data: MarketData[] = []
  let value = baseValue
  const today = new Date()

  for (let i = days; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    
    // Random walk with slight upward bias
    const change = (Math.random() - 0.48) * (baseValue * 0.02)
    value = Math.max(value + change, baseValue * 0.8)
    
    data.push({
      date: date.toISOString().split('T')[0],
      value: parseFloat(value.toFixed(2)),
    })
  }

  return data
}

export function getIndexDetails(slug: string): IndexDetails | null {
  const index = mockIndices.find(idx => idx.id === slug)
  
  if (!index) return null

  return {
    ...index,
    historicalData: generateHistoricalData(index.value),
    constituents: parseInt(index.symbol.match(/\d+/)?.[0] || '100'),
    methodology: 'Free-float market capitalization weighted',
    inception: '2010-01-01',
    currency: 'USD',
  }
}

export const indexCategories = [
  'All Indices',
  'Global Equity',
  'US Equity',
  'European Equity',
  'Asia Pacific Equity',
  'Emerging Markets',
  'Sector - Technology',
  'Sector - Healthcare',
  'Sector - Financial',
]
