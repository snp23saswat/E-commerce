import { createContext, useCallback, useContext, useMemo, useReducer } from 'react'

const WishlistContext = createContext(undefined)

function wishlistReducer(state, action) {
  switch (action.type) {
    case 'wishlist/toggle': {
      const id = action.payload
      if (state.ids.includes(id)) {
        return { ...state, ids: state.ids.filter((x) => x !== id) }
      }
      return { ...state, ids: [id, ...state.ids] }
    }

    case 'wishlist/add': {
      const id = action.payload
      if (state.ids.includes(id)) return state
      return { ...state, ids: [id, ...state.ids] }
    }

    case 'wishlist/remove': {
      const id = action.payload
      return { ...state, ids: state.ids.filter((x) => x !== id) }
    }

    case 'wishlist/clear': {
      return { ...state, ids: [] }
    }

    default:
      return state
  }
}

const initialState = { ids: [] }

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(wishlistReducer, initialState)

  const addToWishlist = useCallback((productId) => {
    dispatch({ type: 'wishlist/add', payload: productId })
  }, [])

  const removeFromWishlist = useCallback((productId) => {
    dispatch({ type: 'wishlist/remove', payload: productId })
  }, [])

  const toggleWishlist = useCallback((productId) => {
    dispatch({ type: 'wishlist/toggle', payload: productId })
  }, [])

  const clearWishlist = useCallback(() => {
    dispatch({ type: 'wishlist/clear' })
  }, [])

  const isWishlisted = useCallback(
    (productId) => state.ids.includes(productId),
    [state.ids],
  )

  const value = useMemo(
    () => ({
      ids: state.ids,
      count: state.ids.length,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      clearWishlist,
      isWishlisted,
    }),
    [
      state.ids,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      clearWishlist,
      isWishlisted,
    ],
  )

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}

