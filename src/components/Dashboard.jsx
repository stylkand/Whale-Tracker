import { useState, useEffect, useCallback } from 'react'
import TransactionTable from './TransactionTable'
import VolumeChart from './VolumeChart'
import TopWhales from './TopWhales'
import { useTransactions } from '../hooks/useTransactions'

const Dashboard = () => {
  const { transactions, loading, error, ethPrice, lastUpdated } = useTransactions()
  const [filteredTransactions, setFilteredTransactions] = useState([])
  const [filterAmount, setFilterAmount] = useState(1)

  useEffect(() => {
    const filtered = transactions.filter(tx => {
      const usdValue = (tx.value / 1e18) * ethPrice
      return usdValue >= filterAmount * 1000000
    })
    setFilteredTransactions(filtered)
  }, [transactions, ethPrice, filterAmount])

  const handleFilterChange = useCallback((amount) => {
    setFilterAmount(parseFloat(amount))
  }, [])

  const totalVolume = filteredTransactions.reduce((sum, tx) => {
    return sum + ((tx.value / 1e18) * ethPrice)
  }, 0)

  const stats = {
    totalTransactions: filteredTransactions.length,
    totalVolume: totalVolume,
    ethPrice: ethPrice,
    lastUpdated: lastUpdated
  }

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <nav className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Whale Tracker</h1>
          <p className="text-gray-400">Real-time Ethereum transaction monitoring</p>
          {lastUpdated && (
            <p className="text-xs text-gray-500 mt-2">
              Last updated: {new Date(lastUpdated).toLocaleTimeString()}
            </p>
          )}
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <StatsCard 
            label="Total Transactions" 
            value={stats.totalTransactions} 
          />
          <StatsCard 
            label="Total Volume (USD)" 
            value={`$${(stats.totalVolume / 1e6).toFixed(2)}M`} 
          />
          <StatsCard 
            label="ETH Price" 
            value={`$${stats.ethPrice?.toFixed(2)}`} 
          />
        </div>

        {/* Controls */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 mb-8">
          <label className="block text-sm font-medium mb-2">
            Filter by minimum amount (USD millions)
          </label>
          <input
            type="number"
            min="1"
            max="100"
            step="1"
            value={filterAmount}
            onChange={(e) => handleFilterChange(e.target.value)}
            className="w-full md:w-48 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-900 border border-red-700 rounded-lg p-4 mb-8">
            <p className="text-red-200">Error loading transactions: {error}</p>
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <TransactionTable 
              transactions={filteredTransactions} 
              loading={loading}
              ethPrice={ethPrice}
            />
          </div>
          <div className="space-y-8">
            <VolumeChart transactions={filteredTransactions} />
            <TopWhales transactions={filteredTransactions} ethPrice={ethPrice} />
          </div>
        </div>
      </div>
    </main>
  )
}

const StatsCard = ({ label, value }) => (
  <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
    <p className="text-sm text-gray-400 mb-1">{label}</p>
    <p className="text-2xl font-bold">{value}</p>
  </div>
)

export default Dashboard
