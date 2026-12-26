import express from 'express'
import Order from '../models/Order.js'
import { requireAuth } from '../middleware/auth.js'
import { buildCartResponse, getOrCreateCart } from '../utils/cart.js'

const router = express.Router()

// Orders belong to an account, so every order route needs a logged-in user
router.use(requireAuth)

// Returns the trimmed text, or '' if the value is not a string
function cleanText(value) {
  return typeof value === 'string' ? value.trim() : ''
}

// POST /api/orders  { name, phone, address } -> place an order from the user's cart
router.post('/', async (req, res) => {
  const body = req.body || {}
  const name = cleanText(body.name)
  const phone = cleanText(body.phone)
  const address = cleanText(body.address)

  // 1. Check the delivery details
  if (name.length < 2 || name.length > 60) {
    return res.status(400).json({ message: 'Please enter your full name' })
  }

  // Allow spaces, dashes and a leading +, but require 10 to 15 digits
  const digits = phone.replace(/[\s-]/g, '')
  if (!/^\+?\d{10,15}$/.test(digits)) {
    return res.status(400).json({ message: 'Please enter a valid phone number (10 to 15 digits)' })
  }

  if (address.length < 10 || address.length > 300) {
    return res.status(400).json({ message: 'Please enter your full delivery address' })
  }

  try {
    // 2. Read the cart from the DATABASE. The browser does not send items or
    //    prices, so nobody can change what they are charged.
    const cart = await getOrCreateCart(req.user._id)
    const summary = await buildCartResponse(cart)

    if (summary.items.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty' })
    }

    // 3. Save the order, with a copy of each item's name and price
    const order = await Order.create({
      user: req.user._id,
      items: summary.items,
      total: summary.total,
      shipping: { name, phone: digits, address },
    })

    // 4. The items now belong to the order, so empty the cart
    cart.items = []
    await cart.save()

    // 5. Send back the order and the (now empty) cart
    res.status(201).json({
      order: {
        id: order._id,
        items: order.items,
        total: order.total,
        shipping: order.shipping,
        status: order.status,
        createdAt: order.createdAt,
      },
      cart: await buildCartResponse(cart),
    })
  } catch (error) {
    console.error('Order error:', error.message)
    res.status(500).json({ message: 'Could not place your order. Please try again.' })
  }
})

export default router
