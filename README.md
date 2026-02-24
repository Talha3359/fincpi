# FinCPI - Cost Performance Index Platform

A production-grade Next.js financial platform for tracking and analyzing indices with focus on cost performance metrics.

## 🚀 Features

### Core Functionality
- **600+ Global Indices** - Comprehensive coverage across all major markets
- **Real-time Data** - Mock real-time index values and performance tracking
- **Advanced Analytics** - Institutional-grade analytics tools
- **User Authentication** - Secure login/signup with SQLite database
- **User Dashboard** - Personalized portfolio tracking and saved indices
- **Responsive Design** - Mobile-first, fully responsive UI

### Pages
- Home page with hero section and featured indices
- Indices listing with filtering and search
- Individual index detail pages with charts
- Markets overview by region
- Analytics tools and insights
- Methodology documentation
- Insights/blog section
- Pricing plans (Free, Pro, Enterprise)
- User dashboard with performance charts
- Profile management
- About and Contact pages
- Legal pages (Terms, Privacy)

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite (better-sqlite3)
- **Authentication**: NextAuth.js with Credentials provider
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Framer Motion

## 📦 Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## 🔑 Environment Variables

Create a `.env.local` file:

```env
NEXTAUTH_SECRET=your-secret-key-change-this-in-production
NEXTAUTH_URL=http://localhost:3000
```

## 📁 Project Structure

```
fincpi/
├── app/                      # Next.js app directory
│   ├── about/               # About page
│   ├── analytics/           # Analytics page
│   ├── api/                 # API routes
│   │   └── auth/            # Authentication endpoints
│   ├── contact/             # Contact page
│   ├── dashboard/           # User dashboard (protected)
│   ├── forgot-password/     # Password reset
│   ├── indices/             # Indices listing & details
│   ├── insights/            # Blog/insights
│   ├── login/               # Login page
│   ├── markets/             # Markets overview
│   ├── methodology/         # Methodology documentation
│   ├── pricing/             # Pricing plans
│   ├── privacy/             # Privacy policy
│   ├── profile/             # User profile (protected)
│   ├── signup/              # Registration page
│   ├── terms/               # Terms of service
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── dashboard/           # Dashboard components
│   ├── home/                # Homepage sections
│   ├── indices/             # Index-related components
│   ├── layout/              # Layout components (Navbar, Footer)
│   ├── profile/             # Profile components
│   └── providers/           # Context providers
├── lib/                     # Utilities and configuration
│   ├── auth.ts             # NextAuth configuration
│   ├── db.ts               # Database utilities
│   ├── mock-data.ts        # Mock index data
│   └── utils.ts            # Helper functions
└── types/                   # TypeScript type definitions
```

## 🎨 Design System

### Colors
- **Primary**: Blue (#2563eb)
- **Financial Green**: #10b981 (positive changes)
- **Financial Red**: #ef4444 (negative changes)
- **Financial Gold**: #f59e0b (highlights)

### Components
- Cards with rounded corners and subtle shadows
- Primary, secondary, and outline button styles
- Professional financial UI aesthetic
- Consistent spacing and typography

## 🔐 Authentication

- Email/password authentication via NextAuth.js
- Passwords hashed with bcrypt
- Session-based auth with JWT
- Protected routes redirect to login
- SQLite database for user storage

### Demo Credentials
Create an account via `/signup` - no email verification required.

## 📊 Mock Data

All index data is mocked for demonstration purposes:
- Index values, changes, and performance metrics
- Historical chart data (90-day mock data)
- CPI scores and volatility calculations
- Market statistics and regional data

**No real financial data** is used or required.

## 🚀 Deployment

Deploy to Vercel:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Note: For production, replace SQLite with a production database (PostgreSQL, MySQL, etc.)

## 📝 Key Features Explained

### Cost Performance Index (CPI) Score
A proprietary metric (0-100) that evaluates:
- Risk-adjusted returns
- Cost efficiency
- Volatility management
- Market liquidity

### User Dashboard
- Portfolio overview cards
- Performance comparison charts
- Saved indices quick access
- Account management

### Index Detail Pages
- Real-time value display
- Interactive performance charts
- Key metrics (CPI score, volatility)
- Historical data visualization
- Related indices

## ⚠️ Important Notes

- **Demo/Educational Purpose**: Not for actual trading or investment
- **No Real Data**: All financial data is mocked
- **No Payment Processing**: Pricing page is UI-only
- **No Email Service**: Password reset is frontend simulation
- **SQLite Limitation**: Not suitable for production at scale

## 🤝 Contributing

This is a demonstration project. For production use:
1. Replace SQLite with production database
2. Integrate real financial data API
3. Add proper email service
4. Implement payment processing (if needed)
5. Add comprehensive error handling
6. Implement rate limiting and security measures

## 📄 License

This project is for educational and demonstration purposes.

## 🙏 Credits

- Financial data structure inspired by STOXX
- Built with Next.js, Tailwind CSS, and modern web technologies
- Icons by Lucide React
- Charts by Recharts

---

**Built with ❤️ using Next.js**
