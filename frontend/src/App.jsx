import { useEffect, useState } from 'react'
import { getProducts } from './services/api'
import ProductCard from './components/ProductCard'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading') // 'loading' | 'error' | 'success'
  const [attempt, setAttempt] = useState(0) // changing this re-runs the fetch

  // Runs once when the page loads, and again whenever "attempt" changes
  useEffect(() => {
    let ignore = false // prevents updating state if the component has gone away

    getProducts()
      .then((data) => {
        if (ignore) return
        setProducts(data)
        setStatus('success')
      })
      .catch((error) => {
        if (ignore) return
        console.error('Could not load products:', error.message)
        setStatus('error')
      })

    return () => {
      ignore = true
    }
  }, [attempt])

  function handleRetry() {
    setStatus('loading')
    setAttempt(attempt + 1)
  }

  // For now these just show a message.
  // Later they can open a details page and update a real cart.
  function handleViewDetails(product) {
    alert(`Details for: ${product.name}`)
  }

  function handleAddToCart(product) {
    alert(`${product.name} added to cart`)
  }

  return (
    <>
      <header className="site-header">
        <span className="site-header__logo">ShopClone</span>
      </header>

      <main className="page">
        <h1 className="page__title">Products</h1>

        {status === 'loading' && (
          <p className="page__message" role="status">
            Loading products…
          </p>
        )}

        {status === 'error' && (
          <div className="page__message page__message--error" role="alert">
            <p>We couldn’t load the products. Check that the backend is running, then try again.</p>
            <button type="button" className="btn btn--primary" onClick={handleRetry}>
              Try again
            </button>
          </div>
        )}

        {status === 'success' && products.length === 0 && (
          <p className="page__message">No products yet.</p>
        )}

        {status === 'success' && products.length > 0 && (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={handleViewDetails}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </main>
    </>
  )
}

export default App
