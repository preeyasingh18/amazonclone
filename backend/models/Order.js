import mongoose from 'mongoose'

// One line of an order. Unlike the cart, an order stores a COPY of the name
// and price at the moment of purchase. If a product's price changes later,
// old orders still show what the customer actually paid.
const orderItemSchema = new mongoose.Schema(
  {
    productId: { type: Number, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    image: { type: String },
    quantity: { type: Number, required: true, min: 1 },
    lineTotal: { type: Number, required: true, min: 0 },
  },
  { _id: false },
)

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    items: { type: [orderItemSchema], required: true },
    total: { type: Number, required: true, min: 0 },

    // Where to deliver
    shipping: {
      name: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true },
      address: { type: String, required: true, trim: true },
    },

    // No real payment yet, so every order simply starts as "placed"
    status: { type: String, enum: ['placed', 'shipped', 'delivered', 'cancelled'], default: 'placed' },
  },
  { timestamps: true }, // createdAt is the order date
)

const Order = mongoose.model('Order', orderSchema)

export default Order
