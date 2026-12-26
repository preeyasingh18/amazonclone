import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/authContext'
import { useCart } from '../context/cartContext'
import { getErrorMessage } from '../services/api'
import './AuthForm.css' // reuses the form field styles
import './Checkout.css'

function formatPrice(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

function Checkout() {
  const { user, loading: authLoading } = useAuth()
  const { cart, loading, placeOrder } = useCart()

  const [name, setName] = useState(null) // null = not typed yet, so show the account name
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [placedOrder, setPlacedOrder] = useState(null) // set once the order is saved

  // ----- After the order is placed: show the confirmation -----
  if (placedOrder) {
    return (
      <div className="confirmation" role="status">
        <h1 className="confirmation__title">Order placed, thank you!</h1>
        <p className="confirmation__text">Your order ID is</p>
        <p className="confirmation__id">{placedOrder.id}</p>
        <p className="confirmation__text">
          {placedOrder.items.reduce((sum, item) => sum + item.quantity, 0)} item(s), total{' '}
          <strong>{formatPrice(placedOrder.total)}</strong>
        </p>
        <p className="confirmation__text">
          Delivering to {placedOrder.shipping.name}, {placedOrder.shipping.address}
        </p>
        <Link to="/" className="btn btn--primary confirmation__button">
          Continue shopping
        </Link>
      </div>
    )
  }

  // ----- Before that: the usual checks -----
  if (authLoading || loading) {
    return (
      <p className="page__message" role="status">
        Loading checkout…
      </p>
    )
  }

  if (!user) {
    return (
      <div className="page__message">
        <p className="checkout-empty__text">Log in to check out.</p>
        <Link to="/login" className="btn btn--primary">
          Log in
        </Link>
      </div>
    )
  }

  if (cart.items.length === 0) {
    return (
      <div className="page__message">
        <p className="checkout-empty__text">Your cart is empty, so there is nothing to check out.</p>
        <Link to="/" className="btn btn--primary">
          Browse products
        </Link>
      </div>
    )
  }

  const nameValue = name === null ? user.name : name

  async function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    setError('')
    setSubmitting(true)

    try {
      // We only send the delivery details. The backend reads the items and
      // prices from the saved cart, then replies with the order it created.
      const order = await placeOrder({ name: nameValue, phone, address })
      setPlacedOrder(order)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Link to="/cart" className="back-link">
        ← Back to cart
      </Link>
      <h1 className="page__title">Checkout</h1>

      <div className="checkout">
        <form className="checkout__form" onSubmit={handleSubmit}>
          <h2 className="checkout__heading">Delivery details</h2>

          {error && (
            <p className="auth-card__error" role="alert">
              {error}
            </p>
          )}

          <label className="field">
            <span className="field__label">Full name</span>
            <input
              className="field__input"
              type="text"
              value={nameValue}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              minLength={2}
              maxLength={60}
              required
            />
          </label>

          <label className="field">
            <span className="field__label">Phone number</span>
            <input
              className="field__input"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              autoComplete="tel"
              placeholder="9876543210"
              maxLength={20}
              required
            />
          </label>

          <label className="field">
            <span className="field__label">Delivery address</span>
            <textarea
              className="field__input checkout__address"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              autoComplete="street-address"
              rows={4}
              minLength={10}
              maxLength={300}
              required
            />
            <span className="field__hint">House number, street, city and PIN code</span>
          </label>

          <button
            type="submit"
            className="btn btn--primary checkout__submit"
            disabled={submitting}
          >
            {submitting ? 'Placing order…' : 'Place Order'}
          </button>
          <p className="checkout__note">This is a demo. No payment is taken.</p>
        </form>

        <aside className="checkout__summary">
          <h2 className="checkout__heading">Order summary</h2>

          <ul className="summary-list">
            {cart.items.map((item) => (
              <li key={item.productId} className="summary-list__item">
                <span className="summary-list__name">
                  {item.name} <span className="summary-list__quantity">× {item.quantity}</span>
                </span>
                <span className="summary-list__price">{formatPrice(item.lineTotal)}</span>
              </li>
            ))}
          </ul>

          <p className="checkout__total">
            <span>
              Total ({cart.itemCount} {cart.itemCount === 1 ? 'item' : 'items'})
            </span>
            <strong>{formatPrice(cart.total)}</strong>
          </p>
        </aside>
      </div>
    </>
  )
}

export default Checkout
