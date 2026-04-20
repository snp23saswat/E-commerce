import { useEffect, useMemo, useState } from 'react'
import { ExternalLink, Search } from 'lucide-react'
import SafeImage from '../components/SafeImage'
import { fetchStockNews } from '../services/newsfilter'

function formatDate(iso) {
  try {
    const d = new Date(iso)
    if (Number.isNaN(d.getTime())) return ''
    return d.toLocaleString()
  } catch {
    return ''
  }
}

export default function NewsPage() {
  const [symbolsInput, setSymbolsInput] = useState('TSLA')
  const symbols = useMemo(() => {
    return symbolsInput
      .split(',')
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean)
  }, [symbolsInput])

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    async function run() {
      try {
        setLoading(true)
        setError(null)
        const res = await fetchStockNews({ symbols, size: 20, signal: controller.signal })
        setData(res)
      } catch (e) {
        if (e?.name === 'CanceledError' || e?.name === 'AbortError') return
        setError(e)
        setData(null)
      } finally {
        setLoading(false)
      }
    }
    run()
    return () => controller.abort()
  }, [symbols])

  const articles = Array.isArray(data?.articles) ? data.articles : []

  return (
    <div className="flex flex-col gap-6">
      <section className="card-surface p-5">
        <h1 className="text-xl font-extrabold text-white">Stock News</h1>
        <p className="mt-1 text-sm text-zinc-300">
          Powered by Newsfilter. Set <span className="font-mono text-zinc-200">VITE_NEWSFILTER_API_KEY</span> in a{' '}
          <span className="font-mono text-zinc-200">.env</span> file.
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="input flex w-full items-center gap-2 sm:max-w-lg">
            <Search className="h-4 w-4 text-zinc-400" />
            <input
              className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              value={symbolsInput}
              onChange={(e) => setSymbolsInput(e.target.value)}
              placeholder="Symbols comma-separated (e.g. AAPL, MSFT, TSLA)"
            />
          </label>
          <p className="text-xs text-zinc-500">Showing last 7 days.</p>
        </div>
      </section>

      {loading ? <p className="text-sm text-zinc-300">Loading news…</p> : null}
      {error ? (
        <div className="card-surface p-5">
          <p className="text-sm text-red-200">Failed to load news. {String(error?.message ?? error)}</p>
          {error?.code === 'MISSING_API_KEY' ? (
            <p className="mt-2 text-xs text-zinc-400">
              Get a key from <a className="underline" href="https://newsfilter.io/api-plans">newsfilter.io/api-plans</a>{' '}
              and restart the dev server after adding it.
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="grid gap-4">
        {articles.map((a) => (
          <article key={a.id} className="card-surface p-5">
            <div className="flex flex-col gap-4 sm:flex-row">
              {a.imageUrl ? (
                <SafeImage
                  src={a.imageUrl}
                  alt={a.title}
                  className="h-40 w-full rounded-xl bg-zinc-950 object-cover sm:h-28 sm:w-44"
                />
              ) : null}

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className="rounded-full border border-zinc-800 bg-zinc-950/70 px-3 py-1">
                    {a.source?.name ?? a.source?.id ?? 'Source'}
                  </span>
                  {Array.isArray(a.symbols) && a.symbols.length ? (
                    <span className="rounded-full border border-zinc-800 bg-zinc-950/70 px-3 py-1">
                      {a.symbols.slice(0, 6).join(', ')}
                      {a.symbols.length > 6 ? '…' : ''}
                    </span>
                  ) : null}
                  {a.publishedAt ? (
                    <span className="rounded-full border border-zinc-800 bg-zinc-950/70 px-3 py-1">
                      {formatDate(a.publishedAt)}
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-3 text-base font-extrabold text-white">{a.title}</h2>
                {a.description ? <p className="mt-2 text-sm text-zinc-300">{a.description}</p> : null}

                {a.url ? (
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-blue-200"
                  >
                    Open article <ExternalLink className="h-4 w-4" />
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        ))}

        {!loading && !error && !articles.length ? (
          <p className="text-sm text-zinc-400">No news found for: {symbols.join(', ') || 'all symbols'}.</p>
        ) : null}
      </div>
    </div>
  )
}

