import { useState, useMemo } from 'react'

const TransactionTable = ({ transactions, loading, ethPrice }) => {
  const [sortBy, setSortBy] = useState('timestamp')
  const [sortOrder, setSortOrder] = useState('desc')
  const [searchQuery, setSearchQuery] = useState('')

  const sortedAndFiltered = useMemo(() => {
    let filtered = transactions.filter(tx => {
      const query = searchQuery.toLowerCase()
      return (
        tx.from.toLowerCase().includes(query) ||
        tx.to.toLowerCase().includes(query) ||
        tx.hash.toLowerCase().includes(query)
      )
    })

    filtered.sort((a, b) => {
      let compareValue = 0
      
      switch (sortBy) {
        case 'amount':
          compareValue = a.value - b.value
          break
        case 'timestamp':
          compareValue = a.timeStamp - b.timeStamp
          break
        case 'usdValue':
          const aUsd = (a.value / 1e18) * ethPrice
          const bUsd = (b.value / 1e18) * ethPrice
          compareValue = aUsd - bUsd
          break
        default:
          compareValue = 0
      }

      return sortOrder === 'asc' ? compareValue : -compareValue
    })

    return filtered
  }, [transactions, searchQuery, sortBy, sortOrder, ethPrice])

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(column)
      setSortOrder('desc')
    }
  }

  if (loading) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-700 rounded w-1/3"></div>
          <div className="space-y-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
      <div className="p-6 border-b border-gray-700">
        <h2 className="text-xl font-semibold mb-4">Transactions</h2>
        <input
          type="text"
          placeholder="Search by address or hash..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-700 border-b border-gray-600">
            <tr>
              <th 
                className="px-4 py-3 text-left cursor-pointer hover:bg-gray-600"
                onClick={() => handleSort('timestamp')}
              >
                Timestamp {sortBy === 'timestamp' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-4 py-3 text-left">From</th>
              <th className="px-4 py-3 text-left">To</th>
              <th 
                className="px-4 py-3 text-right cursor-pointer hover:bg-gray-600"
                onClick={() => handleSort('amount')}
              >
                Amount ETH {sortBy === 'amount' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                className="px-4 py-3 text-right cursor-pointer hover:bg-gray-600"
                onClick={() => handleSort('usdValue')}
              >
                Value USD {sortBy === 'usdValue' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-4 py-3 text-left">Hash</th>
            </tr>
          </thead>
          <tbody>
            {sortedAndFiltered.length > 0 ? (
              sortedAndFiltered.map((tx, index) => {
                const usdValue = (tx.value / 1e18) * ethPrice
                const ethAmount = (tx.value / 1e18).toFixed(4)

                return (
                  <tr 
                    key={`${tx.hash}-${index}`}
                    className="border-b border-gray-700 hover:bg-gray-700 transition-colors"
                  >
                    <td className="px-4 py-3 text-xs text-gray-400">
                      {new Date(tx.timeStamp * 1000).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <code className="text-xs bg-gray-700 px-2 py-1 rounded">
                        {tx.from.slice(0, 10)}...
                      </code>
                    </td>
                    <td className="px-4 py-3">
                      <code className="text-xs bg-gray-700 px-2 py-1 rounded">
                        {tx.to.slice(0, 10)}...
                      </code>
                    </td>
                    <td className="px-4 py-3 text-right font-mono">
                      {ethAmount} ETH
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-green-400">
                      ${(usdValue / 1e6).toFixed(2)}M
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={`https://etherscan.io/tx/${tx.hash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-400 hover:text-blue-300"
                      >
                        View
                      </a>
                    </td>
                  </tr>
                )
              })
            ) : (
              <tr>
                <td colSpan="6" className="px-4 py-8 text-center text-gray-400">
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-3 bg-gray-700 border-t border-gray-600 text-sm text-gray-400">
        Showing {sortedAndFiltered.length} transaction{sortedAndFiltered.length !== 1 ? 's' : ''}
      </div>
    </div>
  )
}

export default TransactionTable
