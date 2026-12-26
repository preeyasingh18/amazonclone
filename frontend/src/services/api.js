import axios from 'axios'

// One shared Axios instance for the whole app.
// The backend address comes from VITE_API_URL: frontend/.env on your computer,
// or the Environment Variables setting on Vercel. A trailing slash is removed
// so "https://api.example.com/" does not turn into "//api/products".
const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '')

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000, // give up after 10 seconds instead of waiting forever
  withCredentials: true, // send and receive the login cookie
})

// ---------- Products ----------

// GET /api/products -> returns the array of products
export async function getProducts() {
  const response = await api.get('/api/products')
  return response.data
}

// GET /api/products/:id -> returns one product, e.g. getProductById(3)
export async function getProductById(id) {
  const response = await api.get(`/api/products/${id}`)
  return response.data
}

// ---------- Auth ----------
// Each of these returns the user ({ id, name, email }) or null.
// The login token itself lives in a cookie that our code never touches.

export async function signup(name, email, password) {
  const response = await api.post('/api/auth/signup', { name, email, password })
  return response.data.user
}

export async function login(email, password) {
  const response = await api.post('/api/auth/login', { email, password })
  return response.data.user
}

export async function logout() {
  await api.post('/api/auth/logout')
}

export async function getCurrentUser() {
  const response = await api.get('/api/auth/me')
  return response.data.user
}

// ---------- Cart ----------
// Every cart call returns the full updated cart: { items, itemCount, total }

export async function getCart() {
  const response = await api.get('/api/cart')
  return response.data
}

export async function addCartItem(productId, quantity = 1) {
  const response = await api.post('/api/cart/items', { productId, quantity })
  return response.data
}

export async function updateCartItem(productId, quantity) {
  const response = await api.patch(`/api/cart/items/${productId}`, { quantity })
  return response.data
}

export async function removeCartItem(productId) {
  const response = await api.delete(`/api/cart/items/${productId}`)
  return response.data
}

// ---------- Orders ----------

// POST /api/orders -> places an order from the saved cart.
// Returns { order, cart } where cart is the now-empty cart.
export async function placeOrder(details) {
  const response = await api.post('/api/orders', details)
  return response.data
}

// Turns an Axios error into a message we can show to the user
export function getErrorMessage(error) {
  if (error.response?.data?.message) {
    return error.response.data.message // the message our backend sent
  }
  return 'We couldn’t reach the server. Check that the backend is running, then try again.'
}

export default api
