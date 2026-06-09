import { useState, useEffect } from 'react'
import { getLatestTransactions } from '../services/etherscan'
import { getEthPrice } from '../services/coinGecko'

const DEFAULT_REFRESH_INTERVAL = 30000 // 30 seconds

export function useTransactions(refreshInterval = DEFAULT_REFRESH_INTERVAL) {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [ethPrice, setEthPrice] = useState(0)
  const [lastUpdated, setLastUpdated] = useState(null)

  const fetchData = async () => {
    try {
      setError(null)

      // Fetch transactions and price in parallel
      const [txData, priceData] = await Promise.all([
        getLatestTransactions(),
        getEthPrice()
      ])

      setTransactions(txData)
      setEthPrice(priceData)
      setLastUpdated(Date.now())
    } catch (err) {
      setError(
        err instanceof Error 
          ? err.message 
          : 'Failed to fetch transaction data'
      )
      console.error('Error fetching data:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Initial fetch
    fetchData()

    // Set up auto-refresh
    const interval = setInterval(fetchData, refreshInterval)

    return () => {
      clearInterval(interval)
    }
  }, [refreshInterval])

  const refetch = () => {
    setLoading(true)
    fetchData()
  }

  return {
    transactions,
    loading,
    error,
    ethPrice,
    lastUpdated,
    refetch
  }
}
