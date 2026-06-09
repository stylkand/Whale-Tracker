const COINGECKO_API = 'https://api.coingecko.com/api/v3'

class CoinGeckoAPIError extends Error {
  constructor(message, statusCode = null) {
    super(message)
    this.name = 'CoinGeckoAPIError'
    this.statusCode = statusCode
  }
}

// Simple in-memory cache
const priceCache = new Map()
const CACHE_DURATION = 60000 // 1 minute

/**
 * Get current price for a cryptocurrency
 * @param {string} coinId - CoinGecko coin ID (default: ethereum)
 * @param {string} currency - Target currency (default: usd)
 * @returns {Promise<number>} Price as number
 */
export async function getPrice(coinId = 'ethereum', currency = 'usd') {
  const cacheKey = `${coinId}-${currency}`
  const cached = priceCache.get(cacheKey)

  // Return cached value if fresh
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.value
  }

  try {
    const response = await fetch(
      `${COINGECKO_API}/simple/price?ids=${coinId}&vs_currencies=${currency}`
    )

    if (!response.ok) {
      throw new CoinGeckoAPIError('Failed to fetch price', response.status)
    }

    const data = await response.json()

    if (!data[coinId] || typeof data[coinId][currency] !== 'number') {
      throw new CoinGeckoAPIError('Invalid price data')
    }

    const price = data[coinId][currency]

    // Update cache
    priceCache.set(cacheKey, {
      value: price,
      timestamp: Date.now()
    })

    return price
  } catch (error) {
    if (error instanceof CoinGeckoAPIError) {
      throw error
    }

    // Return cached value as fallback
    if (cached) {
      console.warn('Failed to fetch fresh price, using cached value')
      return cached.value
    }

    throw new CoinGeckoAPIError(
      error instanceof Error ? error.message : 'Unknown error fetching price'
    )
  }
}

/**
 * Get Ethereum price in USD
 * @returns {Promise<number>} ETH price in USD
 */
export async function getEthPrice() {
  return getPrice('ethereum', 'usd')
}

/**
 * Get multiple coin prices
 * @param {Array<string>} coinIds - CoinGecko coin IDs
 * @param {string} currency - Target currency
 * @returns {Promise<Object>} Object with coin prices
 */
export async function getPrices(coinIds = ['ethereum', 'usdcoin', 'tether'], currency = 'usd') {
  try {
    const coinList = coinIds.join(',')
    const response = await fetch(
      `${COINGECKO_API}/simple/price?ids=${coinList}&vs_currencies=${currency}`
    )

    if (!response.ok) {
      throw new CoinGeckoAPIError('Failed to fetch prices', response.status)
    }

    const data = await response.json()
    return data
  } catch (error) {
    if (error instanceof CoinGeckoAPIError) {
      throw error
    }

    throw new CoinGeckoAPIError(
      error instanceof Error ? error.message : 'Unknown error fetching prices'
    )
  }
}

/**
 * Get detailed market data for a coin
 * @param {string} coinId - CoinGecko coin ID
 * @returns {Promise<Object>} Detailed market data
 */
export async function getCoinMarketData(coinId = 'ethereum') {
  try {
    const response = await fetch(
      `${COINGECKO_API}/coins/${coinId}?localization=false&market_data=true&community_data=false&developer_data=false`
    )

    if (!response.ok) {
      throw new CoinGeckoAPIError('Failed to fetch market data', response.status)
    }

    const data = await response.json()
    return data
  } catch (error) {
    if (error instanceof CoinGeckoAPIError) {
      throw error
    }

    throw new CoinGeckoAPIError(
      error instanceof Error ? error.message : 'Unknown error fetching market data'
    )
  }
}

/**
 * Get historical price data
 * @param {string} coinId - CoinGecko coin ID
 * @param {number} days - Number of days of history
 * @param {string} currency - Target currency
 * @returns {Promise<Object>} Historical price data
 */
export async function getHistoricalPrices(coinId = 'ethereum', days = 30, currency = 'usd') {
  try {
    const response = await fetch(
      `${COINGECKO_API}/coins/${coinId}/market_chart?vs_currency=${currency}&days=${days}`
    )

    if (!response.ok) {
      throw new CoinGeckoAPIError('Failed to fetch historical data', response.status)
    }

    const data = await response.json()
    return data
  } catch (error) {
    if (error instanceof CoinGeckoAPIError) {
      throw error
    }

    throw new CoinGeckoAPIError(
      error instanceof Error ? error.message : 'Unknown error fetching historical data'
    )
  }
}

/**
 * Clear price cache (for testing or manual refresh)
 */
export function clearCache() {
  priceCache.clear()
}

export { CoinGeckoAPIError }
