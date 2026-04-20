import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'

const clampQty = (qty) => {
  const n = Number(qty)
  if (!Number.isFinite(n)) return 1
  return Math.max(1, Math.floor(n))
}

export const useCartStore = create(
  subscribeWithSelector((set, get) => ({
    cartItems: [],

    addToCart: (product, quantity = 1) => {
      if (!product || typeof product.id === 'undefined' || product.id === null) return
      const qty = clampQty(quantity)
      set((state) => {
        const idx = state.cartItems.findIndex((i) => i.id === product.id)
        if (idx >= 0) {
          const next = [...state.cartItems]
          next[idx] = { ...next[idx], quantity: clampQty(next[idx].quantity + qty) }
          return { cartItems: next }
        }
        return { cartItems: [...state.cartItems, { ...product, quantity: qty }] }
      })
    },

    removeFromCart: (id) =>
      set((state) => ({
        cartItems: state.cartItems.filter((i) => i.id !== id),
      })),

    updateQuantity: (id, quantity) =>
      set((state) => ({
        cartItems: state.cartItems.map((i) =>
          i.id === id ? { ...i, quantity: clampQty(quantity) } : i,
        ),
      })),

    clearCart: () => set({ cartItems: [] }),

    calculateCartTotal: () => {
      const { cartItems } = get()
      return cartItems.reduce((sum, i) => sum + Number(i.price || 0) * clampQty(i.quantity), 0)
    },
  })),
)

export const useWishlistStore = create(
  subscribeWithSelector((set, get) => ({
    wishlistIds: [],

    toggleWishlist: (productId) => {
      if (typeof productId === 'undefined' || productId === null) return
      set((state) => {
        const exists = state.wishlistIds.includes(productId)
        return {
          wishlistIds: exists
            ? state.wishlistIds.filter((id) => id !== productId)
            : [...state.wishlistIds, productId],
        }
      })
    },

    isWishlisted: (productId) => get().wishlistIds.includes(productId),
    clearWishlist: () => set({ wishlistIds: [] }),
  })),
)

export const selectCartCount = (s) =>
  s.cartItems.reduce((count, i) => count + (Number.isFinite(Number(i.quantity)) ? Number(i.quantity) : 0), 0)

