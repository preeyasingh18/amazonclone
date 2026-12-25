import { Link } from 'react-router-dom'

// Shown for any URL that doesn't match a route
function NotFound() {
  return (
    <div className="page__message">
      <p>Page not found.</p>
      <Link to="/" className="back-link">
        ← Back to products
      </Link>
    </div>
  )
}

export default NotFound
