import './ProductCard.css'

// A reusable card that displays ONE product.
// It receives everything it needs through props:
//   product        -> the product object (name, price, image, ...)
//   onViewDetails  -> function to run when "View Details" is clicked
//   onAddToCart    -> function to run when "Add to Cart" is clicked
function ProductCard({ product, onViewDetails, onAddToCart }) {
  return (
    <div className="product-card">
      <img
        className="product-card__image"
        src={product.image}
        alt={product.name}
      />

      <div className="product-card__body">
        <h2 className="product-card__name">{product.name}</h2>
        <p className="product-card__price">
          ₹{product.price.toLocaleString('en-IN')}
        </p>
        <p className="product-card__description">{product.description}</p>
      </div>

      <div className="product-card__actions">
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => onViewDetails(product)}
        >
          View Details
        </button>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard
