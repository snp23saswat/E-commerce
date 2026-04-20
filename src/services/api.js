import axios from 'axios'

const PROVIDERS = {
  fakestore: 'https://fakestoreapi.com',
  dummyjson: 'https://dummyjson.com',
}

const configuredProvider = (import.meta.env?.VITE_API_PROVIDER || 'fakestore').toLowerCase()
const primaryProvider = PROVIDERS[configuredProvider] ? configuredProvider : 'fakestore'
const fallbackProvider = primaryProvider === 'fakestore' ? 'dummyjson' : 'fakestore'

function createClient(baseURL) {
  return axios.create({
    baseURL,
    timeout: 15000,
    headers: {
      Accept: 'application/json',
    },
  })
}

const clientPrimary = createClient(PROVIDERS[primaryProvider])
const clientFallback = createClient(PROVIDERS[fallbackProvider])

export const api = clientPrimary

function normalizeFromDummyJSONProduct(p) {
  if (!p) return null
  return {
    id: p.id,
    title: p.title,
    price: typeof p.price === 'number' ? p.price : Number(p.price),
    description: p.description,
    category: p.category,
    image: p.thumbnail || (Array.isArray(p.images) ? p.images[0] : undefined),
    rating:
      typeof p.rating === 'number'
        ? { rate: p.rating, count: p.reviews?.length ?? p.stock ?? 0 }
        : undefined,
  }
}

async function requestWithFallback(doPrimary, doFallback) {
  try {
    return await doPrimary()
  } catch (e) {
    // If provider is down (e.g. 523) or network blocks it, fallback keeps app usable.
    return await doFallback(e)
  }
}

export async function fetchAllProducts(signal) {
  return await requestWithFallback(
    async () => {
      const res = await clientPrimary.get('/products', { signal })
      // FakeStore returns an array
      return Array.isArray(res.data) ? res.data : []
    },
    async () => {
      const res = await clientFallback.get('/products', { signal })
      // DummyJSON returns { products: [] }
      const list = Array.isArray(res.data?.products) ? res.data.products : []
      return list.map(normalizeFromDummyJSONProduct).filter(Boolean)
    },
  )
}

export async function fetchProductById(id, signal) {
  return await requestWithFallback(
    async () => {
      const res = await clientPrimary.get(`/products/${id}`, { signal })
      return res.data
    },
    async () => {
      const res = await clientFallback.get(`/products/${id}`, { signal })
      return normalizeFromDummyJSONProduct(res.data)
    },
  )
}

export async function fetchCategories(signal) {
  return await requestWithFallback(
    async () => {
      const res = await clientPrimary.get('/products/categories', { signal })
      return Array.isArray(res.data) ? res.data : []
    },
    async () => {
      const res = await clientFallback.get('/products/categories', { signal })
      // DummyJSON often returns an array of strings; if it returns objects, normalize to strings.
      if (Array.isArray(res.data)) {
        return res.data.map((c) => (typeof c === 'string' ? c : c?.slug || c?.name)).filter(Boolean)
      }
      return []
    },
  )
}

