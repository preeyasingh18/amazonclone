import { createContext, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './authContext'

export const CartContext = createContext(null)

// Any component can call useCart() to get:
//   cart     -> { items, itemCount, total } (empty when logged out)
//   loading  -> true while the cart is first being fetched
//   busy     -> true while a change is being saved
//   notice   -> a short message to show the user, or null
//   addToCart(productId), updateQuantity(productId, quantity), removeFromCart(productId)
//   placeOrder({ name, phone, address }) -> returns the saved order
export function useCart() {
  const value = useContext(CartContext)
  if (!value) {
    throw new Error('useCart must be used inside <CartProvider>')
  }
  return value
}

// Used by every "Add to Cart" button.
// The cart is saved to the user's account, so guests are sent to log in first.
export function useAddToCart() {
  const { user } = useAuth()
  const { addToCart } = useCart()
  const navigate = useNavigate()

  return function handleAddToCart(product) {
    if (!user) {
      navigate('/login', { state: { message: 'Log in to add items to your cart.' } })
      return
    }
    addToCart(product.id, product.name)
  }
}
