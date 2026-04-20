import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
} from 'react'
import { calcSubtotal } from '../utils/helpers'

const CartContext = createContext(undefined)

function normalizeQuantity(quantity) {
  const q = Number(quantity)
  if (!Number.isFinite(q)) return 1
  return Math.max(1, Math.floor(q))
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'cart/add': {
      const { product, quantity } = action.payload
      const q = normalizeQuantity(quantity ?? 1)
      const existing = state.items.find((i) => i.id === product.id)

      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity + q } : i,
          ),
        }
      }

      const nextItem = {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: q,
      }

      return { ...state, items: [nextItem, ...state.items] }
    }

    case 'cart/remove': {
      const id = action.payload
      return { ...state, items: state.items.filter((i) => i.id !== id) }
    }

    case 'cart/updateQuantity': {
      const { id, quantity } = action.payload
      const q = Number(quantity)

      if (!Number.isFinite(q)) return state
      if (q <= 0) {
        return { ...state, items: state.items.filter((i) => i.id !== id) }
      }

      return {
        ...state,
        items: state.items.map((i) =>
          i.id === id ? { ...i, quantity: Math.floor(q) } : i,
        ),
      }
    }

    case 'cart/clear': {
      return { ...state, items: [] }
    }

    default:
      return state
  }
}

const initialState = {
  items: [],
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  const addToCart = useCallback((product, quantity = 1) => {
    dispatch({ type: 'cart/add', payload: { product, quantity } })
  }, [])

  const removeFromCart = useCallback((id) => {
    dispatch({ type: 'cart/remove', payload: id })
  }, [])

  const updateQuantity = useCallback((id, quantity) => {
    dispatch({ type: 'cart/updateQuantity', payload: { id, quantity } })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'cart/clear' })
  }, [])

  const cartSubtotal = useMemo(() => calcSubtotal(state.items), [state.items])
  const cartCount = useMemo(
    () => state.items.reduce((sum, i) => sum + (Number(i.quantity) || 0), 0),
    [state.items],
  )

  const value = useMemo(
    () => ({
      items: state.items,
      cartCount,
      cartSubtotal,
      cartTotal: cartSubtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [
      state.items,
      cartCount,
      cartSubtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

