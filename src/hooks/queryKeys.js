export const queryKeys = {
  products: (params) => ['products', params ?? {}],
  categories: () => ['categories'],
  product: (id) => ['product', String(id)],
}

