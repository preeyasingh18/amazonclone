// Fills the database with the 8 sample products.
// Run it with: npm run seed
// WARNING: it deletes every existing product first, so the result is always exactly these 8.

import 'dotenv/config'
import mongoose from 'mongoose'
import connectDB from './config/db.js'
import Product from './models/Product.js'
import products from './data/products.js'

async function seed() {
  const connected = await connectDB()

  if (!connected) {
    console.error('MONGO_URI is missing. Add your MongoDB Atlas connection string to backend/.env')
    process.exitCode = 1
    return
  }

  try {
    await Product.deleteMany({})
    console.log('Old products removed')

    const inserted = await Product.insertMany(products)
    console.log(`${inserted.length} products inserted`)
  } catch (error) {
    console.error('Seeding failed:', error.message)
    process.exitCode = 1
  } finally {
    await mongoose.disconnect()
  }
}

seed()
