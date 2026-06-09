# Whale Tracker

A real-time blockchain transaction monitoring application that tracks large Ethereum transactions (whale transactions) and provides institutional activity analysis.

## Overview

Whale Tracker is a full-stack web application designed to monitor and analyze large cryptocurrency transactions on the Ethereum blockchain. The application fetches transaction data from public blockchain APIs, processes institutional wallet information, and presents real-time analytics through an interactive dashboard.

## What the Application Does

1. **Real-time Transaction Monitoring**: Fetches and displays Ethereum transactions exceeding specified value thresholds (typically >$1M USD equivalent)

2. **Institutional Wallet Tracking**: Identifies and tracks transactions from known institutional wallets (exchanges, custodians, market makers)

3. **Price Data Integration**: Retrieves current ETH/USD exchange rates and calculates transaction values in real-time

4. **Transaction Analytics**: Provides visualizations of transaction volume, whale activity patterns, and institutional flows

5. **Advanced Filtering**: Allows users to filter transactions by amount, wallet type, time range, and counterparty

## Technology Stack

### Frontend
- **React 18**: UI component library and state management
- **Vite 5**: Build tool and development server with ES modules support
- **TypeScript/JavaScript**: Application logic and component development
- **Tailwind CSS 3**: Utility-first CSS framework for styling
- **Recharts**: React charting library for data visualization

### APIs and Data Sources
- **Etherscan API**: Blockchain transaction data and account information
- **CoinGecko API**: Cryptocurrency price feeds and market data

### Build and Deployment
- **Vite**: Fast build tool with hot module replacement (HMR)
- **Vercel**: Frontend hosting and continuous deployment
- **Docker**: Application containerization for production deployments
- **Docker Compose**: Multi-container orchestration for local development

### CI/CD and DevOps
- **GitHub Actions**: Automated testing, building, and deployment pipeline
- **Node.js 18+**: JavaScript runtime environment

### Development Tools
- **ESLint**: Code quality and linting
- **npm**: Package manager and dependency management

## Project Architecture

```
whale-tracker/
├── src/
│   ├── components/          # React components
│   │   ├── Dashboard.jsx    # Main container component
│   │   ├── TransactionTable.jsx
│   │   ├── VolumeChart.jsx
│   │   └── TopWhales.jsx
│   ├── hooks/               # Custom React hooks
│   │   └── useTransactions.js
│   ├── services/            # API integration layer
│   │   ├── etherscan.js     # Etherscan API wrapper
│   │   └── coinGecko.js     # CoinGecko API wrapper
│   ├── App.jsx              # Root component
│   ├── main.jsx             # Entry point
│   ├── App.css
│   └── index.css
├── .github/workflows/       # GitHub Actions pipelines
│   ├── ci.yml
│   ├── deploy.yml
│   ├── code-quality.yml
│   └── docker.yml
├── Dockerfile               # Production Docker image
├── docker-compose.yml       # Local development environment
├── vite.config.js          # Vite configuration
├── vercel.json             # Vercel deployment config
└── package.json            # Dependencies and scripts
```

## Core Features

### Transaction Monitoring
- Real-time fetching of blockchain transactions via Etherscan API
- Configurable transaction amount thresholds
- Transaction metadata including from/to addresses, hash, timestamp, and value

### Institutional Detection
- Known wallet address database for major exchanges and custodians
- Automatic classification of transaction counterparties
- Institutional vs. retail transaction breakdown

### Price Data
- Real-time ETH/USD price feeds from CoinGecko
- Automatic value calculation in USD
- Price caching to minimize API calls

### Visualization
- Transaction volume charts (Bar charts using Recharts)
- Top whale address rankings
- Time-series analytics
- Responsive design for desktop and mobile

### Data Processing
- Asynchronous data fetching with error handling
- Automatic refresh intervals (30 seconds default)
- Data filtering and sorting
- Address label resolution

## API Integration

### Etherscan API
- Endpoint: `https://api.etherscan.io/api`
- Methods used:
  - Transaction list for account addresses
  - Block data retrieval
  - Gas price information
- Rate limiting: Free tier allows ~5 requests/second

### CoinGecko API
- Endpoint: `https://api.coingecko.com/api/v3`
- Methods used:
  - Simple price queries
  - Market data
  - Historical data (optional)
- Rate limiting: Free tier allows ~10 requests/minute

## Development Setup

### Prerequisites
- Node.js 18.0.0 or higher
- npm 9.0.0 or higher
- Git

### Installation

```bash
git clone https://github.com/username/whale-tracker.git
cd whale-tracker
npm install
```

### Configuration

Create `.env` file:
```
VITE_ETHERSCAN_API_KEY=your_etherscan_api_key
VITE_COINGECKO_API_KEY=your_coingecko_api_key
```

Obtain API keys:
1. Etherscan: https://etherscan.io/apis
2. CoinGecko: https://www.coingecko.com/en/api

### Running Locally

```bash
npm run dev
```

Development server starts at `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

Build output is in `dist/` directory.

## Deployment

### Vercel Deployment

1. Connect GitHub repository to Vercel
2. Set environment variables in Vercel project settings
3. Deploy automatically on push to main branch

Configuration via `vercel.json`:
- Build command: `npm run build`
- Output directory: `dist`
- Framework: Vite

### Docker Deployment

```bash
docker-compose up
```

Multi-stage Dockerfile:
- Build stage: Compiles React/Vite application
- Runtime stage: Serves static files with Node.js

Container runs on port 3000.

## CI/CD Pipeline

### GitHub Actions Workflows

**CI Workflow (ci.yml)**
- Runs on push to main/develop branches and pull requests
- Tests on Node.js 18, 20, 22
- Runs linting checks
- Builds application
- Checks bundle size
- Uploads build artifacts

**Deploy Workflow (deploy.yml)**
- Triggers on push to main branch
- Builds application
- Deploys to Vercel
- Creates preview deployments for PRs

**Code Quality Workflow (code-quality.yml)**
- ESLint validation
- Dependency security audit
- Console statement detection
- TODO/FIXME comment flagging

**Docker Workflow (docker.yml)**
- Builds Docker image
- Pushes to GitHub Container Registry
- Tags with commit SHA and latest

## Performance Considerations

### API Call Optimization
- Price data caching with 60-second TTL
- Batch transaction queries where possible
- Automatic rate-limit handling

### Frontend Optimization
- Code splitting via Vite
- Lazy component loading
- Recharts automatic optimization
- CSS minification in production

### Bundle Size
- Target: <1MB gzipped
- Monitored in CI pipeline
- Dependencies tree-shaken during build

## Monitoring and Analytics

The application includes:
- Build size tracking
- API response time monitoring
- Error rate tracking
- Transaction processing metrics

## Data Flow

```
User Request
    ↓
React Component (Dashboard)
    ↓
Custom Hook (useTransactions)
    ↓
API Services (etherscan.js, coinGecko.js)
    ↓
External APIs (Etherscan, CoinGecko)
    ↓
Data Processing & Caching
    ↓
Component Re-render
    ↓
Browser Rendering
```

## Error Handling

- API request failures with fallback values
- Network error detection and user notification
- Graceful degradation when APIs are unavailable
- Console error logging for debugging

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Known Limitations

1. Data is sourced from public blockchain APIs - no guarantee of real-time delivery
2. Etherscan free tier has rate limiting
3. Historical data retrieval is limited to available API endpoints
4. Wallet labeling is limited to known institutional addresses

## Future Enhancements

- WebSocket integration for real-time transaction streams
- Advanced filtering and search functionality
- Custom portfolio tracking
- Alert notifications for large transactions
- Transaction graph visualization
- Multi-chain support (Layer 2, other blockchains)
- Advanced analytics and machine learning patterns

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature/feature-name`
5. Submit a pull request

## Testing

```bash
npm run test           # Run unit tests
npm run test:ui        # Run tests with UI
npm run coverage       # Generate coverage report
```

## Linting

```bash
npm run lint           # Run ESLint
npm run lint:fix       # Auto-fix lint issues
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| VITE_ETHERSCAN_API_KEY | Etherscan API authentication key | Yes |
| VITE_COINGECKO_API_KEY | CoinGecko API authentication key | No |
| VERCEL_TOKEN | Vercel deployment token | Deployment only |
| VERCEL_ORG_ID | Vercel organization identifier | Deployment only |
| VERCEL_PROJECT_ID | Vercel project identifier | Deployment only |

## License

MIT License - See LICENSE file for details

## Disclaimer

This application is for informational purposes only. It does not provide financial advice. The data displayed is sourced from public blockchain APIs and may not be real-time or complete. Users should verify information independently before making any decisions.

## Support

For issues, questions, or contributions, please open an issue on GitHub.

## References

- [Etherscan API Documentation](https://docs.etherscan.io/)
- [CoinGecko API Documentation](https://www.coingecko.com/en/api/documentation)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
