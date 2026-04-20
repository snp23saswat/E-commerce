import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'
import { toast } from 'react-toastify'
import SafeImage from '../components/SafeImage'
import { fetchProductById } from '../services/api'
import { useCartStore, useWishlistStore } from '../store/cartStore'

export default function ProductDetailsPage() {
  const navigate = useNavigate()
  const { id } = useParams()

  const productId = useMemo(() => (id ? Number(id) : NaN), [id])
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const addToCart = useCartStore((s) => s.addToCart)
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist)
  const wishlisted = useWishlistStore((s) => (product ? s.wishlistIds.includes(product.id) : false))

  useEffect(() => {
    if (!Number.isFinite(productId)) return
    const controller = new AbortController()

    async function run() {
      try {
        setLoading(true)
        setError(null)
        const p = await fetchProductById(productId, controller.signal)
        setProduct(p ?? null)
      } catch (e) {
        if (e?.name === 'CanceledError' || e?.name === 'AbortError') return
        setError(e)
      } finally {
        setLoading(false)
      }
    }

    run()
    return () => controller.abort()
  }, [productId])

  if (!Number.isFinite(productId)) return <p className="text-sm text-zinc-300">Invalid product.</p>
  if (loading) return <p className="text-sm text-zinc-300">Loading product…</p>
  if (error)
    return <p className="text-sm text-red-200">Failed to load product. {String(error?.message ?? error)}</p>
  if (!product) return <p className="text-sm text-zinc-300">Product not found.</p>

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="card-surface overflow-hidden bg-white">
        <SafeImage src={product.image} alt={product.title} className="h-[420px] w-full object-contain p-6" />
      </div>

      <section className="card-surface p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">{product.category}</p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white">{product.title}</h2>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-zinc-300">
          <span className="rounded-full border border-zinc-800 bg-zinc-950/70 px-3 py-1">
            Rating: <span className="font-bold text-white">{product.rating?.rate ?? 'N/A'}</span>
          </span>
          <span className="rounded-full border border-zinc-800 bg-zinc-950/70 px-3 py-1">
            Reviews: <span className="font-bold text-white">{product.rating?.count ?? 0}</span>
          </span>
        </div>

        <p className="mt-5 text-3xl font-extrabold text-white">${Number(product.price).toFixed(2)}</p>
        <p className="mt-4 text-sm leading-6 text-zinc-300">{product.description}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              addToCart(product, 1)
              toast.success('Added to cart')
            }}
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </button>

          <button
            type="button"
            className={wishlisted ? 'btn border-blue-500/60 bg-blue-500/15' : 'btn'}
            onClick={() => {
              toggleWishlist(product.id)
              toast.info(wishlisted ? 'Removed from wishlist' : 'Saved to wishlist')
            }}
            aria-pressed={wishlisted}
          >
            <Heart className={wishlisted ? 'h-4 w-4 fill-blue-500 text-blue-500' : 'h-4 w-4'} />
            {wishlisted ? 'Saved' : 'Save'}
          </button>

          <button type="button" className="btn" onClick={() => navigate('/products')}>
            Back to products
          </button>
        </div>
      </section>
    </div>
  )
}

