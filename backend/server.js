// 1. Import the tools we need
import 'dotenv/config' // loads the values in .env into process.env (must come first)
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import connectDB from './config/db.js'
import Product from './models/Product.js'
import sampleProducts from './data/products.js'
import authRoutes from './routes/authRoutes.js'
import cartRoutes from './routes/cartRoutes.js'

// 2. Create the server app and choose a port
const app = express()
const PORT = process.env.PORT || 5000

// 3. Middleware: code that runs on every request before our routes
// cors: lets the React app (a different address) call this API.
// origin: only OUR frontend is allowed. credentials: allows the login cookie to be sent.
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }))
app.use(express.json()) // lets the server read JSON sent in request bodies
app.use(cookieParser()) // lets the server read cookies (req.cookies)

// 4. Connect to the database (if a connection string has been set)
// true  -> products come from MongoDB
// false -> MONGO_URI is empty, so products come from data/products.js
const usingDatabase = await connectDB()

if (!usingDatabase) {
  console.log('NOTE: MONGO_URI is empty - using local fallback data from data/products.js')
}

// Login tokens are signed with JWT_SECRET, so the server must not run without it
if (usingDatabase && !process.env.JWT_SECRET) {
  console.error('JWT_SECRET is missing. Add it to backend/.env')
  process.exit(1)
}

// 5. Routes: what to send back for each URL
app.get('/', (req, res) => {
  res.send('Backend is running. Try /api/products')
})

app.get('/api/products', async (req, res) => {
  // Temporary fallback until MONGO_URI is added to .env
  if (!usingDatabase) {
    return res.json(sampleProducts)
  }

  try {
    // Ask MongoDB for all products, ordered by our id field
    const products = await Product.find().sort({ id: 1 })
    res.json(products)
  } catch (error) {
    console.error('Error fetching products:', error.message)
    res.status(500).json({ message: 'Could not load products' })
  }
})

// Accounts and carts are stored in MongoDB, so these routes need the database
function requireDatabase(req, res, next) {
  if (!usingDatabase) {
    return res.status(503).json({ message: 'This feature needs the database. Add MONGO_URI to backend/.env' })
  }
  next()
}

// Signup, login, logout and "who am I" live in routes/authRoutes.js
app.use('/api/auth', requireDatabase, authRoutes)

// The shopping cart lives in routes/cartRoutes.js (logged-in users only)
app.use('/api/cart', requireDatabase, cartRoutes)

// ":id" is a URL param. For /api/products/3, req.params.id is the string "3".
app.get('/api/products/:id', async (req, res) => {
  // Our product ids are whole numbers (1, 2, 3...). Reject anything else,
  // such as /api/products/abc or /api/products/-1.
  if (!/^\d+$/.test(req.params.id)) {
    return res.status(400).json({ message: 'Invalid product id' })
  }

  const id = Number(req.params.id)

  try {
    const product = usingDatabase
      ? await Product.findOne({ id })
      : sampleProducts.find((item) => item.id === id) // temporary fallback

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    res.json(product)
  } catch (error) {
    console.error('Error fetching product:', error.message)
    res.status(500).json({ message: 'Could not load product' })
  }
})

// 6. Start listening for requests
app.listen(PORT, () => {
  const source = usingDatabase ? 'MongoDB' : 'local fallback data'
  console.log(`Server running at http://localhost:${PORT} (products from ${source})`)
})
