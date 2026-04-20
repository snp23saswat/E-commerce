import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import CartItem from '../components/CartItem'
import { useCartStore } from '../store/cartStore'

export default function CartPage() {
  const navigate = useNavigate()
  const items = useCartStore((s) => s.cartItems)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeFromCart = useCartStore((s) => s.removeFromCart)
  const clearCart = useCartStore((s) => s.clearCart)
  const calculateCartTotal = useCartStore((s) => s.calculateCartTotal)

  const subtotal = useMemo(() => calculateCartTotal(), [calculateCartTotal, items])

  const TAX_RATE = 0.1
  const tax = subtotal * TAX_RATE
  const total = subtotal + tax

  if (!items.length) {
    return (
      <div className="card-surface p-6">
        <p className="text-sm text-zinc-300">Your cart is empty.</p>
        <button className="btn btn-primary mt-4" onClick={() => navigate('/products')}>
          Browse products
        </button>
      </div>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <section className="lg:col-span-2" aria-label="Cart items">
        <h2 className="text-xl font-extrabold text-white">Cart</h2>
        <div className="mt-4 grid gap-4">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onRemove={(id) => {
                removeFromCart(id)
                toast.info('Removed item')
              }}
              onUpdateQuantity={(id, quantity) => updateQuantity(id, quantity)}
            />
          ))}
        </div>
      </section>

      <aside className="card-surface p-6" aria-label="Order summary">
        <h3 className="text-lg font-extrabold text-white">Order Summary</h3>
        <div className="mt-4 grid gap-2 text-sm">
          <div className="flex items-center justify-between text-zinc-300">
            <span>Subtotal</span>
            <span className="font-bold text-white">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between text-zinc-300">
            <span>Estimated Tax (10%)</span>
            <span className="font-bold text-white">${tax.toFixed(2)}</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-zinc-800 pt-3 text-zinc-200">
            <span className="font-semibold">Final Total</span>
            <span className="text-base font-extrabold text-white">${total.toFixed(2)}</span>
          </div>
        </div>

        <div className="mt-5 grid gap-3">
          <button className="btn" onClick={() => navigate('/products')}>
            Continue shopping
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
          <button
            className="btn btn-danger"
            onClick={() => {
              clearCart()
              toast.success('Cart cleared')
            }}
          >
            Clear cart
          </button>
        </div>
      </aside>
    </div>
  )
}

