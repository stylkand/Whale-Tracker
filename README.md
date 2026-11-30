# Whale Tracker

A blockchain transaction monitoring app that watches for large Ethereum trades (Whales).

<img width="2160" height="1494" alt="screenshot" src="https://github.com/user-attachments/assets/8f6872a4-d081-4d42-8745-747449f4ee1a" />

## What This Does

Whale Tracker is basically a dashboard for tracking big money moves on Ethereum. It pulls data from public blockchain APIs and shows you:

- **Large transactions** as they happen (usually anything over $1M)
- **Who's moving money** especially institutional wallets like exchanges and custodians
- **Real-time ETH prices** so you can see actual USD values
- **Charts and breakdowns** of where the whale activity is concentrated

Think of it as a scanner for institutional activity on the blockchain.

## Stack

**Frontend:**
- React 18 + TypeScript
- Vite for fast builds
- Tailwind for styling
- Recharts for the charts

**Data:**
- Etherscan API (transaction data)
- CoinGecko API (price feeds)

**Deployment:**
- Vercel (frontend)
- Docker if you want to self-host

## Project Layout

```
whale-tracker/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx       # Main view
│   │   ├── TransactionTable.jsx
│   │   ├── VolumeChart.jsx
│   │   └── TopWhales.jsx
│   ├── hooks/
│   │   └── useTransactions.js  # Data fetching logic
│   ├── services/
│   │   ├── etherscan.js        # Etherscan wrapper
│   │   └── coinGecko.js        # Price feeds
│   ├── App.jsx
│   └── main.jsx
├── .github/workflows/          # CI/CD stuff
├── Dockerfile
├── docker-compose.yml
├── vite.config.js
├── vercel.json
└── package.json
```

## Features

**Transaction Monitoring**
- Pulls live blockchain data via Etherscan
- Filters for large transactions (customizable threshold)
- Shows wallet addresses, tx hash, timestamp, and value

**Institutional Tracking**
- Recognizes known exchange and custodian wallets
- Labels transactions automatically (e.g., "From Coinbase")
- Separates whale activity from regular transactions

**Price Integration**
- ETH/USD prices updated in real-time
- Calculates USD values for every transaction
- Caches prices to avoid hammering the API

**Visualizations**
- Charts showing transaction volume over time
- Leaderboard of most active whale addresses
- Mobile-responsive design

## Getting Started

### What You Need
- Node.js 18+
- npm 9+
- Git

### Setup

```bash
git clone https://github.com/username/whale-tracker.git
cd whale-tracker
npm install
```

### Environment Variables

Create a `.env` file:
```
VITE_ETHERSCAN_API_KEY=your_key_here
VITE_COINGECKO_API_KEY=your_key_here
```

Get your keys from:
- Etherscan: https://etherscan.io/apis
- CoinGecko: https://www.coingecko.com/en/api

### Run It Locally

```bash
npm run dev
```

App opens at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

Output goes to the `dist/` folder.

## Deploying

**On Vercel:**
1. Connect your GitHub repo to Vercel
2. Add your API keys as environment variables
3. Push to main and it auto-deploys

The `vercel.json` config handles the rest.

**Docker:**
```bash
docker-compose up
```

App runs on port 3000.

## How the APIs Work

**Etherscan:**
- Gets transaction lists, block data, gas prices
- Free tier: ~5 requests/second (can get rate-limited)
- We batch queries and handle retries

**CoinGecko:**
- Feeds us current prices and market data
- Free tier: ~10 requests/minute
- Prices are cached for 60 seconds to reduce calls

## Things to Know

- **Data freshness**: We rely on public APIs, so there's some lag. It's not true real-time.
- **Rate limits**: Etherscan's free tier caps out pretty quick if you're hammering it
- **Wallet labels**: We only recognize major known addresses. Most wallets won't be labeled
- **Bundle size**: We try to keep it under 1MB gzipped

## Error Handling

The app handles API failures gracefully:
- If Etherscan goes down, we show cached data
- Network errors get displayed to the user
- Errors are logged to the console for debugging

## Environment Variables Reference

| Variable | What It Does | Required? |
|----------|--------------|-----------|
| VITE_ETHERSCAN_API_KEY | Authenticates with Etherscan | Yes |
| VITE_COINGECKO_API_KEY | Authenticates with CoinGecko | Nope |
| VERCEL_TOKEN | For deploying to Vercel | Only for CI/CD |
| VERCEL_ORG_ID | Your Vercel org | Only for CI/CD |
| VERCEL_PROJECT_ID | Your Vercel project | Only for CI/CD |

## License

OSL

## Links

- [Etherscan Docs](https://docs.etherscan.io/)
- [CoinGecko Docs](https://www.coingecko.com/en/api/documentation)
- [React](https://react.dev)
- [Vite](https://vitejs.dev)
- [Tailwind](https://tailwindcss.com/docs)
