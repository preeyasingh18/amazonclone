import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import { useAuth } from './context/authContext'
import { useCart } from './context/cartContext'
import ProductList from './pages/ProductList'
import ProductDetails from './pages/ProductDetails'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import NotFound from './pages/NotFound'
import './App.css'

// App is the frame shared by every page: the header stays put,
// and <Routes> swaps the page underneath based on the URL.
function App() {
  const { user, loading, logout } = useAuth()
  const { cart, notice } = useCart()
  const navigate = useNavigate()

  async function handleLogout() {
    try {
      await logout()
      navigate('/')
    } catch {
      alert('We couldn’t log you out. Check that the backend is running, then try again.')
    }
  }

  return (
    <>
      <header className="site-header">
        <Link to="/" className="site-header__logo">
          ShopClone
        </Link>

        {/* While we are still checking the login, show nothing to avoid a flicker */}
        {!loading && (
          <nav className="site-header__nav">
            <Link to="/cart" className="site-header__link site-header__cart">
              Cart
              <span className="site-header__cart-count" aria-label={`${cart.itemCount} items in cart`}>
                {cart.itemCount}
              </span>
            </Link>

            {user ? (
              <>
                <span className="site-header__greeting">Hello, {user.name}</span>
                <button type="button" className="btn btn--secondary" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="site-header__link">
                  Log in
                </Link>
                <Link to="/signup" className="btn btn--primary">
                  Sign up
                </Link>
              </>
            )}
          </nav>
        )}
      </header>

      <main className="page">
        <Routes>
          <Route path="/" element={<ProductList />} />
          {/* ":id" is a URL param: it matches /products/1, /products/2, ... */}
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          {/* "*" matches any URL that no route above matched */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Short pop-up message, e.g. "Smart Watch added to cart" */}
      {notice && (
        <div className={`toast toast--${notice.type}`} role="status">
          {notice.text}
        </div>
      )}
    </>
  )
}

export default App
