import axios from 'axios'

const NEWSFILTER_BASE_URL = 'https://api.newsfilter.io'

function getNewsfilterKey() {
  return import.meta.env?.VITE_NEWSFILTER_API_KEY || ''
}

export const newsfilterApi = axios.create({
  baseURL: NEWSFILTER_BASE_URL,
  timeout: 20000,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
})

export async function fetchStockNews({
  symbols = [],
  from = 0,
  size = 20,
  publishedWithin = 'now-7d/d',
  signal,
} = {}) {
  const apiKey = getNewsfilterKey()
  if (!apiKey) {
    const err = new Error('Missing Newsfilter API key. Set VITE_NEWSFILTER_API_KEY in a .env file.')
    err.code = 'MISSING_API_KEY'
    throw err
  }

  const cleanSymbols = (Array.isArray(symbols) ? symbols : [symbols])
    .map((s) => String(s).trim().toUpperCase())
    .filter(Boolean)

  const symbolQuery = cleanSymbols.length ? `(${cleanSymbols.map((s) => `symbols:${s}`).join(' OR ')})` : '*'
  const queryString = `${symbolQuery} AND publishedAt:[${publishedWithin} TO *]`

  const payload = {
    type: 'filterArticles',
    queryString,
    from,
    size: Math.min(50, Math.max(1, Number(size) || 20)),
    sortBy: 'publishedAt',
    sortOrder: 'desc',
  }

  const res = await newsfilterApi.post('/public/actions', payload, {
    signal,
    headers: { Authorization: apiKey },
  })

  return res.data
}

