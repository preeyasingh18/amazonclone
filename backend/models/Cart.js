import mongoose from 'mongoose'

// One line in the cart: which product, and how many.
// productId is our own numeric product id (1, 2, 3...), the same one used in the URLs.
const cartItemSchema = new mongoose.Schema(
  {
    productId: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1, max: 99 },
  },
  { _id: false }, // items don't need their own id
)

// Each user has exactly ONE cart document, holding a list of items.
// We store only ids and quantities. Names and prices are looked up from the
// products collection each time, so the cart always shows the current price.
const cartSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    items: [cartItemSchema],
  },
  { timestamps: true },
)

const Cart = mongoose.model('Cart', cartSchema)

export default Cart
