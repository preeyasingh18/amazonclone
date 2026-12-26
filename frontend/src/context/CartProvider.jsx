import { useEffect, useRef, useState } from 'react'
import { CartContext } from './cartContext'
import { useAuth } from './authContext'
import * as api from '../services/api'

const EMPTY_CART = { items: [], itemCount: 0, total: 0 }

// Holds the cart for the whole app (navbar count, cart page, add buttons).
//
// The rule that keeps everything in sync: the DATABASE is the source of truth.
// We never edit the cart in React directly. Every change is sent to the backend,
// the backend saves it and replies with the full updated cart, and we store
// that reply. So what you see is always what is saved.
function CartProvider({ children }) {
  const { user } = useAuth()

  // We remember whose cart this is, so one user's cart is never shown to another
  const [saved, setSaved] = useState({ userId: null, cart: EMPTY_CART })
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState(null) // { text, type: 'success' | 'error' }
  const noticeTimer = useRef(null)

  const userId = user ? user.id : null
  const isLoaded = saved.userId === userId
  const cart = userId && isLoaded ? saved.cart : EMPTY_CART
  const loading = Boolean(userId) && !isLoaded

  // Load the cart from the database whenever someone logs in (or the page is refreshed)
  useEffect(() => {
    if (!userId) return

    let ignore = false

    api
      .getCart()
      .then((data) => {
        if (!ignore) setSaved({ userId, cart: data })
      })
      .catch(() => {
        if (!ignore) setSaved({ userId, cart: EMPTY_CART })
      })

    return () => {
      ignore = true
    }
  }, [userId])

  function showNotice(text, type) {
    setNotice({ text, type })
    clearTimeout(noticeTimer.current)
    noticeTimer.current = setTimeout(() => setNotice(null), 3000)
  }

  // Runs one cart request and stores the cart the backend sends back
  async function saveChange(request, successText) {
    setBusy(true)
    try {
      const updatedCart = await request()
      setSaved({ userId, cart: updatedCart })
      if (successText) showNotice(successText, 'success')
    } catch (error) {
      // Nothing was changed on screen, so there is nothing to undo. Just tell the user.
      showNotice(api.getErrorMessage(error), 'error')
    } finally {
      setBusy(false)
    }
  }

  function addToCart(productId, productName) {
    return saveChange(() => api.addCartItem(productId), `${productName} added to cart`)
  }

  function updateQuantity(productId, quantity) {
    return saveChange(() => api.updateCartItem(productId, quantity))
  }

  function removeFromCart(productId) {
    return saveChange(() => api.removeCartItem(productId))
  }

  // Places an order from the saved cart. The backend replies with the new order
  // AND the now-empty cart, so the navbar count drops to 0 straight away.
  // Errors are passed on to the caller (the Checkout page shows them in the form).
  async function placeOrder(details) {
    setBusy(true)
    try {
      const { order, cart: emptiedCart } = await api.placeOrder(details)
      setSaved({ userId, cart: emptiedCart })
      return order
    } finally {
      setBusy(false)
    }
  }

  return (
    <CartContext.Provider
      value={{ cart, loading, busy, notice, addToCart, updateQuantity, removeFromCart, placeOrder }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider
