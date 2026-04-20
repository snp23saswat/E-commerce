import axios from 'axios'

function getStocksBaseUrl() {
  return (
    import.meta.env?.VITE_STOCKS_API_BASE_URL ||
    'https://military-jobye-haiqstudios-14f59639.koyeb.app'
  )
}

export const stocksApi = axios.create({
  baseURL: getStocksBaseUrl(),
  timeout: 15000,
  headers: { Accept: 'application/json' },
})

export async function searchStocks(query, signal) {
  const q = String(query ?? '').trim()
  if (!q) return { status: 'success', query: q, total_results: 0, results: [] }
  const res = await stocksApi.get('/search', { params: { q }, signal })
  return res.data
}

export async function fetchStock(symbol, { res: responseFormat = 'num' } = {}, signal) {
  const sym = String(symbol ?? '').trim()
  if (!sym) throw new Error('Missing symbol')
  const res = await stocksApi.get('/stock', {
    params: { symbol: sym, res: responseFormat },
    signal,
  })
  return res.data
}

