import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductById } from '../services/api'
import { useAddToCart } from '../context/cartContext'
import './ProductDetails.css'

// The page for ONE product, shown at /products/:id
function ProductDetails() {
  // useParams reads the ":id" part of the URL.
  // On /products/3 it gives us { id: '3' } (always a string).
  const { id } = useParams()

  // We remember which id the result belongs to, so that if the URL
  // changes to another product we show "Loading" instead of the old one.
  const [result, setResult] = useState(null) // { id, status, product }
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false

    getProductById(id)
      .then((product) => {
        if (ignore) return
        setResult({ id, status: 'success', product })
      })
      .catch((error) => {
        if (ignore) return
        // 404 = no product with this id, 400 = the id is not valid
        const code = error.response?.status
        const status = code === 404 || code === 400 ? 'notfound' : 'error'
        setResult({ id, status })
      })

    return () => {
      ignore = true
    }
  }, [id, attempt])

  const status = result && result.id === id ? result.status : 'loading'
  const product = status === 'success' ? result.product : null

  function handleRetry() {
    setResult(null)
    setAttempt(attempt + 1)
  }

  // Adds the product to the cart (or sends guests to the login page)
  const addToCart = useAddToCart()

  return (
    <>
      <Link to="/" className="back-link">
        ← Back to products
      </Link>

      {status === 'loading' && (
        <p className="page__message" role="status">
          Loading product…
        </p>
      )}

      {status === 'notfound' && (
        <div className="page__message" role="alert">
          <p>We couldn’t find that product.</p>
        </div>
      )}

      {status === 'error' && (
        <div className="page__message page__message--error" role="alert">
          <p>We couldn’t load this product. Check that the backend is running, then try again.</p>
          <button type="button" className="btn btn--primary" onClick={handleRetry}>
            Try again
          </button>
        </div>
      )}

      {status === 'success' && (
        <article className="product-details">
          <img className="product-details__image" src={product.image} alt={product.name} />

          <div className="product-details__info">
            <h1 className="product-details__name">{product.name}</h1>
            <p className="product-details__price">₹{product.price.toLocaleString('en-IN')}</p>
            <p className="product-details__description">{product.description}</p>
            <button
              type="button"
              className="btn btn--primary product-details__button"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        </article>
      )}
    </>
  )
}

export default ProductDetails
