// 1. Import the tools we need
import 'dotenv/config' // loads the values in .env into process.env (must come first)
import express from 'express'
import cors from 'cors'
import connectDB from './config/db.js'
import Product from './models/Product.js'
import sampleProducts from './data/products.js'

// 2. Create the server app and choose a port
const app = express()
const PORT = process.env.PORT || 5000

// 3. Middleware: code that runs on every request before our routes
app.use(cors()) // lets the React app (a different address) call this API
app.use(express.json()) // lets the server read JSON sent in request bodies

// 4. Connect to the database (if a connection string has been set)
// true  -> products come from MongoDB
// false -> MONGO_URI is empty, so products come from data/products.js
const usingDatabase = await connectDB()

if (!usingDatabase) {
  console.log('NOTE: MONGO_URI is empty - using local fallback data from data/products.js')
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

// 6. Start listening for requests
app.listen(PORT, () => {
  const source = usingDatabase ? 'MongoDB' : 'local fallback data'
  console.log(`Server running at http://localhost:${PORT} (products from ${source})`)
})
