import Cart from '../models/Cart.js'
import Product from '../models/Product.js'

// Cart helpers shared by the cart routes and the order routes.

// Finds the user's cart, creating an empty one the first time
export async function getOrCreateCart(userId) {
  const cart = await Cart.findOne({ user: userId })
  return cart || new Cart({ user: userId, items: [] })
}

// Builds the cart the frontend sees: each item with its product details,
// plus the item count and total price. Prices always come from the products
// collection, never from the browser.
export async function buildCartResponse(cart) {
  const productIds = cart.items.map((item) => item.productId)
  const products = await Product.find({ id: { $in: productIds } })

  const items = []
  for (const item of cart.items) {
    const product = products.find((p) => p.id === item.productId)
    if (!product) continue // product no longer exists: leave it out

    items.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: item.quantity,
      lineTotal: product.price * item.quantity,
    })
  }

  return {
    items,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    total: items.reduce((sum, item) => sum + item.lineTotal, 0),
  }
}
