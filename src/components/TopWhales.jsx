import { useMemo } from 'react'

const TopWhales = ({ transactions, ethPrice }) => {
  const topAddresses = useMemo(() => {
    if (transactions.length === 0) return []

    const addressVolume = {}

    transactions.forEach(tx => {
      const usdValue = (tx.value / 1e18) * ethPrice

      // Track both from and to addresses
      if (!addressVolume[tx.from]) {
        addressVolume[tx.from] = { volume: 0, count: 0, address: tx.from }
      }
      if (!addressVolume[tx.to]) {
        addressVolume[tx.to] = { volume: 0, count: 0, address: tx.to }
      }

      addressVolume[tx.from].volume += usdValue
      addressVolume[tx.from].count += 1
      addressVolume[tx.to].volume += usdValue
      addressVolume[tx.to].count += 1
    })

    return Object.values(addressVolume)
      .sort((a, b) => b.volume - a.volume)
      .slice(0, 10)
  }, [transactions, ethPrice])

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Top Participants</h3>
      <div className="space-y-3">
        {topAddresses.length > 0 ? (
          topAddresses.map((item, index) => (
            <div 
              key={item.address}
              className="flex items-center justify-between p-3 bg-gray-700 rounded hover:bg-gray-600 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold">
                  #{index + 1}
                </p>
                <code className="text-xs text-gray-400 truncate">
                  {item.address}
                </code>
                <p className="text-xs text-gray-500 mt-1">
                  {item.count} transaction{item.count > 1 ? 's' : ''}
                </p>
              </div>
              <div className="text-right ml-4">
                <p className="font-bold text-blue-400">
                  ${(item.volume / 1e6).toFixed(1)}M
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-400 py-6">
            No transaction data available
          </p>
        )}
      </div>
    </div>
  )
}

export default TopWhales
