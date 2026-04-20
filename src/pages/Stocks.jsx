import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { fetchStock, searchStocks } from '../services/stocks'

function formatValue(v) {
  if (v === null || v === undefined || Number.isNaN(v)) return '—'
  if (typeof v === 'number') return v.toLocaleString()
  return String(v)
}

export default function StocksPage() {
  const [query, setQuery] = useState('reliance')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const [selectedSymbol, setSelectedSymbol] = useState('')
  const [stock, setStock] = useState(null)
  const [stockLoading, setStockLoading] = useState(false)
  const [stockError, setStockError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    async function run() {
      try {
        setLoading(true)
        setError(null)
        const data = await searchStocks(query, controller.signal)
        setResults(Array.isArray(data?.results) ? data.results : [])
      } catch (e) {
        if (e?.name === 'CanceledError' || e?.name === 'AbortError') return
        const msg = String(e?.response?.data?.message ?? e?.message ?? e)
        const err = new Error(msg)
        err.status = e?.response?.status
        setError(err)
      } finally {
        setLoading(false)
      }
    }
    run()
    return () => controller.abort()
  }, [query])

  useEffect(() => {
    if (!selectedSymbol) return
    const controller = new AbortController()
    async function run() {
      try {
        setStockLoading(true)
        setStockError(null)
        const data = await fetchStock(selectedSymbol, { res: 'num' }, controller.signal)
        setStock(data)
      } catch (e) {
        if (e?.name === 'CanceledError' || e?.name === 'AbortError') return
        setStockError(e)
        setStock(null)
      } finally {
        setStockLoading(false)
      }
    }
    run()
    return () => controller.abort()
  }, [selectedSymbol])

  const selectedData = useMemo(() => stock?.data ?? null, [stock])

  return (
    <div className="flex flex-col gap-6">
      <section className="card-surface p-5">
        <h1 className="text-xl font-extrabold text-white">Stocks</h1>
        <p className="mt-1 text-sm text-zinc-300">
          Search NSE/BSE symbols via your stock exchange API.
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="input flex w-full items-center gap-2 sm:max-w-lg">
            <Search className="h-4 w-4 text-zinc-400" />
            <input
              className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search (e.g. reliance, tata, itc)"
            />
          </label>
          <p className="text-xs text-zinc-500">Tip: click a symbol to load details.</p>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card-surface p-5">
          <h2 className="text-sm font-bold text-white">Results</h2>
          {loading ? <p className="mt-3 text-sm text-zinc-300">Searching…</p> : null}
          {error ? (
            <div className="mt-3 text-sm text-red-200">
              <p>Search failed. {String(error?.message ?? error)}</p>
              {error?.status === 404 ? (
                <p className="mt-2 text-xs text-zinc-400">
                  The stock API base URL is returning 404. If the Koyeb service is sleeping/down, wait a minute and
                  refresh. Or set <span className="font-mono text-zinc-200">VITE_STOCKS_API_BASE_URL</span> in{' '}
                  <span className="font-mono text-zinc-200">.env</span> to a working deployment.
                </p>
              ) : null}
            </div>
          ) : null}

          <ul className="mt-4 grid gap-2">
            {results.map((r) => (
              <li key={`${r.symbol}-${r.company_name}`}>
                <button
                  type="button"
                  className={
                    selectedSymbol === r.symbol
                      ? 'w-full rounded-xl border border-blue-500/50 bg-blue-500/10 px-4 py-3 text-left'
                      : 'w-full rounded-xl border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-left hover:border-zinc-700'
                  }
                  onClick={() => setSelectedSymbol(r.symbol)}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-extrabold text-white">{r.symbol}</p>
                    <span className="text-xs text-zinc-400">{r.match_type ?? ''}</span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-300">{r.company_name}</p>
                  <p className="mt-2 text-xs text-zinc-500">NSE: {r.nse_url} • BSE: {r.bse_url}</p>
                </button>
              </li>
            ))}
            {!loading && !results.length ? (
              <li className="text-sm text-zinc-400">No matches.</li>
            ) : null}
          </ul>
        </section>

        <section className="card-surface p-5">
          <h2 className="text-sm font-bold text-white">Details</h2>
          {!selectedSymbol ? (
            <p className="mt-3 text-sm text-zinc-400">Select a symbol from the results.</p>
          ) : null}
          {stockLoading ? <p className="mt-3 text-sm text-zinc-300">Loading {selectedSymbol}…</p> : null}
          {stockError ? (
            <p className="mt-3 text-sm text-red-200">Failed to load stock. {String(stockError?.message ?? stockError)}</p>
          ) : null}

          {selectedSymbol && selectedData ? (
            <div className="mt-4 grid gap-3">
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Company</p>
                <p className="mt-1 text-base font-extrabold text-white">{selectedData.company_name ?? selectedSymbol}</p>
                <p className="mt-1 text-sm text-zinc-300">
                  Last price: <span className="font-bold text-white">{formatValue(selectedData.last_price)}</span>{' '}
                  ({formatValue(selectedData.percent_change)}%)
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ['Open', selectedData.open],
                  ['Prev close', selectedData.previous_close],
                  ['Day high', selectedData.day_high],
                  ['Day low', selectedData.day_low],
                  ['Volume', selectedData.volume],
                  ['Market cap', selectedData.market_cap],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{label}</p>
                    <p className="mt-1 text-sm font-bold text-white">{formatValue(value)}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  )
}

