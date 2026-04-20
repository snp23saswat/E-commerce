import { NavLink } from 'react-router-dom'
import { FiHeart, FiShoppingCart } from 'react-icons/fi'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'

const navLinkClass = ({ isActive }) =>
  isActive ? 'ec-navlink ec-navlink--active' : 'ec-navlink'

export default function Navbar() {
  const { cartCount } = useCart()
  const { count: wishlistCount } = useWishlist()

  return (
    <header className="ec-header">
      <div className="ec-header__inner">
        <NavLink to="/" className="ec-brand">
          Product Explorer
        </NavLink>

        <nav className="ec-nav">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            Products
          </NavLink>
          <NavLink to="/wishlist" className={navLinkClass}>
            <FiHeart /> Wishlist
            {wishlistCount ? (
              <span className="ec-badge" aria-label={`Wishlist: ${wishlistCount} items`}>
                {wishlistCount}
              </span>
            ) : null}
          </NavLink>
          <NavLink to="/cart" className={navLinkClass}>
            <FiShoppingCart /> Cart
            {cartCount ? (
              <span className="ec-badge" aria-label={`Cart: ${cartCount} items`}>
                {cartCount}
              </span>
            ) : null}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

