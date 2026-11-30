const ETHERSCAN_API = 'https://api.etherscan.io/v2/api?chainid=1'
const ETHERSCAN_KEY = import.meta.env.VITE_ETHERSCAN_API_KEY

const KNOWN_ADDRESSES = {
  '0x28c6c06298d161e0aed3eb7d7b35a88a51967a10': 'Kraken',
  '0x9b6993531742ca89a1949b342551b1b3cfa89609': 'Coinbase',
  '0x3f5ce5fbfe3e9af3971dd833d26ba9b5c936f0be': 'Binance',
  '0x1db92e2edb0db199817901a92e252f0000000000': 'Uniswap',
  '0xe6b8d8496b658ce15b1b741feffda1001e390064': 'Exodus',
  '0x2b591e99afe9f32eaa6214f7b7629768c40eeb39': 'HexTrust',
  '0x0000000000000000000000000000000000000000': 'Zero Address'
}

class EtherscanAPIError extends Error {
  constructor(message, statusCode = null) {
    super(message)
    this.name = 'EtherscanAPIError'
    this.statusCode = statusCode
  }
}

/**
 * Fetch latest transactions from Etherscan
 * Retrieves confirmed transactions with value transfer
 * @param {number} minValue - Minimum transaction value in Wei (default: 1 ETH)
 * @returns {Promise<Array>} Array of transaction objects
 */
export async function getLatestTransactions(minValue = 1e18) {
  if (!ETHERSCAN_KEY) {
    throw new EtherscanAPIError('Etherscan API key not configured')
  }

  try {
    // Get latest block number first
    const blockResponse = await fetch(
      `${ETHERSCAN_API}&module=proxy&action=eth_blockNumber&apikey=${ETHERSCAN_KEY}`
    )

    if (!blockResponse.ok) {
      throw new EtherscanAPIError(
        'Failed to fetch latest block',
        blockResponse.status
      )
    }

    const blockData = await blockResponse.json()

    if (blockData.result === '0x0' || !blockData.result) {
      throw new EtherscanAPIError('Invalid block number response')
    }

    // Fetch block transactions
    const blockNumber = blockData.result
    const txResponse = await fetch(
      `${ETHERSCAN_API}&module=proxy&action=eth_getBlockByNumber&tag=${blockNumber}&boolean=true&apikey=${ETHERSCAN_KEY}`
    )

    if (!txResponse.ok) {
      throw new EtherscanAPIError(
        'Failed to fetch block transactions',
        txResponse.status
      )
    }

    const txData = await txResponse.json()

    if (!txData.result || !txData.result.transactions) {
      return []
    }

    // Filter and transform transactions
    const transactions = txData.result.transactions
      .filter(tx => {
        const value = BigInt(tx.value)
        return value >= BigInt(minValue)
      })
      .map(tx => ({
        hash: tx.hash,
        from: tx.from,
        to: tx.to || '0x0000000000000000000000000000000000000000',
        value: BigInt(tx.value).toString(),
        timeStamp: parseInt(txData.result.timestamp, 16),
        gasPrice: BigInt(tx.gasPrice).toString(),
        gasUsed: tx.gas,
        blockNumber: parseInt(blockNumber, 16)
      }))

    return transactions
  } catch (error) {
    if (error instanceof EtherscanAPIError) {
      throw error
    }

    throw new EtherscanAPIError(
      error instanceof Error ? error.message : 'Unknown error fetching transactions'
    )
  }
}

/**
 * Get human-readable label for an address
 * Returns known wallet names or truncated address
 * @param {string} address - Ethereum address
 * @returns {string} Label for the address
 */
export function getAddressLabel(address) {
  if (!address) return 'Unknown'

  const normalized = address.toLowerCase()
  return KNOWN_ADDRESSES[normalized] || `${address.slice(0, 6)}...${address.slice(-4)}`
}

/**
 * Get account balance for an address
 * @param {string} address - Ethereum address
 * @returns {Promise<string>} Balance in Wei as string
 */
export async function getAddressBalance(address) {
  if (!ETHERSCAN_KEY || !address) {
    throw new EtherscanAPIError('API key or address not provided')
  }

  try {
    const response = await fetch(
      `${ETHERSCAN_API}&module=account&action=balance&address=${address}&tag=latest&apikey=${ETHERSCAN_KEY}`
    )

    if (!response.ok) {
      throw new EtherscanAPIError('Failed to fetch balance', response.status)
    }

    const data = await response.json()

    if (data.status === '0') {
      throw new EtherscanAPIError(data.message || 'API returned error')
    }

    return data.result
  } catch (error) {
    if (error instanceof EtherscanAPIError) {
      throw error
    }

    throw new EtherscanAPIError(
      error instanceof Error ? error.message : 'Unknown error fetching balance'
    )
  }
}

/**
 * Get transaction details
 * @param {string} hash - Transaction hash
 * @returns {Promise<Object>} Transaction object
 */
export async function getTransaction(hash) {
  if (!ETHERSCAN_KEY || !hash) {
    throw new EtherscanAPIError('API key or hash not provided')
  }

  try {
    const response = await fetch(
      `${ETHERSCAN_API}&module=proxy&action=eth_getTransactionByHash&txhash=${hash}&apikey=${ETHERSCAN_KEY}`
    )

    if (!response.ok) {
      throw new EtherscanAPIError('Failed to fetch transaction', response.status)
    }

    const data = await response.json()

    if (data.result === null) {
      throw new EtherscanAPIError('Transaction not found')
    }

    return data.result
  } catch (error) {
    if (error instanceof EtherscanAPIError) {
      throw error
    }

    throw new EtherscanAPIError(
      error instanceof Error ? error.message : 'Unknown error fetching transaction'
    )
  }
}

/**
 * Get account transactions for an address
 * @param {string} address - Ethereum address
 * @param {number} startBlock - Start block number
 * @param {number} endBlock - End block number
 * @returns {Promise<Array>} Array of transactions
 */
export async function getAccountTransactions(address, startBlock = 0, endBlock = 99999999) {
  if (!ETHERSCAN_KEY || !address) {
    throw new EtherscanAPIError('API key or address not provided')
  }

  try {
    const response = await fetch(
      `${ETHERSCAN_API}&module=account&action=txlist&address=${address}&startblock=${startBlock}&endblock=${endBlock}&sort=desc&apikey=${ETHERSCAN_KEY}`
    )

    if (!response.ok) {
      throw new EtherscanAPIError('Failed to fetch account transactions', response.status)
    }

    const data = await response.json()

    if (data.status === '0') {
      // No transactions found is not an error
      return []
    }

    return Array.isArray(data.result) ? data.result : []
  } catch (error) {
    if (error instanceof EtherscanAPIError) {
      throw error
    }

    throw new EtherscanAPIError(
      error instanceof Error ? error.message : 'Unknown error fetching account transactions'
    )
  }
}

export { EtherscanAPIError }
