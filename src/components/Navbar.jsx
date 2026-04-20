import { NavLink } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useCartStore, selectCartCount } from '../store/cartStore'

const linkBase =
  'rounded-lg px-3 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-zinc-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black'

const navLinkClass = ({ isActive }) =>
  isActive ? `${linkBase} bg-blue-500/15 text-white` : linkBase

export default function Navbar() {
  const cartCount = useCartStore(selectCartCount)

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-900 bg-black/70 backdrop-blur">
      <div className="container-app flex h-16 items-center justify-between">
        <NavLink
          to="/"
          className="text-lg font-extrabold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          Product Explorer
        </NavLink>

        <nav className="flex items-center gap-2">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            Products
          </NavLink>
          <NavLink to="/stocks" className={navLinkClass}>
            Stocks
          </NavLink>
          <NavLink to="/news" className={navLinkClass}>
            News
          </NavLink>
          <NavLink to="/cart" className={navLinkClass} aria-label={`Cart (${cartCount} items)`}>
            <span className="relative inline-flex items-center gap-2">
              <ShoppingCart className="h-4 w-4" />
              <span>Cart</span>
              {cartCount > 0 ? (
                <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-500 px-1.5 text-xs font-bold text-white">
                  {cartCount}
                </span>
              ) : null}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

