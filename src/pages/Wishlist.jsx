import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQueries } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import ProductGrid from '../components/ProductGrid'
import { api } from '../services/api'

export default function WishlistPage() {
  const navigate = useNavigate()
  const { ids } = useWishlist()
  const { addToCart } = useCart()

  const wishlistIds = ids ?? []

  const queries = useQueries({
    queries: wishlistIds.map((id) => ({
      queryKey: ['product', String(id)],
      queryFn: async () => {
        const res = await api.get(`/products/${id}`)
        return res.data
      },
      enabled: Boolean(id),
    })),
  })

  const products = useMemo(() => {
    return queries
      .map((q) => q.data)
      .filter(Boolean)
  }, [queries])

  const anyLoading = queries.some((q) => q.isLoading)

  if (anyLoading) return <main className="ec-page">Loading wishlist…</main>

  if (!wishlistIds.length) {
    return (
      <main className="ec-page">
        <p className="ec-empty">Your wishlist is empty.</p>
        <button className="ec-btn ec-btn--primary" onClick={() => navigate('/products')}>
          Browse products
        </button>
      </main>
    )
  }

  return (
    <main className="ec-page">
      <h2 className="ec-page__title">Wishlist</h2>
      <ProductGrid
        products={products}
        onOpen={(id) => navigate(`/products/${id}`)}
      />
      <p className="ec-muted" style={{ marginTop: 12 }}>
        Tip: use the Save button on any product card to remove it.
      </p>
      <button
        className="ec-btn"
        style={{ marginTop: 12 }}
        onClick={() => {
          products.forEach((p) => addToCart(p, 1))
          toast.success('Added wishlist items to cart')
        }}
      >
        Add all to cart
      </button>
    </main>
  )
}

