import { useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useProducts } from '../hooks/useProducts'

export default function HomePage() {
  const navigate = useNavigate()
  const { products, categories, loading, error } = useProducts()

  const topCategories = useMemo(
    () => (Array.isArray(categories) ? categories.slice(0, 4) : []),
    [categories],
  )

  const trending = useMemo(() => {
    const list = Array.isArray(products) ? [...products] : []
    return list
      .sort((a, b) => (Number(b?.rating?.rate) || 0) - (Number(a?.rating?.rate) || 0))
      .slice(0, 6)
  }, [products])

  return (
    <div className="flex flex-col gap-10">
      <section className="card-surface relative overflow-hidden p-8">
        <div className="pointer-events-none absolute inset-0 opacity-80">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-500/25 blur-3xl" />
          <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-blue-400/15 blur-3xl" />
          <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
        </div>

        <div className="relative">
          <p className="text-sm font-semibold text-blue-400">Blue-Black Dark Theme</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Product Explorer
          </h1>
          <p className="mt-3 max-w-2xl text-zinc-300">
            Discover trending items, filter by category, and check out in seconds.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/products" className="btn btn-primary">
              Shop Now
            </Link>
            <button type="button" className="btn" onClick={() => navigate('/cart')}>
              View Cart
            </button>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-white">Shop by Category</h2>
            <p className="mt-1 text-sm text-zinc-400">Jump straight into what you want.</p>
          </div>
          <Link to="/products" className="text-sm font-semibold text-blue-400 hover:text-blue-300">
            View all
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {topCategories.map((c) => (
            <button
              key={c}
              type="button"
              className="card-surface group p-5 text-left transition hover:border-zinc-700"
              onClick={() => navigate('/products', { state: { category: c } })}
            >
              <p className="text-sm font-extrabold text-white capitalize">{c}</p>
              <p className="mt-2 text-sm text-zinc-400 group-hover:text-zinc-300">
                Browse {c}
              </p>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-extrabold text-white">Trending Products</h2>
        <p className="mt-1 text-sm text-zinc-400">Top-rated picks from Fake Store API.</p>

        {loading ? <p className="mt-4 text-sm text-zinc-300">Loading…</p> : null}
        {error ? (
          <p className="mt-4 text-sm text-red-200">
            Failed to load products: {String(error?.message ?? error)}
          </p>
        ) : null}

        {!loading && !error ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trending.map((p) => (
              <ProductCard key={p.id} product={p} onOpen={(id) => navigate(`/products/${id}`)} />
            ))}
          </div>
        ) : null}
      </section>
    </div>
  )
}

