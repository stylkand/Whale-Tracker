import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const VolumeChart = ({ transactions }) => {
  const chartData = generateVolumeData(transactions)

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Transaction Volume</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
          <XAxis 
            dataKey="hour" 
            stroke="#9ca3af"
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            stroke="#9ca3af"
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `$${(value / 1e6).toFixed(0)}M`}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1f2937', 
              border: '1px solid #4b5563',
              borderRadius: '0.5rem'
            }}
            formatter={(value) => `$${(value / 1e6).toFixed(2)}M`}
            labelStyle={{ color: '#f3f4f6' }}
          />
          <Bar 
            dataKey="volume" 
            fill="#3b82f6" 
            radius={[8, 8, 0, 0]}
            isAnimationActive={true}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

function generateVolumeData(transactions) {
  if (transactions.length === 0) {
    return Array.from({ length: 24 }, (_, i) => ({
      hour: `${i.toString().padStart(2, '0')}:00`,
      volume: 0
    }))
  }

  const volumeMap = {}

  transactions.forEach(tx => {
    const date = new Date(tx.timeStamp * 1000)
    const hour = date.getHours().toString().padStart(2, '0')
    const key = `${hour}:00`

    if (!volumeMap[key]) {
      volumeMap[key] = 0
    }

    volumeMap[key] += tx.value / 1e18 * (tx.ethPrice || 2100)
  })

  return Array.from({ length: 24 }, (_, i) => ({
    hour: `${i.toString().padStart(2, '0')}:00`,
    volume: volumeMap[`${i.toString().padStart(2, '0')}:00`] || 0
  }))
}

export default VolumeChart
