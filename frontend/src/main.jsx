import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import AuthProvider from './context/AuthProvider.jsx'
import CartProvider from './context/CartProvider.jsx'
import './index.css'
import App from './App.jsx'

// BrowserRouter watches the address bar and lets the app
// show different pages for different URLs without reloading.
// AuthProvider shares the login state with every component inside it.
// CartProvider shares the cart. It sits inside AuthProvider because
// it needs to know who is logged in.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
