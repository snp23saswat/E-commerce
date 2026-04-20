import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import { queryKeys } from './queryKeys'

async function fetchProduct(id) {
  const res = await api.get(`/products/${id}`)
  return res.data
}

export function useProduct(id) {
  return useQuery({
    queryKey: queryKeys.product(id),
    queryFn: () => fetchProduct(id),
    enabled: id !== undefined && id !== null && String(id).length > 0,
  })
}

