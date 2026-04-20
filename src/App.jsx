import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/Home'
import ProductsPage from './pages/Products'
import ProductDetailsPage from './pages/ProductDetails'
import CartPage from './pages/Cart'
import CheckoutPage from './pages/Checkout'
import StocksPage from './pages/Stocks'
import NewsPage from './pages/News'

export default function App() {
  return (
    <div className="min-h-dvh bg-black text-zinc-100">
      <Navbar />
      <main className="container-app py-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="/stocks" element={<StocksPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
