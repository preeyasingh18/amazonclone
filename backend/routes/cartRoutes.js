import express from 'express'
import Product from '../models/Product.js'
import { requireAuth } from '../middleware/auth.js'
import { buildCartResponse, getOrCreateCart } from '../utils/cart.js'

const router = express.Router()

const MAX_QUANTITY = 99

// Every cart route needs a logged-in user. requireAuth sets req.user,
// so each person can only ever see and change their OWN cart.
router.use(requireAuth)

// Turns "3" or 3 into the number 3. Returns null for anything that is not a whole number >= 1.
function toPositiveInteger(value) {
  const number = typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : value
  return Number.isInteger(number) && number >= 1 ? number : null
}

// getOrCreateCart and buildCartResponse live in utils/cart.js.
// EVERY cart route replies with buildCartResponse(cart), so the frontend
// always receives the full, up-to-date cart.

// Shared error reply so each route stays short
function handleError(res, error) {
  console.error('Cart error:', error.message)
  res.status(500).json({ message: 'Could not update your cart. Please try again.' })
}

// GET /api/cart -> the logged-in user's cart
router.get('/', async (req, res) => {
  try {
    const cart = await getOrCreateCart(req.user._id)
    res.json(await buildCartResponse(cart))
  } catch (error) {
    handleError(res, error)
  }
})

// POST /api/cart/items  { productId, quantity? } -> add a product (or add to its quantity)
router.post('/items', async (req, res) => {
  const body = req.body || {}
  const productId = toPositiveInteger(body.productId)
  const quantity = body.quantity === undefined ? 1 : toPositiveInteger(body.quantity)

  if (!productId) {
    return res.status(400).json({ message: 'Invalid product id' })
  }
  if (!quantity || quantity > MAX_QUANTITY) {
    return res.status(400).json({ message: `Quantity must be between 1 and ${MAX_QUANTITY}` })
  }

  try {
    // Never trust the browser: check the product really exists
    const product = await Product.findOne({ id: productId })
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    const cart = await getOrCreateCart(req.user._id)
    const existing = cart.items.find((item) => item.productId === productId)

    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, MAX_QUANTITY)
    } else {
      cart.items.push({ productId, quantity })
    }

    await cart.save()
    res.json(await buildCartResponse(cart))
  } catch (error) {
    handleError(res, error)
  }
})

// PATCH /api/cart/items/:productId  { quantity } -> set an item's quantity
router.patch('/items/:productId', async (req, res) => {
  const productId = toPositiveInteger(req.params.productId)
  const quantity = toPositiveInteger((req.body || {}).quantity)

  if (!productId) {
    return res.status(400).json({ message: 'Invalid product id' })
  }
  if (!quantity || quantity > MAX_QUANTITY) {
    return res.status(400).json({ message: `Quantity must be between 1 and ${MAX_QUANTITY}` })
  }

  try {
    const cart = await getOrCreateCart(req.user._id)
    const item = cart.items.find((entry) => entry.productId === productId)

    if (!item) {
      return res.status(404).json({ message: 'That product is not in your cart' })
    }

    item.quantity = quantity
    await cart.save()
    res.json(await buildCartResponse(cart))
  } catch (error) {
    handleError(res, error)
  }
})

// DELETE /api/cart/items/:productId -> remove a product from the cart
router.delete('/items/:productId', async (req, res) => {
  const productId = toPositiveInteger(req.params.productId)

  if (!productId) {
    return res.status(400).json({ message: 'Invalid product id' })
  }

  try {
    const cart = await getOrCreateCart(req.user._id)
    cart.items = cart.items.filter((item) => item.productId !== productId)
    await cart.save()
    res.json(await buildCartResponse(cart))
  } catch (error) {
    handleError(res, error)
  }
})

export default router
