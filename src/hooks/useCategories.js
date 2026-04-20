import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import { queryKeys } from './queryKeys'

async function fetchCategories() {
  const res = await api.get('/products/categories')
  return res.data
}

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories(),
    queryFn: fetchCategories,
  })
}

