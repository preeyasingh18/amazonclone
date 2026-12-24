import mongoose from 'mongoose'

// The schema describes what a product looks like in the database:
// which fields it has, their types, and which ones are required.
const productSchema = new mongoose.Schema(
  {
    // Our own simple number id (1, 2, 3...). The frontend uses it as the React key.
    // MongoDB also adds its own unique _id to every document automatically.
    id: { type: Number, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, required: true },
    image: { type: String, required: true },
  },
  { timestamps: true }, // adds createdAt and updatedAt automatically
)

// The model is what we use in code to read and write products.
// Mongoose stores them in a collection called "products".
const Product = mongoose.model('Product', productSchema)

export default Product
