import dns from 'node:dns'
dns.setServers(['8.8.8.8', '1.1.1.1'])
import mongoose from 'mongoose'

// Connects to MongoDB using the connection string stored in .env.
// Used by both server.js and seed.js so the logic lives in one place.
//
// Returns true  -> connected to MongoDB
// Returns false -> MONGO_URI is empty, so there is no database to connect to
async function connectDB() {
  const uri = (process.env.MONGO_URI || '').trim()

  if (!uri) {
    return false
  }

  try {
    await mongoose.connect(uri)
    console.log(`MongoDB connected (database: ${mongoose.connection.name})`)
    return true
  } catch (error) {
    // A connection string was given but it did not work. Stop here so the
    // problem is obvious, instead of silently serving fallback data.
    console.error('Could not connect to MongoDB:', error.message)
    process.exit(1)
  }
}

export default connectDB
