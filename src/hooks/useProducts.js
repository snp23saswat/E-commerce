import { useEffect, useMemo, useState } from 'react'
import { fetchAllProducts, fetchCategories } from '../services/api'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function run() {
      try {
        setLoading(true)
        setError(null)
        const [p, c] = await Promise.all([
          fetchAllProducts(controller.signal),
          fetchCategories(controller.signal),
        ])
        setProducts(Array.isArray(p) ? p : [])
        setCategories(Array.isArray(c) ? c : [])
      } catch (e) {
        if (e?.name === 'CanceledError' || e?.name === 'AbortError') return
        setError(e)
      } finally {
        setLoading(false)
      }
    }

    run()
    return () => controller.abort()
  }, [])

  return useMemo(
    () => ({
      products,
      categories,
      loading,
      error,
    }),
    [products, categories, loading, error],
  )
}

