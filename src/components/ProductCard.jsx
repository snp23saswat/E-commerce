import { Heart, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import SafeImage from './SafeImage'
import { useCartStore, useWishlistStore } from '../store/cartStore'

export default function ProductCard({ product, onOpen }) {
  const addToCart = useCartStore((s) => s.addToCart)
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist)
  const wishlisted = useWishlistStore((s) => s.wishlistIds.includes(product?.id))

  return (
    <article className="card-surface overflow-hidden">
      <Link
        to={`/products/${product.id}`}
        className="block bg-white"
        onClick={(e) => {
          if (typeof onOpen === 'function') {
            e.preventDefault()
            onOpen(product.id)
          }
        }}
        aria-label={`Open ${product.title}`}
      >
        <SafeImage
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-48 w-full object-contain p-4"
        />
      </Link>

      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
            {product.category}
          </p>
          <button
            type="button"
            className={wishlisted ? 'pill pill-active' : 'pill'}
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={wishlisted}
          >
            <Heart className={wishlisted ? 'h-4 w-4 fill-blue-500 text-blue-500' : 'h-4 w-4'} />
          </button>
        </div>

        <h3 className="line-clamp-2 text-sm font-bold text-white" title={product.title}>
          {product.title}
        </h3>

        <div className="flex items-end justify-between gap-3">
          <p className="text-base font-extrabold text-white">
            ${Number(product.price).toFixed(2)}
          </p>
          {product.rating ? (
            <p className="text-xs text-zinc-400">
              {Number(product.rating.rate).toFixed(1)} / 5 ({product.rating.count})
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="btn btn-primary flex-1"
            onClick={() => {
              addToCart(product, 1)
              toast.success('Added to cart')
            }}
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </button>
          <Link to={`/products/${product.id}`} className="btn">
            View
          </Link>
        </div>
      </div>
    </article>
  )
}

