import ProductCard from './ProductCard'

/**
 * @param {{ products: any[]; onOpen?: (id: number) => void }} props
 */
export default function ProductGrid({ products, onOpen }) {
  return (
    <section className="ec-grid" aria-label="Products">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onOpen={onOpen} />
      ))}
    </section>
  )
}

