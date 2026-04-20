import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Filters from '../components/Filters'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'
import { useDebounce } from '../hooks/useDebounce'
import { useProducts } from '../hooks/useProducts'

export default function ProductsPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { products, categories, loading, error } = useProducts()

  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)

  const initialCategoryFromHome = location.state?.category
  const [activeCategory, setActiveCategory] = useState(
    typeof initialCategoryFromHome === 'string' ? initialCategoryFromHome : 'all',
  )
  const [sort, setSort] = useState('none')

  const filteredAndSorted = useMemo(() => {
    const list = Array.isArray(products) ? [...products] : []
    const q = debouncedSearch.trim().toLowerCase()

    let next = list

    if (q) {
      next = next.filter((p) => String(p.title ?? '').toLowerCase().includes(q))
    }

    if (activeCategory !== 'all') {
      next = next.filter((p) => p.category === activeCategory)
    }

    next.sort((a, b) => {
      if (sort === 'price-asc') return Number(a.price) - Number(b.price)
      if (sort === 'price-desc') return Number(b.price) - Number(a.price)
      return 0
    })

    return next
  }, [products, debouncedSearch, activeCategory, sort])

  if (loading) return <p className="text-sm text-zinc-300">Loading products…</p>
  if (error)
    return <p className="text-sm text-red-200">Failed to load products. {String(error?.message ?? error)}</p>

  return (
    <div className="flex flex-col gap-6">
      <div className="card-surface p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="w-full lg:max-w-md">
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <Filters
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            sort={sort}
            onSortChange={setSort}
          />
        </div>
      </div>

      {filteredAndSorted.length === 0 ? (
        <p className="text-sm text-zinc-400">No products match your search and filters.</p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredAndSorted.map((p) => (
          <ProductCard key={p.id} product={p} onOpen={(id) => navigate(`/products/${id}`)} />
        ))}
      </div>
    </div>
  )
}

