import { Link } from 'react-router-dom'
import { useAuth } from '../context/authContext'
import { useCart } from '../context/cartContext'
import './Cart.css'

const MAX_QUANTITY = 99

function formatPrice(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

function Cart() {
  const { user, loading: authLoading } = useAuth()
  const { cart, loading, busy, updateQuantity, removeFromCart } = useCart()

  if (authLoading || loading) {
    return (
      <p className="page__message" role="status">
        Loading your cart…
      </p>
    )
  }

  if (!user) {
    return (
      <div className="page__message">
        <p className="cart-empty__text">Log in to see your cart.</p>
        <Link to="/login" className="btn btn--primary">
          Log in
        </Link>
      </div>
    )
  }

  if (cart.items.length === 0) {
    return (
      <div className="page__message">
        <p className="cart-empty__text">Your cart is empty.</p>
        <Link to="/" className="btn btn--primary">
          Browse products
        </Link>
      </div>
    )
  }

  return (
    <>
      <h1 className="page__title">Your cart</h1>

      <div className="cart">
        <ul className="cart__items">
          {cart.items.map((item) => (
            <li key={item.productId} className="cart-item">
              <Link to={`/products/${item.productId}`}>
                <img className="cart-item__image" src={item.image} alt={item.name} />
              </Link>

              <div className="cart-item__info">
                <Link to={`/products/${item.productId}`} className="cart-item__name">
                  {item.name}
                </Link>
                <p className="cart-item__price">{formatPrice(item.price)} each</p>

                <div className="cart-item__controls">
                  <div className="quantity">
                    <button
                      type="button"
                      className="quantity__button"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      disabled={busy || item.quantity <= 1}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </button>
                    <span className="quantity__value" aria-label="Quantity">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="quantity__button"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      disabled={busy || item.quantity >= MAX_QUANTITY}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="cart-item__remove"
                    onClick={() => removeFromCart(item.productId)}
                    disabled={busy}
                  >
                    Remove
                  </button>
                </div>
              </div>

              <p className="cart-item__total">{formatPrice(item.lineTotal)}</p>
            </li>
          ))}
        </ul>

        <aside className="cart__summary">
          <p className="cart__summary-label">
            Total ({cart.itemCount} {cart.itemCount === 1 ? 'item' : 'items'})
          </p>
          <p className="cart__summary-total">{formatPrice(cart.total)}</p>
          <Link to="/checkout" className="btn btn--primary cart__checkout">
            Proceed to checkout
          </Link>
        </aside>
      </div>
    </>
  )
}

export default Cart
